// Run from a trusted terminal. A visitor cannot mark a payment as received.
import { createHash } from "node:crypto";
import { AMPLITUDE_API_KEY } from "../lib/amplitude.ts";

const stages = new Map([
  ["qualified", "Qualified Conversation"],
  ["demo", "Demo Completed"],
  ["invoiced", "Invoice Sent"],
  ["paid", "Payment Received"],
]);

const [stage, pageId, flag, ...extra] = process.argv.slice(2);
const id = pageId?.replaceAll("-", "").toLowerCase();
if (!stages.has(stage) || !id || !/^[a-f0-9]{32}$/.test(id) || extra.length || (flag && flag !== "--send")) {
  console.error("Usage: npm run clinic:sale -- <qualified|demo|invoiced|paid> <Notion-deal-page-id> [--send]");
  process.exit(1);
}

// Use one Notion row per deal. Never send the CRM URL, contact details or chat content.
const deal = createHash("sha256").update("avenza-clinicas:" + id).digest("hex");
const event = {
  user_id: "deal-" + deal,
  event_type: stages.get(stage),
  insert_id: deal + "-" + stage,
  event_properties: { offer: "clinicas", source: "manual", stage },
  ...(stage === "paid" ? { revenue: 149, price: 149, quantity: 1, currency: "USD" } : {}),
};

if (flag !== "--send") {
  console.log("Preview only. No data sent.");
  console.log(JSON.stringify(event, null, 2));
} else {
  const response = await fetch("https://api2.amplitude.com/2/httpapi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_key: AMPLITUDE_API_KEY, events: [event] }),
    signal: AbortSignal.timeout(10000),
  });
  const result = await response.json();
  if (!response.ok || result.events_ingested !== 1) {
    console.error("Check Amplitude before retrying. HTTP", response.status, "events accepted", result.events_ingested ?? 0);
    process.exit(1);
  }
  console.log("Recorded", event.event_type);
}
