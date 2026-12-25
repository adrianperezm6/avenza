import { storeMessage } from "@/lib/panel/supabase";
import { readWebhook, sameSecret, validSignature, type WebhookPayload } from "@/lib/panel/whatsapp";

/** Meta calls this once when the webhook is set up. */
export function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (!token || q.get("hub.mode") !== "subscribe" || !sameSecret(q.get("hub.verify_token") ?? "", token)) return new Response(null, { status: 403 });
  return new Response(q.get("hub.challenge") ?? "", { headers: { "content-type": "text/plain" } });
}

export async function POST(request: Request) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) return new Response(null, { status: 503 });
  const raw = await request.text();
  if (!validSignature(raw, request.headers.get("x-hub-signature-256"), secret)) return new Response(null, { status: 401 });
  let payload: WebhookPayload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    for (const message of readWebhook(payload)) {
      // Log the number ID only, never contacts or message text.
      if (!(await storeMessage(message))) console.warn("WhatsApp number is not registered:", message.phoneNumberId);
    }
  } catch (error) {
    // Meta retries failed deliveries. Messages already stored are skipped.
    console.error("WhatsApp webhook:", (error as Error).message);
    return new Response(null, { status: 500 });
  }
  return new Response(null, { status: 200 });
}
