// Node module customization hook: map "cloudflare:workers" to the local stub.
import { pathToFileURL } from "node:url";
import path from "node:path";
const stub = pathToFileURL(path.join(path.dirname(new URL(import.meta.url).pathname), "cf-workers-stub.mjs")).href;
export async function resolve(specifier, context, next) {
  if (specifier === "cloudflare:workers") return { url: stub, shortCircuit: true };
  return next(specifier, context);
}
