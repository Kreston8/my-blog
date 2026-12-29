#!/usr/bin/env python3
"""把导航页条目自己的图标抓到本地，供 /navigation/ 直接展示（不再套底框）。

用法：
    python scripts/fetch_nav_icons.py            # 只补缺失的
    python scripts/fetch_nav_icons.py --force    # 全部重新抓

产物：
    public/nav-icons/<key>.png     64×64 透明底 PNG
    src/data/nav-icons.json        { key: "/nav-icons/<key>.png" }

key 的规则：
    普通站点          域名，例如 dbeaver.io
    GitHub 仓库       github.com/<owner>/<repo>，取的是项目/作者自己的头像（不是 GitHub 的 logo）
    GitHub 首页       github.com

优先级：手工指定（SOURCES）> GitHub 仓库/组织头像 > 站点 favicon（含首页 <link rel=icon>）。
抓不到就留空，页面会退回线性图标。

依赖：Pillow（pip install pillow）；SVG 图标另外需要本地 Node 与 sharp（项目 devDependencies 里已有）。
"""
from __future__ import annotations

import json
import re
import shutil
import ssl
import subprocess
import sys
import tempfile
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
CTX = ssl.create_default_context()
CURL = shutil.which("curl")
NODE = shutil.which("node")

# 个别站点/项目：默认地址拿不到图标，或者有更合适的正式站点，这里手工指过去。
SOURCES = {
    "dev.mysql.com": "https://www.mysql.com/favicon.ico",
    "docs.oracle.com": "https://www.oracle.com/favicon.ico",
    "docs.percona.com": "https://www.percona.com/favicon.ico",
    "cloud.tencent.com": "https://cloud.tencent.com/favicon.ico",
    "www.aliyun.com": "https://www.aliyun.com/favicon.ico",
    # Cloudflare 挡着爬首页，图标在 sstatic 的 CDN 上
    "stackoverflow.com": "https://cdn.sstatic.net/Sites/stackoverflow/Img/apple-touch-icon.png",
    "dba.stackexchange.com": "https://cdn.sstatic.net/Sites/dba/Img/apple-touch-icon.png",
    # 只有 SVG 图标，交给 sharp 栅格化
    "prometheus.io": "https://prometheus.io/icon.svg",
    "pgbackrest.org": "https://pgbackrest.org/logo.svg",
    # GitHub 上的项目，用它们自己官网的 favicon
    "github.com/sysown/proxysql": "https://proxysql.com/favicon.ico",
    "github.com/darold/ora2pg": "https://ora2pg.darold.net/favicon.ico",
    # 这几个组织在 avatars.githubusercontent.com 拿到的是默认灰猫头像，直接指到官方图标
    "github.com/prometheus/mysqld_exporter": "https://prometheus.io/icon.svg",
    "github.com/prometheus/node_exporter": "https://prometheus.io/icon.svg",
    "github.com/prometheus-community/postgres_exporter": "https://prometheus.io/icon.svg",
    "github.com/pingcap/awesome-database-learning": "https://docs.pingcap.com/favicon.ico",
}

GITHUB_HOSTS = {"github.com", "www.github.com"}


def urls_from_data() -> list[str]:
    urls: list[str] = []
    for file in DATA_FILES:
        text = file.read_text(encoding="utf-8")
        urls += re.findall(r'url:\s*"(https?://[^"]+)"', text)
    return urls


def key_for(url: str) -> str:
    parsed = urllib.parse.urlparse(url)
    host = parsed.netloc.lower()
    if host in GITHUB_HOSTS:
        parts = [p for p in parsed.path.split("/") if p]
        if len(parts) >= 2:
            return f"github.com/{parts[0]}/{parts[1]}"
        return "github.com"
    return host


def filename_for(key: str) -> str:
    return key.replace("/", "__") + ".png"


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


def icon_links_from_home(host: str) -> list[str]:
    html = fetch(f"https://{host}/", limit=400_000)
    if not html:
        return []
    text = html.decode("utf-8", "ignore")
    found: list[str] = []
    for tag in re.findall(r"<link\b[^>]*>", text, flags=re.I):
        if not re.search(r'rel=["\']?[^"\'>]*icon', tag, flags=re.I):
            continue
        href = re.search(r'href=["\']([^"\']+)["\']', tag, flags=re.I)
        if href:
            found.append(urllib.parse.urljoin(f"https://{host}/", href.group(1)))
    found.sort(key=lambda u: (".svg" in u, ".ico" in u, -len(u)))
    return found[:4]


def candidates(key: str, url: str) -> list[str]:
    urls: list[str] = []
    if key in SOURCES:
        urls.append(SOURCES[key])
    if key.startswith("github.com/"):
        owner = key.split("/")[1]
        # 项目/作者自己的头像，比 GitHub 的默认 favicon 更能代表这个项目
        urls.append(f"https://avatars.githubusercontent.com/{owner}?s=128")
    host = urllib.parse.urlparse(url).netloc
    urls += [
        f"https://{host}/favicon.ico",
        f"https://{host}/apple-touch-icon.png",
        f"https://{host}/favicon.png",
        f"https://{host}/favicon-32x32.png",
        f"https://{host}/favicon-16x16.png",
        f"https://{host}/assets/favicon.ico",
        f"https://{host}/static/favicon.ico",
    ]
    if key not in SOURCES:
        urls += icon_links_from_home(host)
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


def handle(job: tuple[str, str], force: bool) -> tuple[str, str]:
    key, url = job
    target = OUT_DIR / filename_for(key)
    if target.exists() and not force:
        return key, "kept"
    for candidate in candidates(key, url):
        data = fetch(candidate)
        if not data:
            continue
        png = to_png(data)
        if not png:
            continue
        target.write_bytes(png)
        return key, f"ok {candidate}"
    return key, "missing"


def main() -> int:
    force = "--force" in sys.argv
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    jobs: dict[str, str] = {}
    for url in urls_from_data():
        key = key_for(url)
        jobs.setdefault(key, url)

    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda job: handle(job, force), jobs.items()))

    manifest = {
        key: f"/nav-icons/{filename_for(key)}"
        for key, _ in results
        if (OUT_DIR / filename_for(key)).exists()
    }
    manifest = dict(sorted(manifest.items()))
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    missing = [key for key, state in results if state == "missing"]
    print(f"icons: {len(manifest)}/{len(jobs)}")
    if missing:
        print("missing:", ", ".join(missing))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
