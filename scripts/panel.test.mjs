import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { dayStart, isAfterHours, metrics, period } from "../lib/panel/metrics.ts";
import { readWebhook, validSignature } from "../lib/panel/whatsapp.ts";

const company = { id: "1", name: "X", locale: "es", timezone: "America/Guayaquil", opens: "09:00:00", closes: "18:00:00", open_days: [1, 2, 3, 4, 5] };
const now = Date.parse("2026-12-23T20:00:00Z"); // Wednesday 15:00 in Guayaquil
const row = (started_at, extra = {}) => ({ id: started_at, started_at, last_sender: "agent", first_response_seconds: 10, had_agent: true, had_person: false, outcome: null, ...extra });

test("days start at local midnight, including across a clock change", () => {
  assert.equal(new Date(dayStart("2026-12-23", "America/Guayaquil")).toISOString(), "2026-12-23T05:00:00.000Z");
  assert.equal(new Date(dayStart("2026-03-08", "America/New_York")).toISOString(), "2026-03-08T05:00:00.000Z");
  assert.equal(new Date(dayStart("2026-03-09", "America/New_York")).toISOString(), "2026-03-09T04:00:00.000Z");
  assert.equal(period(7, "America/Guayaquil", now).firstDay, "2026-12-17");
});

test("after hours follows the company's time zone and open days", () => {
  assert.equal(isAfterHours(Date.parse("2026-12-23T14:00:00Z"), company), false); // Wed 09:00
  assert.equal(isAfterHours(Date.parse("2026-12-23T13:59:00Z"), company), true); // Wed 08:59
  assert.equal(isAfterHours(Date.parse("2026-12-23T23:00:00Z"), company), true); // Wed 18:00
  assert.equal(isAfterHours(Date.parse("2026-12-20T17:00:00Z"), company), true); // Sunday noon
});

test("metrics split current and previous periods and count every conversation once", () => {
  const rows = [
    row("2026-12-23T15:00:00Z", { outcome: "appointment" }),
    row("2026-12-23T04:30:00Z", { first_response_seconds: 30 }), // 23:30 on the 22nd, local time
    row("2026-12-21T15:00:00Z", { had_person: true, first_response_seconds: 600, outcome: "sale" }),
    row("2026-12-20T17:00:00Z", { had_agent: false, first_response_seconds: null, last_sender: "contact" }),
    row("2026-12-14T15:00:00Z"),
    row("2026-12-16T22:00:00Z"), // later than the same moment in the previous period
  ];
  const m = metrics(rows, company, 7, now);
  assert.equal(m.current.total, 4);
  assert.equal(m.previous.total, 1);
  assert.equal(m.current.responseSeconds, 30);
  assert.equal(m.current.agentShare, 2 / 3);
  assert.equal(m.current.afterHours, 2);
  assert.equal(m.current.waiting, 1);
  assert.deepEqual([m.current.appointments, m.current.sales], [1, 1]);
  assert.equal(m.buckets.length, 7);
  assert.deepEqual(m.buckets.find((b) => b.from === "2026-12-22"), { from: "2026-12-22", to: "2026-12-22", agent: 1, person: 0, unanswered: 0 });
  assert.equal(m.hours.reduce((a, b) => a + b), 4);
  const quarter = metrics(rows, company, 90, now);
  assert.equal(quarter.buckets.at(-1).to, "2026-12-23");
  assert.equal(quarter.buckets.reduce((s, b) => s + b.agent + b.person + b.unanswered, 0), 6);
});

test("no data gives empty metrics, not zeros that look measured", () => {
  const m = metrics([], company, 30, now).current;
  assert.equal(m.responseSeconds, null);
  assert.equal(m.agentShare, null);
});

test("the webhook reads customer messages and replies typed in the WhatsApp app", () => {
  const metadata = { phone_number_id: "55" };
  const read = readWebhook({ entry: [{ changes: [
    { field: "messages", value: { metadata, contacts: [{ wa_id: "593991", profile: { name: "Ana" } }], messages: [
      { id: "a", from: "593991", timestamp: "1766505600", type: "text", text: { body: "Hola" } },
      { id: "b", from: "593991", timestamp: "1766505601", type: "image", image: { caption: "Foto" } },
      { id: "c", from: "593991", timestamp: "1766505602", type: "reaction" },
    ] } },
    { field: "messages", value: { metadata, statuses: [{ id: "x" }] } },
    { field: "smb_message_echoes", value: { metadata, message_echoes: [{ id: "d", from: "1786", to: "593991", timestamp: "1766505700", type: "text", text: { body: "Te ayudo" } }] } },
  ] }] });
  assert.deepEqual(read.map((m) => [m.messageId, m.sender, m.contact, m.contactName, m.type, m.body]), [
    ["a", "contact", "593991", "Ana", "text", "Hola"],
    ["b", "contact", "593991", "Ana", "image", "Foto"],
    ["d", "person", "593991", null, "text", "Te ayudo"],
  ]);
  assert.deepEqual(readWebhook({}), []);
});

test("webhook signatures must match the raw body", () => {
  const sign = (body) => `sha256=${createHmac("sha256", "s").update(body).digest("hex")}`;
  assert.equal(validSignature("{}", sign("{}"), "s"), true);
  assert.equal(validSignature("{ }", sign("{}"), "s"), false);
  assert.equal(validSignature("{}", null, "s"), false);
});
