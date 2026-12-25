import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Incoming } from "./whatsapp";

export const panelReady = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);

/** Acts as the signed-in customer. Row Level Security limits what it can read. */
export async function userClient() {
  const store = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (all) => {
        try {
          for (const { name, value, options } of all) store.set(name, value, options);
        } catch {
          // Pages cannot set cookies. proxy.ts refreshes the session.
        }
      },
    },
  });
}

/** Stores a message with the server key. False when the WhatsApp number is not registered. */
export async function storeMessage(m: Incoming) {
  const db = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, { auth: { persistSession: false } });
  const { data, error } = await db.rpc("ingest_message", {
    p_phone_number_id: m.phoneNumberId, p_contact: m.contact, p_contact_name: m.contactName, p_message_id: m.messageId,
    p_sender: m.sender, p_type: m.type, p_body: m.body, p_sent_at: m.sentAt,
  });
  if (error) throw new Error(`ingest_message: ${error.message}`);
  return data !== null;
}
