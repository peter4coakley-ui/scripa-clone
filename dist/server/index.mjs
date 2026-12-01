// Minimal static-asset server for the artifact store.
// The production preview/published runtime serves the SPA build directly.
import { readFileSync, existsSync } from "node:fs";
import { join, extname, normalize } from "node:path";

const PUBLIC_DIR = join(process.cwd(), "public");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

export default {
  async fetch(req) {
    const url = new URL(req.url);
    let path = decodeURIComponent(url.pathname);
    if (path === "/" || path === "") path = "/index.html";

    const filePath = normalize(join(PUBLIC_DIR, path));
    if (!filePath.startsWith(PUBLIC_DIR)) {
      return new Response("Forbidden", { status: 403 });
    }

    if (existsSync(filePath)) {
      const body = readFileSync(filePath);
      const type = MIME[extname(filePath)] || "application/octet-stream";
      return new Response(body, {
        headers: {
          "Content-Type": type,
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    // SPA fallback for client-side routes
    const fallback = join(PUBLIC_DIR, "index.html");
    if (existsSync(fallback)) {
      return new Response(readFileSync(fallback), {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};