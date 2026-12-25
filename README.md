# Avenza Landing Page

Production-quality marketing landing page for Avenza, an AI agents & automation services company focused on Ecuador and Latin America.

## Marketing pages

Spanish and English marketing pages use separate root layouts in `app/(marketing-es)` and `app/(marketing-en)`. The shared page templates, editorial copy, and localized paths are in `lib/marketing`. Only interpolated, trusted local content belongs in the templates. Keep environment-provided text escaped. The site reuses the production fonts, analytics, Calendly integration and sales settings. Buttons and active tabs use `#3A4FD1`, main headings use Instrument Serif Regular, and text and controls use Geist.

The six main navigation items and all secondary tabs have real page URLs. The blog landing pages link to the full indexes at `/blog/archivo` and `/en/blog/archive`. Article URLs and RSS stay unchanged. The Spanish campaign remains at `/clinicas`, separate from the interactive industry example at `/ejemplo-clinicas`.

Run `npm run build`, then `npm run guard:prod`. With `npm start` running, use `node scripts/check-marketing.mjs` to check sitemap URLs, internal links, assets, video seeking, RSS and redirects. Supply the deployment origin as an argument to check a published version.

## Search and translation checks

Each public page has a permanent URL in both languages. Keep the path pair in `lib/i18n/routes.ts` or `lib/marketing/routes.mjs` so the XML sitemap, language links and redirects use the same paths. Marketing metadata lives in `lib/marketing/search.ts`, regional and policy metadata in `lib/landing-pages.ts` and article titles in `lib/blog/seo.ts`. Each journal edition serves its own RSS feed.

Run `node scripts/check-seo.mjs http://127.0.0.1:3000` against a running production build after editing content. The script checks the server-rendered HTML, reciprocal language links, canonical URLs, unique titles and descriptions, structured data, internal links, images, video metadata, redirects and both feeds. Pass the public origin after deploying to repeat the checks.

## Getting Started

### Prerequisites

- Node.js 22.18+ and npm (including the optional clinic reporting command)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.local.example .env.local
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Clinic sales flow

Send Spanish clinic prospects to [avenza.io/clinicas](https://avenza.io/clinicas). A visit to `/?utm_campaign=clinicas` also opens that page and keeps the campaign parameters. The English language and US campaign rules take precedence. The short video is a simulation with a transcript. Keep prospect-specific demos private.

### Public settings

Edit `.env.local` for local builds or the hosting environment for deployment, then rebuild. All of these values are public. Never enter credentials, single-customer invoices or private payment links.

| Variable | What to enter | Default if blank |
| --- | --- | --- |
| `NEXT_PUBLIC_CLINIC_DEMO_URL` | HTTPS Calendly event URL for the Spanish 10-minute demo | Request a time with Adrian on WhatsApp |
| `NEXT_PUBLIC_CLINIC_CHECKOUT_URL` | Reusable public HTTPS checkout URL for one US$149 setup | Request eligibility review and an invoice on WhatsApp |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Verified sales inbox, such as `sales@avenza.io` once it receives mail | `sales@easyconnectai.net` |
| `NEXT_PUBLIC_CALENDLY_URL` | General 30-minute Calendly profile or event | `https://calendly.com/avenzawork` |

The clinic page always offers a WhatsApp invoice request. If checkout is configured, customers who have confirmed eligibility can expand the payment section. The site does not verify eligibility or collect card data. Verify the account, amount, currency and payment status in the provider before onboarding. Sales messages go to Adrian's number in `lib/sales.ts`. Privacy and deletion requests retain their existing channels.

### Measurement

Amplitude tracks `clinicas_page_view`, `Clinic Video Started`, `Clinic Video Ended`, `Clinic Demo Clicked`, `Clinic Invoice Clicked` and `Clinic Checkout Clicked`. A booking is recorded as `Demo Booked` when the Calendly popup confirms it. WhatsApp requests open the conversation with a draft. The site cannot tell whether the person sent it.

Record confirmed outcomes from the CRM separately. The operator command uses Node 22.18+ and the same Amplitude project key as the site. The following preview uses an example ID and sends nothing.

```bash
npm run clinic:sale -- qualified 00000000-0000-4000-8000-000000000000
```

Replace the example with the 32-character Notion opportunity page ID, with or without hyphens. Use one row per opportunity. Choose a stage, check the preview, then append `--send` once per confirmed stage. Keep the CRM as the source of truth.

| Stage | Record only after |
| --- | --- |
| `qualified` | A decision-maker confirms a need and a viable account |
| `demo` | The team attends the live demo |
| `invoiced` | The invoice has been sent |
| `paid` | The one-time US$149 payment has settled |

The command hashes the deal ID locally and sends the stage with a stable [Amplitude insert ID](https://amplitude.com/docs/apis/analytics/http-v2). Never enter names, phone numbers, chat messages or patient data. The sales stages form a separate deal funnel. They are not automatically matched to anonymous website sessions. There is no payment webhook or automatic CRM sync.

Run `node --test scripts/clinic.test.mjs` to verify the settings and dry-run logic locally.

## Customer panel

Customers sign in at `/panel` to read their WhatsApp conversations and see their metrics. `/panel/demo` shows the same screens with fictional data and needs no account or settings. The panel is Spanish by default with an English switch, is not indexed, and loads neither the chat widget nor Amplitude.

| Part | Where |
| --- | --- |
| Tables, access rules and `ingest_message` | `supabase/migrations` |
| Metrics, copy, demo data and database access | `lib/panel` |
| Screens | `app/(panel)` and `components/panel` |
| Customer messages from Meta | `POST /api/whatsapp/webhook` |
| Replies sent by an agent | `POST /api/panel/messages` |

A conversation ends after 24 hours without messages. Row Level Security limits each user to their own companies. The only thing they can change is the result of a conversation, and the appointments and sales metric counts those marks.

### Set up

1. Create a Supabase project and run the SQL in `supabase/migrations`.
2. In Supabase, turn off public sign-ups, set up an SMTP sender, and put `{{ .Token }}` in the Magic Link email template so customers receive a code.
3. Fill in the panel variables from `.env.local.example` in the hosting environment.
4. In the Meta app, set the WhatsApp callback URL to `https://avenza.io/api/whatsapp/webhook` with your verify token. Subscribe to `messages`, and to `smb_message_echoes` for coexistence numbers. Check first that no other service uses the callback URL.

### Add a customer

Invite the user in Supabase (Authentication > Users), then run this with their details:

```sql
with c as (
  insert into companies (name, locale, timezone, opens, closes, open_days)
  values ('Company name', 'es', 'America/Guayaquil', '09:00', '18:00', '{1,2,3,4,5}') returning id
), n as (
  insert into whatsapp_numbers (phone_number_id, company_id, display_phone)
  select 'META_PHONE_NUMBER_ID', id, '+593...' from c
)
insert into company_members (company_id, user_id)
select c.id, u.id from c, auth.users u where u.email = 'customer@example.com';
```

Messages that arrive before the number is registered are not stored. Deleting a row in `contacts` deletes that person's conversations and messages.

### Report agent replies

Meta's webhook does not include messages sent through the API, so an agent must report each reply after sending it. Use the message ID that Meta returns. Repeating a call is safe.

```bash
curl -X POST https://avenza.io/api/panel/messages \
  -H "Authorization: Bearer $PANEL_INGEST_SECRET" -H "Content-Type: application/json" \
  -d '{"phone_number_id":"META_PHONE_NUMBER_ID","to":"593991234567","message_id":"wamid...","text":"Reply text"}'
```

Add `"sender":"person"` when a person sent it. Run `node --test scripts/panel.test.mjs` to check the metrics and the webhook parser.

## Building for Production

Build the static site:

```bash
npm run build
```

Test the production build locally:

```bash
npm start
```

## Deployment

Vercel builds the production site from the GitHub repository’s main branch. Keep the existing public sales settings and run the analytics guards before releasing.

## License

Private and proprietary to Avenza.

## Support

For sales inquiries, use the contact address configured for your deployment.
