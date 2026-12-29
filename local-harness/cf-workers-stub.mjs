// Stand-in for the "cloudflare:workers" module under Node: index.js does
// `const { env } = await import("cloudflare:workers")`, so env must be the same
// object the harness passes to worker.fetch(). run.mjs sets globalThis.__CUTE_ENV
// before importing index.js.
export const env = globalThis.__CUTE_ENV;
export default { env };
