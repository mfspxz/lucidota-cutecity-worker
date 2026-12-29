// CCW-053 smoke suite: every route in the extracted route table, run against the
// CCW-052 harness. Route table source: the //#region app/... markers in index.js
// (page.tsx / route.ts per route), the \\0virtual:cloudflare/worker-entry direct
// routes, and the metadata routes (manifest/robots/sitemap). Dynamic segments
// are exercised with in-code seed values: blog slug "the-doors-open-when-they-work"
// (seedPosts), portfolio slug "cute-city" (seedProjects), city slug "harbor"
// (districts). Writes a JSON transcript to stdout / SMOKE_OUT if set.
import { fetchLocal } from "./run.mjs";
import { writeFile } from "node:fs/promises";

const routes = [
  // app pages (region app/*/page.tsx)
  "/", "/about", "/accessibility", "/admin", "/blog", "/city", "/contact", "/faq",
  "/portfolio", "/privacy", "/releases", "/unsubscribe",
  "/blog/the-doors-open-when-they-work", "/city/harbor", "/portfolio/cute-city",
  // metadata routes (app/manifest.ts, robots.ts, sitemap.ts, feed.xml/route.ts)
  "/manifest.webmanifest", "/robots.txt", "/sitemap.xml", "/feed.xml",
  // api routes (region app/api/*/route.ts) — GET unless noted
  "/api/admin/arts", "/api/admin/content", "/api/admin/districts", "/api/admin/import-github",
  "/api/admin/posts", "/api/admin/projects", "/api/admin/releases", "/api/admin/subscribers",
  "/api/admin/subscribers.csv", "/api/admin/wallet-qr", "/api/assets/wallet-qr",
  "/api/health", "/api/newsletter", "/api/unsubscribe",
  // worker-entry direct routes (\\0virtual:cloudflare/worker-entry)
  "/health", "/ready", "/api/arts/render-map", "/api/arts/render-receipt-count", "/api/arts/unknown",
  "/_vinext/image?url=%2Fcute-city-hero.png&w=640&q=75",
  // asset serving via KV stub (fetchPublicAsset / __publicFiles)
  "/favicon.svg", "/cute-city-hero.png", "/assets/site-e1fecd93.css",
  // fallthrough
  "/no-such-route-lane-c",
];
const out = [];
for (const p of routes) {
  const init = p.startsWith("/api/arts/render") ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(p.endsWith("receipt-count") ? { count: 3 } : { entities: [] }) } : {};
  try { const r = await fetchLocal(p, init); out.push({ path: p, method: init.method || "GET", status: r.status, bytes: r.bytes, contentType: r.contentType }); console.log(`${r.status} ${r.bytes}B ${p}`); }
  catch (e) { out.push({ path: p, method: init.method || "GET", status: "ERROR", error: String(e?.message || e) }); console.log(`ERROR ${p}: ${e?.message || e}`); }
}
if (process.env.SMOKE_OUT) await writeFile(process.env.SMOKE_OUT, JSON.stringify({ generated: new Date().toISOString(), routes: out }, null, 2));
console.log(`TOTAL ${out.length} routes`);
