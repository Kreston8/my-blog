/**
 * 站点自托管 favicon 的解析规则 —— 与 public/icons/ 的命名一一对应。
 *
 * 规则：域名去掉 `www.`，非字母数字换成 `_`；GitHub 链接取
 * `github_com_<owner>`（所以 github.com/dbcli/mycli → github_com_dbcli）。
 * 找不到图标时返回 null，调用方回退到首字母方块。
 */

// 构建时把 public/icons 下的文件枚举出来：/icons/dbeaver_io.png → { "dbeaver_io": "/icons/dbeaver_io.png" }
const FILES = import.meta.glob("/public/icons/*.{png,ico,jpg,jpeg,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const ICONS: Record<string, string> = {};
for (const [path, url] of Object.entries(FILES)) {
  const name = path.split("/").pop() ?? "";
  const stem = name.replace(/\.[^.]+$/, "");
  ICONS[stem] = typeof url === "string" ? url : `/icons/${name}`;
}

export function iconFor(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^www\./, "").replace(/[^a-z0-9]/gi, "_");
  if (host === "github_com") {
    const owner = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    const key = `github_com_${owner.replace(/[^a-zA-Z0-9]/g, "")}`;
    return ICONS[key] ?? ICONS.github_com ?? null;
  }
  return ICONS[host] ?? null;
}
