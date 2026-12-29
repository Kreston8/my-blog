// kreston8.xyz — 页面阅读计数。
// 静态站点（assets）照旧由 Cloudflare 直接发，只有 /api/views 进这个 Worker，
// 计数存在一个 Durable Object（SQLite 存储）里，不经过任何第三方，也不记录访客信息。
//
//   POST /api/views?path=/weekly/001/          该页 +1，返回 { path, count }
//   GET  /api/views?path=/weekly/001/          只读，返回 { path, count }
//   GET  /api/views/batch?path=/a/&path=/b/    一次读多个，返回 { counts: { path: n } }

const MAX_PATH_LENGTH = 200;
const MAX_BATCH_PATHS = 200;

/** 只接受站内路径，形如 /weekly/001/；其它一律当坏请求。 */
function normalizePath(raw) {
  if (typeof raw !== "string") return null;
  let path = raw.trim();
  if (!path || path.length > MAX_PATH_LENGTH) return null;
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.startsWith("//")) return null;
  const cut = path.search(/[?#]/);
  if (cut >= 0) path = path.slice(0, cut);
  if (!/^\/[\w\-./%\u4e00-\u9fa5]*$/.test(path)) return null;
  return path;
}

export class PageViews {
  constructor(state) {
    this.sql = state.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS views (path TEXT PRIMARY KEY, count INTEGER NOT NULL)");
  }

  async fetch(request) {
    const url = new URL(request.url);

    // 列表页一次读多个路径的计数，只读不累加。
    if (url.pathname === "/batch") {
      const paths = url.searchParams.getAll("path");
      const counts = {};
      for (const path of paths) {
        const rows = [...this.sql.exec("SELECT count FROM views WHERE path = ?", path)];
        counts[path] = rows.length > 0 ? rows[0].count : 0;
      }
      return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
    }

    const path = url.searchParams.get("path");
    if (!path) return new Response("missing path", { status: 400 });

    if (request.method === "POST") {
      this.sql.exec(
        "INSERT INTO views (path, count) VALUES (?, 1) ON CONFLICT(path) DO UPDATE SET count = count + 1",
        path,
      );
    }

    const rows = [...this.sql.exec("SELECT count FROM views WHERE path = ?", path)];
    const count = rows.length > 0 ? rows[0].count : 0;
    return Response.json({ path, count }, { headers: { "Cache-Control": "no-store" } });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/views/batch") {
      if (request.method !== "GET") {
        return new Response("method not allowed", { status: 405, headers: { Allow: "GET" } });
      }
      const paths = url.searchParams
        .getAll("path")
        .map(normalizePath)
        .filter(Boolean)
        .slice(0, MAX_BATCH_PATHS);
      if (paths.length === 0) {
        return Response.json({ counts: {} }, { headers: { "Cache-Control": "no-store" } });
      }
      const stub = env.PAGE_VIEWS.get(env.PAGE_VIEWS.idFromName("site"));
      const target = new URL("https://views.internal/batch");
      paths.forEach((path) => target.searchParams.append("path", path));
      return stub.fetch(target, { method: "GET" });
    }

    if (url.pathname === "/api/views") {
      if (request.method !== "GET" && request.method !== "POST") {
        return new Response("method not allowed", { status: 405, headers: { Allow: "GET, POST" } });
      }
      const path = normalizePath(url.searchParams.get("path"));
      if (!path) return new Response("bad path", { status: 400 });

      // 全站共用一个计数器对象：访问量不大，按 path 分行就够，也省得多开实例。
      const stub = env.PAGE_VIEWS.get(env.PAGE_VIEWS.idFromName("site"));
      return stub.fetch(`https://views.internal/views?path=${encodeURIComponent(path)}`, {
        method: request.method,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
