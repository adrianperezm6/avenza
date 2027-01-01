/** Check the rendered HTML a crawler receives, without JavaScript or analytics. */
import assert from "node:assert/strict";
import { marketingPairs } from "../lib/marketing/routes.mjs";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3000").origin;
const site = "https://avenza.io";
const eq = assert.equal;
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1].toLowerCase(), m[2]]));
const pathOf = href => {
  const url = new URL(href);
  eq(url.origin, site, href);
  eq(url.search + url.hash, "", href);
  return url.pathname;
};
async function read(path, method = "GET") {
  const response = await fetch(origin + path, { redirect: "manual", method, signal: AbortSignal.timeout(20000) });
  eq(response.status, 200, path + " returned " + response.status);
  assert(!/noindex|nofollow/i.test(response.headers.get("x-robots-tag") || ""), path);
  return response.text();
}
const xml = await read("/sitemap.xml");
const entries = new Map();
const alternates = links => Object.fromEntries(links.filter(l => l.hreflang).map(l => [l.hreflang, pathOf(l.href)]));
for (const [, node] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const path = pathOf(node.match(/<loc>(.*?)<\/loc>/)[1]);
  const pair = alternates(node.match(/<xhtml:link [^>]+>/g).map(attrs));
  eq(Object.keys(pair).length, 3, path);
  eq(new Set(Object.values(pair)).size, 2, path);
  assert(!entries.has(path), path);
  entries.set(path, pair);
}
for (const path of marketingPairs.flat()) assert(entries.has(path), path);
const titles = new Set(), descriptions = new Set(), headings = new Set();
const htmlFor = new Map(), links = new Map(), files = new Set(), videos = new Set();
const counts = { es: 0, en: 0, articles: 0 };
const unique = (seen, field, path) => {
  assert(field?.trim() && !seen.has(field), path + " missing or duplicated " + field);
  seen.add(field);
};
async function inspect(path) {
  const html = await read(path);
  const source = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
  const lang = path === "/en" || path.startsWith("/en/") ? "en" : "es";
  counts[lang]++;
  eq(attrs(source.match(/<html [^>]*>/)[0]).lang.split("-")[0], lang, path);
  const link = source.match(/<link [^>]+>/g).map(attrs);
  const canonicals = link.filter(l => l.rel === "canonical");
  eq(canonicals.length, 1, path);
  eq(pathOf(canonicals[0].href), path, path);
  const pair = alternates(link);
  assert.deepEqual(pair, entries.get(path), path);
  assert(Object.entries(pair).some(([code, href]) => code.split("-")[0] === lang && href === path), path);
  for (const other of Object.values(pair)) assert.deepEqual(entries.get(other), pair, path + " reciprocal " + other);
  const meta = Object.fromEntries(source.match(/<meta [^>]+>/g).map(attrs).map(m => [m.name || m.property, m.content]));
  assert(!/noindex|nofollow/i.test(meta.robots || ""), path);
  eq((source.match(/<title>/g) || []).length, 1, path);
  unique(titles, source.match(/<title>(.*?)<\/title>/)[1], path);
  unique(descriptions, meta.description, path);
  eq((source.match(/<h1\b/g) || []).length, 1, path);
  eq((source.match(/<main\b/g) || []).length, 1, path);
  unique(headings, source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, " "), path);
  for (const key of ["og:title","og:description","og:image","og:url","twitter:title","twitter:description","twitter:image"]) assert(meta[key], path + ": " + key);
  eq(pathOf(meta["og:url"]), path, path);
  files.add(pathOf(meta["og:image"]));
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, str]) => {
    const obj = JSON.parse(str);
    return obj["@graph"] || [obj];
  });
  const has = type => nodes.some(n => n["@type"] === type);
  assert(has("WebSite") && has("Organization"), path);
  if (!["/", "/en"].includes(path)) {
    const list = nodes.find(n => n["@type"] === "BreadcrumbList")?.itemListElement;
    assert(list?.length >= 2, path);
    list.forEach((n, i) => { eq(n.position, i+1); assert(entries.has(pathOf(n.item)), path); });
    eq(pathOf(list.at(-1).item), path, path);
  }
  if (has("Article") || has("NewsArticle")) counts.articles++;
  const video = nodes.find(n => n.mainEntity?.["@type"] === "VideoObject")?.mainEntity;
  if (video) {
    assert(video.name && video.description && video.uploadDate && video.duration, path);
    for (const href of [video.thumbnailUrl, video.contentUrl]) {
      assert(source.includes(pathOf(href)), path + " missing video or poster");
      files.add(pathOf(href));
    }
    videos.add(path);
  }
  htmlFor.set(path, source);
  links.set(path, (source.match(/<a [^>]*>/g) || []).map(attrs).map(l => l.href).filter(Boolean)
    .map(href => new URL(href, site + path)).filter(url => url.origin === site));
}
const all = [...entries.keys()];
for (let i = 0; i < all.length; i += 4) await Promise.all(all.slice(i, i + 4).map(inspect));
const reached = new Set(["/"]);
if ([...links.values()].flat().some(url => url.pathname === "/dashboard")) {
  assert(!entries.has("/dashboard"));
  assert.match(await read("/dashboard"), /name="robots" content="[^"]*noindex/);
}
for (const path of reached) {
  for (const url of links.get(path)) {
    if (url.pathname === "/dashboard") continue;
    if (url.pathname.endsWith(".xml") || url.pathname.startsWith("/media/")) continue;
    assert(entries.has(url.pathname), path + " broken internal URL " + url.href);
    if (url.hash) assert(htmlFor.get(url.pathname).includes('id="' + url.hash.slice(1) + '"'), path + " broken anchor " + url.href);
    reached.add(url.pathname);
  }
}
assert.deepEqual(reached, new Set(all), "Unreachable pages");
for (const file of files) await read(file, "HEAD");
for (const prefix of ["", "/en"]) {
  const feed = await read(prefix + "/blog/rss.xml");
  assert(feed.includes("<language>" + (prefix ? "en" : "es") + "</language>"));
  eq((feed.match(/<item>/g) || []).length, counts.articles / 2);
  for (const [, url] of feed.matchAll(/<guid>(.*?)<\/guid>/g)) assert(entries.has(pathOf(url)), url);
}
assert((await read("/robots.txt")).includes(site + "/sitemap.xml"));
eq(counts.es, counts.en);
eq(videos.size, 6);
for (const path of ["/clinicas", "/privacidad", "/eliminacion-datos", "/ecuador/agente-ia-whatsapp", "/soluciones"]) {
  const response = await fetch(origin + path + "?lang=en&utm_source=test", { redirect: "manual" });
  eq(response.status, 301, path);
  const url = new URL(response.headers.get("location"), origin);
  eq(url.pathname, Object.entries(entries.get(path)).find(([code]) => code.startsWith("en"))[1]);
  eq(url.search, "?utm_source=test");
}
console.log("PASS", origin, counts, videos.size, "video pages,", files.size, "assets,", reached.size, "reachable URLs, alternate links, metadata, structured data, redirects and both feeds.");
