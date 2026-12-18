# Avenza Landing Page

Production-quality marketing landing page for Avenza, an AI agents & automation services company focused on Ecuador and Latin America.

## Overview

This is a modern, responsive single-page website built with Next.js, TypeScript, and Tailwind CSS. The site presents Avenza's AI automation services in Spanish, targeting business owners and decision-makers in Ecuador and LatAm.

## Features

- ✨ Modern SaaS design aesthetic with clean typography and generous whitespace
- 📱 Mobile-first responsive design
- 🎨 Professional teal color scheme with subtle gradients
- 🚀 Fast and optimized for production
- ♿ Accessible with proper contrast and focus states
- 🌐 Spanish language (es-EC)
- 📊 No fake testimonials or case studies

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (Google Fonts)
- **Deployment:** Vercel-ready (or any static host)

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

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository to Vercel
3. Add your environment variables in the Vercel dashboard
4. Deploy

### Other Static Hosts

The site can be deployed to any static hosting service that supports Next.js:

- Netlify
- AWS Amplify
- Cloudflare Pages
- GitHub Pages (with static export)

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Home page (imports all sections)
│   └── globals.css          # Global styles
├── components/
│   ├── Navigation.tsx       # Sticky navigation bar
│   ├── Hero.tsx             # Hero section with main headline
│   ├── ProblemStrip.tsx     # Pain points strip
│   ├── Solutions.tsx        # Product cards (Ventas, Soporte, etc.)
│   ├── HowItWorks.tsx       # Sales process steps
│   ├── Results.tsx          # Outcomes benefit grid
│   ├── CTABand.tsx          # Final CTA section
│   └── Footer.tsx           # Footer with links
├── public/
│   └── favicon.svg          # Brand favicon
└── .env.local               # Environment configuration
```

## Landing Page Sections

1. **Sticky Navigation** - Logo, internal links, and CTA button
2. **Hero** - Main headline, subhead, CTAs, and illustrative chat UI
3. **Problem Strip** - Four common pain points for Ecuador SMBs
4. **Solutions** - Five product offerings (Ventas, Soporte, Operaciones, Talento, Enterprise)
5. **How It Works** - Nine-step sales process from prospect to monthly contract
6. **Results** - Six outcome categories Avenza designs for
7. **CTA Band** - Final call-to-action with evaluation details
8. **Footer** - Company info, links, and contact email

## Design Philosophy

- **Clean and modern** - SaaS landing page aesthetic
- **Results-focused** - Emphasizes measurable business outcomes, not "AI as a concept"
- **Trust-building** - Transparent process with pilot validation before commitment
- **Mobile-optimized** - WhatsApp-heavy audience requires excellent mobile UX
- **No fake social proof** - No invented metrics, testimonials, or customer logos

## Brand Guidelines

- **Primary Color:** Teal (from-teal-700 to-teal-600)
- **Typography:** Inter font family
- **Tone:** Professional, results-oriented, transparent
- **Language:** Spanish (Ecuador/LatAm variant)

## Customization

To customize the content:

1. Update copy in individual component files (`/components/*.tsx`)
2. Modify colors in `/app/globals.css` (CSS variables) and components (Tailwind classes)
3. Replace the placeholder Calendly URL and email in `.env.local`
4. Update metadata in `/app/layout.tsx` for SEO

## License

Private and proprietary to Avenza.

## Support

For sales inquiries, use the contact address configured for your deployment.
