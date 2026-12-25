import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { db, emailAddress, passwordHash, passwordInput, snapshot } from "../lib/portal/store.mjs";

const sql = db();
const [command, address, file] = process.argv.slice(2);

async function run() {
  if (command === "init") {
    await sql`CREATE TABLE IF NOT EXISTS portal_accounts (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email text NOT NULL UNIQUE,
      salt text NOT NULL,
      password_hash text NOT NULL,
      data jsonb NOT NULL,
      updated timestamptz NOT NULL DEFAULT now()
    )`;
    await sql`CREATE TABLE IF NOT EXISTS portal_login_limits (
      bucket text PRIMARY KEY,
      attempts integer NOT NULL,
      retry_at timestamptz NOT NULL
    )`;
    await sql`CREATE INDEX IF NOT EXISTS portal_limits_expiry ON portal_login_limits (retry_at)`;
    await sql`CREATE TABLE IF NOT EXISTS portal_sessions (
      digest text PRIMARY KEY,
      account_id uuid NOT NULL REFERENCES portal_accounts ON DELETE CASCADE,
      expires timestamptz NOT NULL
    )`;
    return;
  }
  const email = emailAddress.parse(address);
  if (command === "create" || command === "reset") {
    const salt = randomBytes(16).toString("hex");
    const hash = await passwordHash(passwordInput.parse(process.env.PORTAL_PASSWORD), salt);
    if (command === "reset") {
      await sql.begin(async tx => {
        const [row] = await tx`UPDATE portal_accounts
          SET salt = ${salt}, password_hash = ${hash}
          WHERE email = ${email} RETURNING id`;
        if (!row) throw new Error("Unknown account");
        await tx`DELETE FROM portal_sessions WHERE account_id = ${row.id}`;
      });
    } else {
      const data = snapshot.parse(JSON.parse(await readFile(file, "utf8")));
      await sql`INSERT INTO portal_accounts (email, salt, password_hash, data)
        VALUES (${email}, ${salt}, ${hash}, ${sql.json(data)})`;
    }
  } else if (command === "import") {
    const data = snapshot.parse(JSON.parse(await readFile(file, "utf8")));
    const result = await sql`UPDATE portal_accounts SET data = ${sql.json(data)}, updated = now()
      WHERE email = ${email}`;
    if (!result.count) throw new Error("Unknown account");
  } else {
    throw new Error("Expected init, create, reset or import");
  }
  await sql`DELETE FROM portal_sessions WHERE expires <= now()`;
}

try {
  await run();
} catch (error) {
  console.error("Portal operation failed:", error.code ?? error.name, error.issues?.map(i => i.path));
  process.exitCode = 1;
} finally {
  await sql.end();
}
