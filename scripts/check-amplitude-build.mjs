import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(".next");
const need = [
  "9e33dd698590956868819698c5fd9e23",
  "Demo Booked",
  "calendly.event_scheduled",
  "CTA Clicked",
];

async function files(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await files(full, out);
    else if (/\.(js|html|rsc)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const found = new Set();
for (const file of await files(root)) {
  const text = await readFile(file, "utf8");
  for (const needle of need) if (text.includes(needle)) found.add(needle);
}

const missing = need.filter((needle) => !found.has(needle));
if (missing.length) {
  console.error("Amplitude build check failed. Missing from .next:", missing.join(", "));
  process.exit(1);
}
console.log("Amplitude build check passed:", need.join(", "));
