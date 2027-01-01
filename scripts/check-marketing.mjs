/** Read-only smoke check for a running production build or a public deployment. */
import assert from "node:assert/strict";
import { marketingPairs } from "../lib/marketing/routes.mjs";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3000").origin;
const routes = new Set(marketingPairs.flat());
async function get(path, options = {}) {
  const response = await fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(20000), ...options });
  assert.equal(response.status, options.headers?.Range ? 206 : 200, path + " returned " + response.status);
  return response;
}

const sitemap = await (await get("/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.equal(new Set(paths).size, paths.length, "Duplicate URL in sitemap");
for (const path of [...routes, "/blog/archivo", "/en/blog/archive", "/clinicas", "/privacidad", "/eliminacion-datos"]) {
  assert(paths.includes(path), "Missing from sitemap: " + path);
}
const media = new Set();
const titles = new Set();
const assets = new Set();
for (let start = 0; start < paths.length; start += 4) {
  await Promise.all(paths.slice(start, start + 4).map(async path => {
    const html = await (await get(path)).text();
    assert.match(html, /<title>[^<]+<\/title>/, path);
    if (!routes.has(path)) return;
    titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
    assert(!/name="robots" content="[^"]*noindex/.test(html), path);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]).pathname, path);
    assert(html.includes('id="assistant-launcher"'), "Wrong release at " + path);
    for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
      const target = new URL(href, origin).pathname;
      if (target.startsWith("/media/")) media.add(target);
      else if (target === "/dashboard") assert(!paths.includes(target), "Private dashboard in sitemap");
      else assert(paths.includes(target), path + " to " + href);
    }
    for (const [, src] of html.matchAll(/(?:src|poster)="(\/(?:marketing|media)\/[^"]+)"/g)) {
      if (/\.(mp4|webm)$/.test(src)) media.add(src);
      else assets.add(src);
    }
  }));
}
assert.equal(titles.size, routes.size);
assets.add("/marketing/valley.webp");
assets.add("/marketing/pattern.svg");
for (const path of assets) await get(path, { method: "HEAD" });
for (const path of media) {
  const response = await get(path, { headers: { Range: "bytes=0-31" } });
  assert.equal((await response.arrayBuffer()).byteLength, 32, path);
}
for (const [query, target] of [
  ["/?utm_campaign=clinicas", "/clinicas?utm_campaign=clinicas"],
  ["/?utm_content=us", "/en/us?utm_content=us"],
  ["/soluciones?lang=en&utm_source=test", "/en/solutions?utm_source=test"],
  ["/precios?lang=en", "/en/pricing"],
]) {
  const response = await fetch(origin + query, { redirect: "manual" });
  assert([301, 307, 308].includes(response.status), query);
  const destination = new URL(response.headers.get("location"), origin);
  assert.equal(destination.pathname + destination.search, target);
}
assert.match(await (await get("/blog/rss.xml")).text(), /<rss/);
console.log("PASS", origin, paths.length, "sitemap URLs,", titles.size, "marketing pages,", assets.size, "assets,", media.size, "seekable video files, RSS and campaign redirects");
