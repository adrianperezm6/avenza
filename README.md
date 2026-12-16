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

- Node.js 18+ and npm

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

## Configuration

The landing page can be configured via environment variables in `.env.local`:

### Calendly URL

The primary CTA button links to a Calendly scheduling page. Update this URL:

```env
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-username/evaluacion
```

This URL is used for:
- Navigation CTA button
- Hero primary CTA
- How It Works section CTA
- CTA Band main button

### Contact Email

Update the contact email displayed in the footer:

```env
NEXT_PUBLIC_CONTACT_EMAIL=hola@yourdomain.com
```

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

For questions or support, contact: hola@avenza.ec
