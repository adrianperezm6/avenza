import { storeMessage } from "@/lib/panel/supabase";
import { sameSecret } from "@/lib/panel/whatsapp";

/**
 * Agents report each reply they send here, because Meta's webhook does not include messages sent through the API.
 * Body: { phone_number_id, to, message_id, text, sender?: "agent" | "person", type?, sent_at? }
 */
export async function POST(request: Request) {
  const secret = process.env.PANEL_INGEST_SECRET;
  if (!secret || !process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) return new Response(null, { status: 503 });
  if (!sameSecret(request.headers.get("authorization") ?? "", `Bearer ${secret}`)) return new Response(null, { status: 401 });
  const b = await request.json().catch(() => null);
  const sentAt = b?.sent_at === undefined ? new Date() : new Date(b.sent_at);
  const strings = [b?.phone_number_id, b?.to, b?.message_id].every((v) => typeof v === "string" && v);
  const valid = strings && [undefined, "agent", "person"].includes(b.sender) && ["string", "undefined"].includes(typeof b.text)
    && ["string", "undefined"].includes(typeof b.type) && !Number.isNaN(sentAt.getTime());
  if (!valid) return Response.json({ error: "phone_number_id, to and message_id are required" }, { status: 400 });
  try {
    const stored = await storeMessage({
      phoneNumberId: b.phone_number_id, contact: b.to.replace(/^\+/, ""), contactName: null, messageId: b.message_id,
      sender: b.sender ?? "agent", type: b.type ?? "text", body: b.text ?? null, sentAt: sentAt.toISOString(),
    });
    return stored ? Response.json({ ok: true }) : Response.json({ error: "phone_number_id is not registered" }, { status: 404 });
  } catch (error) {
    console.error("Panel messages:", (error as Error).message);
    return new Response(null, { status: 500 });
  }
}
