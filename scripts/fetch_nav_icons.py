#!/usr/bin/env python3
"""把导航页条目所在网站的 favicon 抓到本地，供 /navigation/ 以 App 图标的样子展示。

用法：
    python scripts/fetch_nav_icons.py            # 只补缺失的
    python scripts/fetch_nav_icons.py --force    # 全部重新抓

产物：
    public/nav-icons/<domain>.png   64×64 透明底 PNG
    src/data/nav-icons.json         { "domain": "/nav-icons/<domain>.png" }

依赖：Pillow（pip install pillow）。
图标是各站自己的 favicon，只用于链接目录；抓不到就留空，页面会退回线性图标。
"""
from __future__ import annotations

import json
import re
import shutil
import ssl
import subprocess
import tempfile
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATA_FILES = [ROOT / "src" / "data" / "tools.ts", ROOT / "src" / "data" / "links.ts"]
OUT_DIR = ROOT / "public" / "nav-icons"
MANIFEST = ROOT / "src" / "data" / "nav-icons.json"
SIZE = 64
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122 Safari/537.36"

# 个别站点 favicon 不在默认路径、或默认路径给的是空壳，这里手工指到真图标。
OVERRIDES = {
    "dev.mysql.com": "https://www.mysql.com/favicon.ico",
    "docs.oracle.com": "https://www.oracle.com/favicon.ico",
    "docs.percona.com": "https://www.percona.com/favicon.ico",
    "cloud.tencent.com": "https://cloud.tencent.com/favicon.ico",
    "www.aliyun.com": "https://www.aliyun.com/favicon.ico",
    # 这两个站在 Cloudflare 后面，直接抓首页会被挡；图标在 sstatic 的 CDN 上
    "stackoverflow.com": "https://cdn.sstatic.net/Sites/stackoverflow/Img/apple-touch-icon.png",
    "dba.stackexchange.com": "https://cdn.sstatic.net/Sites/dba/Img/apple-touch-icon.png",
    # 只有 SVG 图标，交给 sharp 栅格化
    "prometheus.io": "https://prometheus.io/icon.svg",
    "pgbackrest.org": "https://pgbackrest.org/logo.svg",
}

CTX = ssl.create_default_context()
CURL = shutil.which("curl")
NODE = shutil.which("node")


def domains_from_data() -> list[str]:
    urls = []
    for file in DATA_FILES:
        text = file.read_text(encoding="utf-8")
        urls += re.findall(r'url:\s*"https?://([^/"]+)', text)
    seen: dict[str, None] = {}
    for host in urls:
        seen.setdefault(host.lower(), None)
    return sorted(seen)


def fetch_via_curl(url: str, limit: int) -> bytes | None:
    process = subprocess.run(
        [CURL, "-sL", "--compressed", "--max-time", "10", "-A", UA, url],
        capture_output=True,
        check=False,
    )
    data = process.stdout[:limit]
    return data or None


def fetch(url: str, limit: int = 2_000_000) -> bytes | None:
    if CURL:
        data = fetch_via_curl(url, limit)
        if data:
            return data
    request = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(request, timeout=8, context=CTX) as response:
            data = response.read(limit)
    except (urllib.error.URLError, TimeoutError, OSError, ValueError):
        return None
    return data or None


def icon_links_from_home(domain: str) -> list[str]:
    html = fetch(f"https://{domain}/", limit=400_000)
    if not html:
        return []
    text = html.decode("utf-8", "ignore")
    found: list[str] = []
    for tag in re.findall(r"<link\b[^>]*>", text, flags=re.I):
        if not re.search(r'rel=["\']?[^"\'>]*icon', tag, flags=re.I):
            continue
        href = re.search(r'href=["\']([^"\']+)["\']', tag, flags=re.I)
        if href:
            found.append(urllib.parse.urljoin(f"https://{domain}/", href.group(1)))
    # 优先 png / 大尺寸，其次 ico
    found.sort(key=lambda u: (".svg" in u, ".ico" in u, -len(u)))
    return found[:4]


def candidates(domain: str) -> list[str]:
    urls: list[str] = []
    if domain in OVERRIDES:
        urls.append(OVERRIDES[domain])
    urls += [
        f"https://{domain}/favicon.ico",
        f"https://{domain}/apple-touch-icon.png",
        f"https://{domain}/favicon.png",
        f"https://{domain}/favicon-32x32.png",
        f"https://{domain}/favicon-16x16.png",
        f"https://{domain}/assets/favicon.ico",
        f"https://{domain}/static/favicon.ico",
    ]
    urls += icon_links_from_home(domain)
    return urls


def svg_to_png(data: bytes) -> bytes | None:
    if not NODE:
        return None
    with tempfile.TemporaryDirectory() as workdir:
        source = Path(workdir) / "icon.svg"
        target = Path(workdir) / "icon.png"
        source.write_bytes(data)
        script = (
            "const sharp=require(process.argv[3]);"
            "sharp(process.argv[1],{density:384}).resize(64,64,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}})"
            ".png().toFile(process.argv[2]).then(()=>process.exit(0)).catch(e=>{console.error(e.message);process.exit(1)})"
        )
        sharp_path = str(ROOT / "node_modules" / "sharp")
        process = subprocess.run([NODE, "-e", script, str(source), str(target), sharp_path], capture_output=True, check=False)
        if process.returncode != 0 or not target.exists():
            return None
        return target.read_bytes()


def to_png(data: bytes) -> bytes | None:
    head = data[:400].lstrip().lower()
    if head.startswith(b"<svg") or b"<svg" in head:
        return svg_to_png(data)
    try:
        image = Image.open(BytesIO(data))
        image.load()
        if image.format == "SVG":
            return None
    except Exception:
        return None
    if getattr(image, "n_frames", 1) > 1:
        image.seek(0)
    image = image.convert("RGBA")
    image.thumbnail((SIZE, SIZE), Image.LANCZOS)
    canvas = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    canvas.paste(image, ((SIZE - image.width) // 2, (SIZE - image.height) // 2), image)
    buffer = BytesIO()
    canvas.save(buffer, "PNG", optimize=True)
    return buffer.getvalue()


def handle(domain: str, force: bool) -> tuple[str, str]:
    target = OUT_DIR / f"{domain}.png"
    if target.exists() and not force:
        return domain, "kept"
    for url in candidates(domain):
        data = fetch(url)
        if not data:
            continue
        png = to_png(data)
        if not png:
            continue
        target.write_bytes(png)
        return domain, f"ok {url}"
    return domain, "missing"


def main() -> int:
    force = "--force" in sys.argv
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    domains = domains_from_data()
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda d: handle(d, force), domains))

    manifest = {
        domain: f"/nav-icons/{domain}.png"
        for domain, _ in results
        if (OUT_DIR / f"{domain}.png").exists()
    }
    manifest = dict(sorted(manifest.items()))
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    missing = [d for d, state in results if state == "missing"]
    print(f"icons: {len(manifest)}/{len(domains)}")
    if missing:
        print("missing:", ", ".join(missing))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
