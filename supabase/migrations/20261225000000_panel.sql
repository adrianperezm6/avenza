-- Customer panel: one row of `companies` per Avenza customer. Every table carries company_id and
-- Row Level Security limits signed-in users to the companies they belong to.
-- Only the server (service_role) writes messages, through ingest_message().

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  locale text not null default 'es' check (locale in ('es', 'en')),
  timezone text not null default 'America/Guayaquil',
  -- Business hours, in the company's time zone. Used for the "after hours" metric.
  opens time not null default '09:00',
  closes time not null default '18:00',
  open_days int[] not null default '{1,2,3,4,5}', -- 0 = Sunday
  created_at timestamptz not null default now()
);

create table public.company_members (
  company_id uuid not null references public.companies on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  primary key (company_id, user_id)
);
create index on public.company_members (user_id);

create table public.whatsapp_numbers (
  phone_number_id text primary key, -- Meta's phone number ID, not the phone number
  company_id uuid not null references public.companies on delete cascade,
  display_phone text
);
create index on public.whatsapp_numbers (company_id);

-- Deleting a contact deletes their conversations and messages (data deletion requests).
create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies on delete cascade,
  wa_id text not null,
  name text,
  unique (company_id, wa_id)
);

-- A conversation ends after 24 hours without messages. The next message starts a new one.
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies on delete cascade,
  contact_id uuid not null references public.contacts on delete cascade,
  started_at timestamptz not null,
  last_message_at timestamptz not null,
  last_message_text text,
  last_message_type text not null default 'text',
  last_sender text not null check (last_sender in ('contact', 'agent', 'person')),
  message_count int not null default 0,
  first_response_seconds int,
  had_agent boolean not null default false,
  had_person boolean not null default false,
  outcome text check (outcome in ('appointment', 'sale', 'lead', 'none'))
);
create index on public.conversations (company_id, started_at desc);
create index on public.conversations (company_id, last_message_at desc);
create index on public.conversations (contact_id, last_message_at desc);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies on delete cascade,
  conversation_id uuid not null references public.conversations on delete cascade,
  wa_message_id text not null,
  sender text not null check (sender in ('contact', 'agent', 'person')),
  type text not null default 'text',
  body text,
  sent_at timestamptz not null,
  unique (company_id, wa_message_id)
);
create index on public.messages (conversation_id, sent_at);

-- Access -------------------------------------------------------------------------------------

create function public.my_company_ids() returns setof uuid
language sql stable security definer set search_path = '' as
$$ select company_id from public.company_members where user_id = auth.uid() $$;

alter table public.companies enable row level security;
alter table public.company_members enable row level security;
alter table public.whatsapp_numbers enable row level security;
alter table public.contacts enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

create policy "own companies" on public.companies for select to authenticated
  using (id in (select public.my_company_ids()));
create policy "own contacts" on public.contacts for select to authenticated
  using (company_id in (select public.my_company_ids()));
create policy "own conversations" on public.conversations for select to authenticated
  using (company_id in (select public.my_company_ids()));
create policy "own messages" on public.messages for select to authenticated
  using (company_id in (select public.my_company_ids()));
create policy "mark own outcomes" on public.conversations for update to authenticated
  using (company_id in (select public.my_company_ids()))
  with check (company_id in (select public.my_company_ids()));

revoke all on public.companies, public.company_members, public.whatsapp_numbers,
  public.contacts, public.conversations, public.messages from anon, authenticated;
grant select on public.companies, public.contacts, public.conversations, public.messages to authenticated;
-- Customers can change one thing only: the result of a conversation.
grant update (outcome) on public.conversations to authenticated;
grant all on public.companies, public.company_members, public.whatsapp_numbers,
  public.contacts, public.conversations, public.messages to service_role;

revoke all on function public.my_company_ids() from public, anon;
grant execute on function public.my_company_ids() to authenticated, service_role;

-- Ingest -------------------------------------------------------------------------------------

-- Stores one message. Safe to repeat (Meta retries deliveries) and to call out of order.
-- Returns the conversation ID, or null when the WhatsApp number is not registered.
create function public.ingest_message(
  p_phone_number_id text,
  p_contact text,
  p_contact_name text,
  p_message_id text,
  p_sender text,
  p_type text,
  p_body text,
  p_sent_at timestamptz
) returns uuid
language plpgsql set search_path = '' as $$
declare
  v_company uuid;
  v_contact uuid;
  v_conversation uuid;
begin
  select company_id into v_company from public.whatsapp_numbers where phone_number_id = p_phone_number_id;
  if v_company is null then return null; end if;

  -- The upsert also locks the contact, so simultaneous messages cannot open two conversations.
  insert into public.contacts as c (company_id, wa_id, name)
  values (v_company, p_contact, nullif(p_contact_name, ''))
  on conflict (company_id, wa_id) do update set name = coalesce(excluded.name, c.name)
  returning id into v_contact;

  select conversation_id into v_conversation from public.messages
  where company_id = v_company and wa_message_id = p_message_id;
  if found then return v_conversation; end if;

  select id into v_conversation from public.conversations
  where contact_id = v_contact
    and last_message_at >= p_sent_at - interval '24 hours'
    and started_at <= p_sent_at + interval '24 hours'
  order by last_message_at desc limit 1;

  if v_conversation is null then
    insert into public.conversations (company_id, contact_id, started_at, last_message_at, last_sender)
    values (v_company, v_contact, p_sent_at, p_sent_at, p_sender)
    returning id into v_conversation;
  end if;

  insert into public.messages (company_id, conversation_id, wa_message_id, sender, type, body, sent_at)
  values (v_company, v_conversation, p_message_id, p_sender, p_type, p_body, p_sent_at);

  -- Recompute from the messages, so late deliveries still give correct numbers.
  update public.conversations c set
    started_at = s.started_at,
    last_message_at = l.sent_at,
    last_message_text = left(l.body, 200),
    last_message_type = l.type,
    last_sender = l.sender,
    message_count = s.n,
    had_agent = s.had_agent,
    had_person = s.had_person,
    first_response_seconds = (
      select extract(epoch from min(r.sent_at) - s.first_inbound)::int from public.messages r
      where r.conversation_id = v_conversation and r.sender <> 'contact' and r.sent_at >= s.first_inbound
    )
  from (
    select min(sent_at) as started_at, count(*) as n,
      bool_or(sender = 'agent') as had_agent, bool_or(sender = 'person') as had_person,
      min(sent_at) filter (where sender = 'contact') as first_inbound
    from public.messages where conversation_id = v_conversation
  ) s, (
    -- WhatsApp times have one-second precision. On a tie, the reply is the later message.
    select sent_at, body, type, sender from public.messages where conversation_id = v_conversation
    order by sent_at desc, (sender <> 'contact') desc limit 1
  ) l
  where c.id = v_conversation;

  return v_conversation;
end $$;

revoke all on function public.ingest_message(text, text, text, text, text, text, text, timestamptz)
  from public, anon, authenticated;
grant execute on function public.ingest_message(text, text, text, text, text, text, text, timestamptz)
  to service_role;
