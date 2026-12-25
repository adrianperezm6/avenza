import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { PAGE_SIZE, type Conversation, type Message, type PanelSource, type Stat } from "./types";

const STAT = "id,started_at,last_sender,first_response_seconds,had_agent,had_person,outcome";
const FULL = `${STAT},last_message_at,last_message_text,last_message_type,message_count,contact:contacts!inner(name,wa_id)`;
const CHUNK = 1000; // Supabase returns at most 1,000 rows per request.

async function all<T>(page: (from: number, to: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>) {
  const rows: T[] = [];
  for (;;) {
    const { data, error } = await page(rows.length, rows.length + CHUNK - 1);
    if (error) throw new Error(error.message);
    rows.push(...(data as T[]));
    if ((data as T[]).length < CHUNK) return rows;
  }
}

export function supabaseSource(db: SupabaseClient, companyId: string): PanelSource {
  return {
    stats: (since) =>
      all<Stat>((a, b) => db.from("conversations").select(STAT).eq("company_id", companyId).gte("started_at", since).order("started_at").order("id").range(a, b)),

    async list({ q, status, since, page }) {
      let query = db.from("conversations").select(FULL, { count: "exact" }).eq("company_id", companyId);
      if (since) query = query.gte("started_at", since);
      if (status === "waiting") query = query.eq("last_sender", "contact");
      else if (status === "agent") query = query.eq("had_agent", true).eq("had_person", false);
      else if (status === "person") query = query.eq("had_person", true);
      else if (status) query = query.eq("outcome", status);
      // Letters, digits and spaces only: the rest has meaning in the filter syntax.
      const name = q.replace(/[^\p{L}\p{M}\p{N} ]/gu, " ").trim();
      const digits = /\p{L}/u.test(q) ? "" : q.replace(/\D/g, "");
      if (name) query = query.or(`name.ilike.*${name}*${digits ? `,wa_id.like.*${digits}*` : ""}`, { referencedTable: "contacts" });
      const from = (page - 1) * PAGE_SIZE;
      const { data, error, count } = await query.order("last_message_at", { ascending: false }).order("id").range(from, from + PAGE_SIZE - 1);
      if (error?.code === "PGRST103") return { rows: [], total: 0 }; // Page past the end.
      if (error) throw new Error(error.message);
      return { rows: data as unknown as Conversation[], total: count ?? 0 };
    },

    async conversation(id) {
      if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
      const { data, error } = await db.from("conversations").select(FULL).eq("company_id", companyId).eq("id", id).maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) return null;
      const messages = await all<Message>((a, b) =>
        db.from("messages").select("id,sender,type,body,sent_at").eq("conversation_id", id).order("sent_at").order("id").range(a, b));
      // One-second precision: on a tie, show the customer's message before the reply.
      messages.sort((x, y) => Date.parse(x.sent_at) - Date.parse(y.sent_at) || Number(x.sender !== "contact") - Number(y.sender !== "contact"));
      return { conversation: data as unknown as Conversation, messages };
    },
  };
}
