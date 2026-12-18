import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";

function sales(settings = {}) {
  const cmd = "import * as links from './lib/sales.ts'; console.log(JSON.stringify(links))";
  const env = {
    ...process.env,
    NEXT_PUBLIC_CLINIC_DEMO_URL: "",
    NEXT_PUBLIC_CLINIC_CHECKOUT_URL: "",
    NEXT_PUBLIC_CONTACT_EMAIL: "",
    ...settings,
  };
  const run = spawnSync(process.execPath, ["--input-type=module", "-e", cmd], { encoding: "utf8", env });
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout);
}

test("the demo and invoice default to distinct WhatsApp drafts for Adrian", () => {
  const links = sales();
  assert.equal(links.CLINIC_CHECKOUT, null);
  assert.equal(links.CLINIC_DEMO, null);
  assert.equal(links.CONTACT_EMAIL, "sales@easyconnectai.net");
  for (const [href, message] of [[links.CLINIC_INVOICE, /factura de US\$149/], [links.CLINIC_DEMO_REQUEST, /10 minutos/]]) {
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, "https://wa.me/19545362491");
    assert.match(url.searchParams.get("text"), message);
  }
});

test("configured destinations replace defaults independently", () => {
  const links = sales({
    NEXT_PUBLIC_CLINIC_DEMO_URL: "https://calendly.com/example/clinicas",
    NEXT_PUBLIC_CLINIC_CHECKOUT_URL: "https://example.com/payment",
    NEXT_PUBLIC_CONTACT_EMAIL: "ventas@example.com",
  });
  assert.equal(links.CLINIC_DEMO, "https://calendly.com/example/clinicas");
  assert.equal(links.CLINIC_CHECKOUT, "https://example.com/payment");
  assert.equal(links.CONTACT_EMAIL, "ventas@example.com");
  assert.equal(sales({ NEXT_PUBLIC_CONTACT_EMAIL: "sales@example.com" }).CLINIC_DEMO, null);
});

test("invalid links and generic calendar profiles fall back safely", () => {
  const links = sales({
    NEXT_PUBLIC_CLINIC_DEMO_URL: "https://calendly.com.example.com/org/booking",
    NEXT_PUBLIC_CLINIC_CHECKOUT_URL: "javascript:alert(1)",
    NEXT_PUBLIC_CONTACT_EMAIL: "missing-domain",
  });
  assert.equal(links.CLINIC_CHECKOUT, null);
  assert.equal(links.CLINIC_DEMO, null);
  assert.equal(links.CONTACT_EMAIL, "sales@easyconnectai.net");
  assert.equal(sales({ NEXT_PUBLIC_CLINIC_DEMO_URL: "https://calendly.com/example" }).CLINIC_DEMO, null);
});

const id = "00000000-0000-4000-8000-000000000000";
const preview = (stage, deal = id) =>
  spawnSync(process.execPath, ["scripts/clinic-sale.mjs", stage, deal], { encoding: "utf8" });

test("sales previews link stages to one hashed deal and reserve revenue for payment", () => {
  const events = ["qualified", "demo", "invoiced", "paid"].map(stage => {
    const result = preview(stage);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /^Preview only/);
    assert.ok(!result.stdout.includes(id));
    return JSON.parse(result.stdout.slice(result.stdout.indexOf("{")));
  });
  assert.equal(new Set(events.map(e => e.user_id)).size, 1);
  assert.equal(new Set(events.map(e => e.insert_id)).size, 4);
  assert.deepEqual(events.map(e => e.revenue), [undefined, undefined, undefined, 149]);
  assert.equal(preview("paid", id.replaceAll("-", "")).stdout, preview("paid").stdout);
  assert.notEqual(preview("clicked").status, 0);
  assert.notEqual(preview("paid", "test@example.com").status, 0);
});
