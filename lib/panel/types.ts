export type Lang = "es" | "en";
export type Sender = "contact" | "agent" | "person";
export const OUTCOMES = ["appointment", "sale", "lead", "none"] as const;
export type Outcome = (typeof OUTCOMES)[number];

export type Company = {
  id: string;
  name: string;
  locale: Lang;
  timezone: string;
  /** "HH:MM" or "HH:MM:SS", in the company's time zone. */
  opens: string;
  closes: string;
  /** 0 = Sunday. */
  open_days: number[];
};

/** The columns the metrics need. */
export type Stat = {
  id: string;
  started_at: string;
  last_sender: Sender;
  first_response_seconds: number | null;
  had_agent: boolean;
  had_person: boolean;
  outcome: Outcome | null;
};

export type Conversation = Stat & {
  last_message_at: string;
  last_message_text: string | null;
  last_message_type: string;
  message_count: number;
  contact: { name: string | null; wa_id: string };
};

export type Message = { id: string; sender: Sender; type: string; body: string | null; sent_at: string };

export const STATUSES = ["waiting", "agent", "person", "appointment", "sale", "lead"] as const;
export type Status = (typeof STATUSES)[number];
export type ListFilter = { q: string; status: Status | null; since: string | null; page: number };
export const PAGE_SIZE = 30;

export type PanelSource = {
  stats(since: string): Promise<Stat[]>;
  list(filter: ListFilter): Promise<{ rows: Conversation[]; total: number }>;
  conversation(id: string): Promise<{ conversation: Conversation; messages: Message[] } | null>;
};
