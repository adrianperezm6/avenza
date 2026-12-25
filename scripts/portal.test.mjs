import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { db, snapshot, localDemo, login, loginSource, logout } from "../lib/portal/store.mjs";

const url = "http://127.0.0.1:3000/dashboard";
const submit = fields => fetch(url + "/session", {
  method: "POST", redirect: "manual",
  headers: { "Sec-Fetch-Site": "same-origin" },
  body: new URLSearchParams(fields),
});

async function signIn(email) {
  const response = await submit({ email, password: process.env.PORTAL_DEMO_PASSWORD });
  assert.equal(response.headers.get("location"), "/dashboard#inicio");
  const cookie = response.headers.get("set-cookie");
  assert.ok(cookie?.includes("HttpOnly") && cookie.includes("SameSite=lax"));
  return cookie.split(";")[0];
}

async function page(cookie = "", query = "") {
  const response = await fetch(url + query, { headers: { cookie } });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control"), /no-store/);
  return response.text();
}

test("import rejects incomplete snapshots and invalid dates", () => {
  const data = { business: "Example", services: [], appointments: [], leads: [] };
  assert.deepEqual(snapshot.parse(data), data);
  assert.throws(() => snapshot.parse({ ...data, services: undefined }));
  assert.throws(() => snapshot.parse({ ...data, appointments: [
    { name: "Example", service: "Example", status: "Confirmed", at: "Monday" },
  ] }));
});

test("Vercel login requires an unambiguous platform address", t => {
  const original = process.env.VERCEL;
  t.after(() => {
    if (original === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = original;
  });
  process.env.VERCEL = "1";
  const headers = new Headers({ "x-forwarded-for": "192.0.2.2" });
  assert.throws(() => loginSource(headers));
  headers.set("x-vercel-forwarded-for", "192.0.2.3, 192.0.2.4");
  assert.throws(() => loginSource(headers));
  headers.set("x-vercel-forwarded-for", "192.0.2.3");
  assert.equal(loginSource(headers), "192.0.2.3");
});

test("an exhausted source does not block another source on the same account", { skip: !localDemo() }, async t => {
  const sql = db();
  const email = "sonrisa@example.test";
  const password = process.env.PORTAL_DEMO_PASSWORD;
  const source = "192.0.2.10";
  const bucket = createHash("sha256").update(source + ":" + email).digest("hex");
  t.after(async () => {
    await sql`DELETE FROM portal_login_limits WHERE bucket = ${bucket}`;
    await sql.end();
  });
  await sql`INSERT INTO portal_login_limits VALUES (${bucket}, 10, now() + interval '10 minutes')`;
  assert.equal(await login(email, password, source), null);
  const session = await login(email, password, "192.0.2.11");
  assert.ok(session);
  await logout(session);
  assert.equal(await login(email, password, source), null);
  await sql`UPDATE portal_login_limits SET retry_at = now() WHERE bucket = ${bucket}`;
  const renewed = await login(email, password, source);
  assert.ok(renewed);
  await logout(renewed);
});

test("local production server isolates two customers and revokes logout", { skip: !localDemo() }, async () => {
  const denied = await submit({ email: "sonrisa@example.test", password: "wrong-password" });
  assert.equal(denied.headers.get("location"), "/dashboard?error=login");
  assert.ok(!denied.headers.has("set-cookie"));
  const anonymous = await page();
  assert.match(anonymous, /<meta name="referrer" content="same-origin"\s*\/?\s*>/);
  assert.ok(anonymous.includes("Iniciar sesión") && !anonymous.includes("Andrea Molina"));

  const clinic = await signIn("sonrisa@example.test");
  const restaurant = await signIn("brasa@example.test");
  const a = await page(clinic, "?email=brasa@example.test");
  const b = await page(restaurant, "?email=sonrisa@example.test");
  assert.equal(a.match(/<rect [^>]*><title>[^<]+: \d+<\/title>/g)?.length, 30);
  for (const marker of ["Andrea Molina", "Blanqueamiento", "Dra. Paula Ríos"]) {
    assert.ok(a.includes(marker) && !b.includes(marker), marker);
  }
  for (const marker of ["Laura Torres", "Parrillada", "¿Aceptan mascotas?"]) {
    assert.ok(b.includes(marker) && !a.includes(marker), marker);
  }

  for (const cookie of [clinic, restaurant]) {
    const response = await fetch(url + "/session", {
      method: "POST", redirect: "manual", headers: { cookie, "Sec-Fetch-Site": "same-origin" },
      body: new URLSearchParams({ action: "logout" }),
    });
    assert.equal(response.status, 303);
    assert.ok((await page(cookie)).includes("Iniciar sesión"));
    if (cookie === clinic) assert.ok((await page(restaurant)).includes("Laura Torres"));
  }
});
