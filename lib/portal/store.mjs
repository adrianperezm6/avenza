import postgres from "postgres";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { z } from "zod";

const text = z.string().trim().min(1);
const timestamp = z.iso.datetime({ offset: true });
const lead = z.strictObject({
  name: text, interest: text, channel: text, status: text, created: timestamp,
  messages: z.array(z.strictObject({
    sender: z.enum(["cliente", "agente", "equipo"]), body: text, at: timestamp,
  })).transform(messages => messages.sort((a, b) => Date.parse(a.at) - Date.parse(b.at))),
  handoff: text.optional(),
  resolvedByAgent: z.boolean().optional(),
});

export const snapshot = z.strictObject({
  business: text,
  leads: z.array(lead),
  appointments: z.array(z.strictObject({ name: text, service: text, at: timestamp, status: text })),
  services: z.array(z.strictObject({ name: text, price: z.number().nonnegative() })),
});
export const emailAddress = z.string().trim().toLowerCase().max(254).email();
export const passwordInput = z.string().min(12).max(256);
export const lifetime = 8 * 60 * 60;

export function localDemo() {
  return !process.env.VERCEL && !!process.env.PORTAL_DEMO_PASSWORD &&
    new URL(process.env.PORTAL_DATABASE_URL || "postgres://invalid").hostname === "127.0.0.1";
}

let connection;
export function db() {
  if (!process.env.PORTAL_DATABASE_URL) throw new Error("Missing PORTAL_DATABASE_URL");
  if (connection) return connection;
  connection = postgres(process.env.PORTAL_DATABASE_URL, {
    max: 3, idle_timeout: 20, connect_timeout: 5, prepare: false,
  });
  return connection;
}

const derive = promisify(scrypt);
export async function passwordHash(password, salt) {
  const key = await derive(password, salt, 64, {
    N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024,
  });
  return key.toString("hex");
}

const digest = token => createHash("sha256").update(token).digest("hex");
let pending = 0;

export async function login(emailInput, passwordInputValue) {
  const address = emailAddress.safeParse(emailInput);
  const password = passwordInput.safeParse(passwordInputValue);
  if (!address.success || !password.success || pending >= 2) return null;
  // Bound concurrent scrypt allocations within each server process.
  pending++;
  try {
    return await authenticate(address.data, password.data);
  } finally {
    pending--;
  }
}

async function authenticate(email, password) {
  const sql = db();
  const [account] = await sql`
    UPDATE portal_accounts SET
      attempts = CASE WHEN retry_at <= now() THEN 1 ELSE attempts + 1 END,
      retry_at = CASE WHEN retry_at <= now() THEN now() + interval '10 minutes' ELSE retry_at END
    WHERE email = ${email} AND (attempts < 10 OR retry_at <= now())
    RETURNING id, salt, password_hash`;
  const hash = await passwordHash(password, account?.salt ?? randomBytes(16).toString("hex"));
  if (!account || !timingSafeEqual(Buffer.from(hash), Buffer.from(account.password_hash))) return null;

  const token = randomBytes(32).toString("hex");
  const [session] = await sql`
    WITH verified AS (
      UPDATE portal_accounts SET attempts = 0
      WHERE id = ${account.id} AND password_hash = ${hash} RETURNING id
    )
    INSERT INTO portal_sessions (digest, account_id, expires)
    SELECT ${digest(token)}, id, now() + ${lifetime} * interval '1 second' FROM verified
    RETURNING account_id`;
  return session ? token : null;
}

export async function dashboard(token) {
  if (!token) return null;
  const sql = db();
  const [row] = await sql`
    SELECT a.data, a.updated FROM portal_sessions s
    JOIN portal_accounts a ON a.id = s.account_id
    WHERE s.digest = ${digest(token)} AND s.expires > now()`;
  return row ? { data: snapshot.parse(row.data), updated: new Date(row.updated) } : null;
}

export async function logout(token) {
  if (token) await db()`DELETE FROM portal_sessions WHERE digest = ${digest(token)}`;
}
