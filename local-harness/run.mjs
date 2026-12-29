// CCW-052 local run harness: boots the UNMODIFIED ../index.js under Node with
// D1 + KV stubs. KV is seeded from ../public/ on disk (the __publicFiles set);
// D1 starts empty, so index.js's own ensureCmsSchema() seeds it from its in-code
// seedPosts / seedProjects / defaultReleases / districts on first use — that is
// the seeding the Theme C censuses (CCW-059+) will later replace with live data.
// ASSETS is deliberately NOT bound, so fetchPublicAsset exercises the KV path.
// Usage: node run.mjs [path ...]   (default: / plus /health and /ready)
import { register } from "node:module";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { D1Stub, KVStub, bucketStub, imagesStub } from "./stubs.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const workerDir = path.resolve(here, "..");

const kv = new KVStub();
for (const name of await readdir(path.join(workerDir, "public"))) {
  try { const buf = await readFile(path.join(workerDir, "public", name)); kv.map.set(name, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)); } catch {}
}
for (const name of await readdir(path.join(workerDir, "assets"))) {
  try { const buf = await readFile(path.join(workerDir, "assets", name)); kv.map.set(`assets/${name}`, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)); } catch {}
}
const env = {
  DB: new D1Stub(),
  CUTE_CITY_ASSETS: kv,
  BUCKET: bucketStub,
  IMAGES: imagesStub,
  CUTE_CITY_ADMIN_EMAILS: "",
  // ASSETS intentionally unbound (see header)
};
globalThis.__CUTE_ENV = env;
register("./loader.mjs", import.meta.url);

const worker = (await import(path.join(workerDir, "index.js"))).default;
const ctx = { waitUntil() {}, passThroughOnException() {}, props: {} };

export async function fetchLocal(p, init = {}) {
  const res = await worker.fetch(new Request(new URL(p, "http://localhost"), init), env, ctx);
  const body = await res.text();
  return { path: p, status: res.status, contentType: res.headers.get("content-type") || "", bytes: body.length, body };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/health", "/ready"];
  for (const p of paths) {
    try { const r = await fetchLocal(p); console.log(`${r.status} ${r.bytes}B ${r.contentType} ${r.path}`); if (p === "/") console.log(r.body.slice(0, 400)); }
    catch (e) { console.log(`ERROR ${p}: ${e?.stack || e}`); process.exitCode = 1; }
  }
}
