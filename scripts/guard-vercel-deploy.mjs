/**
 * Refuses a production deploy from a tree that would ship without Amplitude.
 *
 *   node scripts/guard-vercel-deploy.mjs          source gate (runs before next build)
 *   node scripts/guard-vercel-deploy.mjs --prod   source + built .next; exit 1 means do not run
 *                                                 `vercel deploy --prod` or `--prebuilt`
 *
 * This script never calls the Vercel CLI and never deploys.
 */
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const prod = process.argv.includes("--prod");
const root = process.cwd();
const key = "9e33dd698590956868819698c5fd9e23";

function refuse(reason) {
  const where = prod ? "vercel deploy --prod" : "the production build";
  console.error(`refusing ${where}: ${reason}`);
  process.exit(1);
}

const amplitudeSrc = await readFile(path.join(root, "lib/amplitude.ts"), "utf8");
const analyticsSrc = await readFile(path.join(root, "components/Analytics.tsx"), "utf8");
if (!amplitudeSrc.includes(key)) refuse("lib/amplitude.ts is missing the public Amplitude key fallback");
if (!analyticsSrc.includes("amplitude.init(")) refuse("components/Analytics.tsx does not call amplitude.init");
if (!analyticsSrc.includes("AMPLITUDE_API_KEY")) refuse("components/Analytics.tsx does not use AMPLITUDE_API_KEY");

if (!prod) {
  console.log("Amplitude source guard passed");
  process.exit(0);
}

const nextDir = path.join(root, ".next");
try {
  await access(nextDir);
} catch {
  refuse("no .next build. Run npm run build before vercel deploy --prod, including --prebuilt");
}

const need = [key, "Demo Booked", "calendly.event_scheduled", "CTA Clicked"];
const found = new Set();
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (/\.(js|html|rsc)$/.test(entry.name)) {
      const text = await readFile(full, "utf8");
      for (const needle of need) if (text.includes(needle)) found.add(needle);
    }
  }
}
await walk(nextDir);
const missing = need.filter((needle) => !found.has(needle));
if (missing.length) refuse(`built output is missing ${missing.join(", ")}. This is the pre-SDK promote failure mode`);

console.log("Amplitude prod guard passed. Not deploying.");
