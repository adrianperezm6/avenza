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

## Customer portal

`/dashboard` is a private Spanish-language page with no marketing analytics. It uses one login per business.

### Before enabling customers on Vercel

1. Use separate preview and production PostgreSQL databases and a pooled TLS connection with certificate verification. Export the **server-only** `PORTAL_DATABASE_URL` in a trusted operator shell and run `node scripts/portal.mjs init` before deploying, including on existing portal databases to install the login-limit table. Never expose credentials via NEXT_PUBLIC variables.
2. Serve directly over HTTPS on Vercel with system environment variables enabled. Sign-in requires `VERCEL=1` and a single platform-supplied [x-vercel-forwarded-for](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for) IP. Missing or ambiguous values fail closed. Do not place another proxy in front without verifying that distinct client addresses reach Vercel. Non-Vercel mode is only for local development with a loopback database.
3. Before launch configure Vercel Firewall rate limiting for POST /dashboard/session per source IP across accounts (start at 30 requests/minute, adjust for shared networks). Monitor throttling. The application separately allows ten attempts per normalized email and source IP per ten minutes. Successful login clears only that pair. A shared network can still share a limit for the same account.
4. Set PORTAL_DATABASE_URL in the matching Vercel environment, rebuild to show the footer link, and verify sign-in, logout and account separation on a staging deployment before production. Do not enable the local demo on hosted deployments.

### Try two local accounts

Use a disposable database only. Start it locally, set the following values in your ignored .env.local (generate a demo-only password with `openssl rand -hex 24`; use only letters, digits, hyphens and underscores to avoid environment expansion), and run:

```sh
docker run -d --name avenza-db -e POSTGRES_PASSWORD=localdev -p 127.0.0.1:5432:5432 postgres:16-alpine
# PORTAL_DATABASE_URL=postgres://postgres:localdev@127.0.0.1:5432/postgres
# PORTAL_DEMO_PASSWORD=<random local value>
node --env-file=.env.local scripts/portal.mjs init
node --env-file=.env.local scripts/portal-demo.mjs
npm run dev
```

Open http://localhost:3000/dashboard, choose a business, then sign out to switch. The buttons require a loopback database and are disabled on Vercel. Never configure PORTAL_DEMO_PASSWORD outside a disposable local environment. With the server running, `node --env-file=.env.local --test scripts/portal.test.mjs` checks both logins, customer isolation and sign-out.

### Provision and refresh

Create one JSON snapshot per business outside the repository. Each lead represents one conversation. Use ISO timestamps with offsets, USD prices and empty arrays for missing collections. Optional fields: handoff and resolvedByAgent. Include only data this customer may see.

```json
{
  "business": "Clínica Ejemplo",
  "leads": [{
    "name": "Ana", "interest": "Consulta", "channel": "WhatsApp",
    "status": "Agendada", "created": "2026-12-23T14:00:00Z",
    "messages": [
      {"sender":"cliente","body":"¿Hay disponibilidad?","at":"2026-12-23T14:00:00Z"},
      {"sender":"agente","body":"Sí, mañana.","at":"2026-12-23T14:00:08Z"}
    ],
    "resolvedByAgent": true
  }],
  "appointments": [{"name":"Ana","service":"Consulta","at":"2026-12-24T14:00:00Z","status":"Confirmada"}],
  "services": [{"name":"Consulta","price":25}]
}
```

Use sender `cliente`, `agente` or `equipo`. Supply a unique password via PORTAL_PASSWORD in the operator process only (not command arguments). With PORTAL_DATABASE_URL exported:

```sh
node scripts/portal.mjs create customer@example.com /private/business.json
node scripts/portal.mjs import customer@example.com /private/business.json
node scripts/portal.mjs reset customer@example.com
```

Create refuses existing addresses. Import replaces one account's entire snapshot; verify the address and file match before importing. Reset changes the password and revokes all sessions. Logins use salted scrypt and eight-hour revocable cookies.

This is a read-only snapshot, not live CRM, calendar or messaging sync. The 30-day metrics end at import time (mainland Ecuador); response time averages the first reply, and resolution rates count only conversations with a reported outcome. Keep snapshots small enough to render in one page. Do not import medical or other regulated information without appropriate privacy and hosting controls.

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
