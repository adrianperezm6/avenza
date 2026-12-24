import assert from "node:assert/strict";
import test from "node:test";
import { snapshot, localDemo } from "../lib/portal/store.mjs";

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

test("local production server isolates two customers and revokes logout", { skip: !localDemo() }, async () => {
  const denied = await submit({ email: "sonrisa@example.test", password: "wrong-password" });
  assert.equal(denied.headers.get("location"), "/dashboard?error=login");
  assert.ok(!denied.headers.has("set-cookie"));
  const anonymous = await page();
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
