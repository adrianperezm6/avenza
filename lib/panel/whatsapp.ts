import { createHmac, timingSafeEqual } from "node:crypto";

export type Incoming = {
  phoneNumberId: string; contact: string; contactName: string | null; messageId: string;
  sender: "contact" | "agent" | "person"; type: string; body: string | null; sentAt: string;
};

export function sameSecret(a: string, b: string) {
  const [x, y] = [a, b].map((s) => createHmac("sha256", "avenza").update(s).digest());
  return timingSafeEqual(x, y);
}

/** Meta signs the raw request body with the app secret. */
export function validSignature(raw: string, header: string | null, secret: string) {
  return sameSecret(header ?? "", `sha256=${createHmac("sha256", secret).update(raw).digest("hex")}`);
}

type Media = { caption?: string; filename?: string };
type WaMessage = {
  id?: string; from?: string; from_user_id?: string; to?: string; to_user_id?: string; timestamp?: string; type?: string;
  text?: { body?: string }; button?: { text?: string };
  interactive?: { button_reply?: { title?: string }; list_reply?: { title?: string } };
  image?: Media; video?: Media; document?: Media;
};
type Value = {
  metadata?: { phone_number_id?: string };
  contacts?: { wa_id?: string; user_id?: string; profile?: { name?: string } }[];
  messages?: WaMessage[]; message_echoes?: WaMessage[];
};
export type WebhookPayload = { entry?: { changes?: { field?: string; value?: Value }[] }[] };

const TEXT_TYPES = ["text", "button", "interactive"];
const MEDIA_TYPES = ["image", "audio", "video", "document", "sticker", "location", "contacts"];

function content(m: WaMessage) {
  const type = m.type ?? "";
  const body = m.text?.body ?? m.button?.text ?? m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title
    ?? m.image?.caption ?? m.video?.caption ?? m.document?.caption ?? m.document?.filename ?? null;
  return { type: TEXT_TYPES.includes(type) && body ? "text" : MEDIA_TYPES.includes(type) ? type : "other", body };
}

/**
 * Messages in a Meta webhook delivery. `messages` are from customers. `smb_message_echoes` are replies
 * typed in the WhatsApp Business app on a coexistence number, so they come from the customer's team.
 * Replies sent through the API are not in webhooks: the agent reports them to /api/panel/messages.
 */
export function readWebhook(payload: WebhookPayload): Incoming[] {
  const out: Incoming[] = [];
  for (const { field, value } of (payload.entry ?? []).flatMap((e) => e.changes ?? [])) {
    const phoneNumberId = value?.metadata?.phone_number_id;
    if (!value || !phoneNumberId) continue;
    const add = (m: WaMessage, sender: Incoming["sender"], contact: string | undefined, contactName: string | null) => {
      if (!m.id || !contact || !m.timestamp || m.type === "reaction" || m.type === "system") return;
      out.push({ phoneNumberId, contact, contactName, messageId: m.id, sender, ...content(m), sentAt: new Date(Number(m.timestamp) * 1000).toISOString() });
    };
    if (field === "messages") {
      for (const m of value.messages ?? []) {
        const profile = value.contacts?.find((c) => (m.from && c.wa_id === m.from) || (m.from_user_id && c.user_id === m.from_user_id));
        add(m, "contact", m.from ?? m.from_user_id, profile?.profile?.name ?? null);
      }
    } else if (field === "smb_message_echoes") {
      for (const m of value.message_echoes ?? []) add(m, "person", m.to ?? m.to_user_id, null);
    }
  }
  return out;
}
