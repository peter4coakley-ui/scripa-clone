// Cloudflare Workers / Edge runtime server entry for the Scripa Group SPA.
// Serves the static assets bundled by Vite (in the sibling assets/ directory)
// and falls back to index.html for any non-asset path so client-side routing
// (react-router) handles deep links. This satisfies the artifactstore contract
// that requires dist/server/index.mjs to be present in the uploaded bundle.

const INDEX_PATH = "/index.html";

function withUrl(request, pathname) {
  const u = new URL(pathname, new URL(request.url).origin);
  return new Request(u, request);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 1. Static asset request -> serve from the assets binding (exact match).
    if (env && env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) return assetResponse;
    }

    // 2. Don't try to return HTML for asset-looking paths; 404 them.
    if (pathname.startsWith("/assets/")) {
      return new Response("Asset not found", { status: 404 });
    }

    // 3. SPA fallback: return index.html for every other path so the
    //    client-side router can resolve the route after hydration.
    if (env && env.ASSETS) {
      const indexResponse = await env.ASSETS.fetch(withUrl(request, INDEX_PATH));
      if (indexResponse.status !== 404) return indexResponse;
    }

    return new Response("Not Found", { status: 404 });
  },
};