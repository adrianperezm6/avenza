// Traducciones al inglés del CMO (/workspace/avenza/blog-en/, manifest.json). Texto sin cambios.
// Generado: un objeto por artículo; `esSlug` enlaza con el original en lib/blog/posts.
import type { PostEn } from "./types";
export const ALL_EN: PostEn[] = [
  {
    "slug": "ai-agent-vs-chatbot",
    "esSlug": "agente-ia-vs-chatbot",
    "section": "Guías",
    "title": "AI agent vs. chatbot: what's the difference for your company?",
    "seoTitle": "What's the difference between a chatbot and an AI agent?",
    "dek": "A menu chatbot makes people pick from options. An AI agent understands what the customer writes and moves them to the next step.",
    "metaDescription": "A menu chatbot makes people pick from options. An AI agent understands what the customer writes and moves them to the next step.",
    "ogTitle": "What's the difference between a chatbot and an AI agent?",
    "ogDescription": "A menu chatbot makes people pick from options. An AI agent understands what the customer writes and moves them to the next step.",
    "date": "2026-10-31",
    "author": "Adrian Perez, founder",
    "coverAlt": "Comparison between a menu of options and a natural conversation",
    "coverAltOg": "Blue halftone dot pattern forming a circle on a light paper background",
    "sources": [],
    "body": "## The short answer\n\nA menu chatbot follows a fixed script: the customer picks \"1,\" \"2\" or \"3.\" An AI agent understands messages written in the customer's own words, answers with your company's information, sends the booking link and hands the conversation to a person when it doesn't know the answer.\n\n## What a menu chatbot is\n\nIt's a tree of options. It works if the customer asks exactly what the menu expects.\n\n> **Customer:** Hi, are you open Saturday, and how long does a cleaning take?\n> **Bot:** Choose an option: 1) Hours 2) Services 3) Talk to an advisor\n> **Customer:** both things\n> **Bot:** Invalid option. Choose 1, 2 or 3.\n\n## What an AI agent is\n\nIt's an assistant that reads the whole message and answers based on the information you give it: hours, services, frequently asked questions.\n\n> **Customer:** Hi, are you open Saturday, and how long does a cleaning take?\n> **Agent:** Hi! Yes, we're open Saturday mornings. A cleaning takes about 45 minutes. Would you like to pick a time? Here's the booking link 👉 yourbusiness.com/book\n\n## Comparison table\n\n| | Menu chatbot | AI agent |\n|---|---|---|\n| Free-form messages | No, options only | Yes |\n| Several questions at once | No | Yes |\n| Uses your company's information | Fixed answers only | Yes, whatever you load into it |\n| Handoff to a person | An \"advisor\" button | When it doesn't know, or the customer asks |\n| Next step | The customer has to find it | Sends the right link |\n\n## When a chatbot is enough and when an agent makes sense\n\nA menu is enough if you get few questions and they're always the same. An agent makes sense if your customers write in their own words, ask several questions together, or message you after hours and leave without an answer.\n\n## What happens if the agent doesn't know the answer\n\nA responsible agent doesn't make things up. If the question isn't in the information you gave it, it says so and hands the conversation to someone on your team.\n\n## Frequently asked questions\n\n**What's the difference between a chatbot and an AI agent?**\nA chatbot follows fixed options; an agent understands what the customer writes, answers with your company's information and moves them to the next step, like the booking link. If it doesn't know something, it hands the conversation to a person.\n\n**Does it replace my team?**\nNo. It handles repetitive questions and answers instantly, including after hours. Your team keeps what needs judgment: special cases, complaints and complex sales.\n\n**What happens if it can't answer?**\nIt says so and passes the conversation to a person instead of making up an answer.\n\n[Book a 30-minute call with Avenza](https://calendly.com/avenzawork)\n\n> **What this means for your company**\n> If your customers get frustrated with an options menu, the problem isn't WhatsApp: it's the script. Avenza sets up an AI agent on WhatsApp that answers instantly and sends the booking link. [Book a 30-minute call](https://calendly.com/avenzawork)."
  },
  {
    "slug": "whatsapp-business-api",
    "esSlug": "api-whatsapp-business",
    "section": "Guías",
    "title": "WhatsApp Business API: what it is and how to connect your number without losing it",
    "seoTitle": "Do I need the WhatsApp Business API?",
    "dek": "The WhatsApp Business app depends on a person replying by hand. The API is what lets an AI agent reply on its own, at any hour.",
    "metaDescription": "The WhatsApp Business app depends on a person replying by hand. The API is what lets an AI agent reply on its own, at any hour.",
    "ogTitle": "Do I need the WhatsApp Business API?",
    "ogDescription": "The WhatsApp Business app depends on a person replying by hand. The API is what lets an AI agent reply on its own, at any hour.",
    "date": "2026-10-31",
    "author": "Adrian Perez, founder",
    "coverAlt": "A phone connected to an assistant that answers messages",
    "coverAltOg": "Blue halftone dot pattern forming waves on a light paper background",
    "sources": [
      {
        "title": "WhatsApp Business Platform (Meta)",
        "url": "https://business.whatsapp.com/products/business-platform"
      },
      {
        "title": "Onboarding WhatsApp Business app users / coexistence (Meta for Developers)",
        "url": "https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users"
      }
    ],
    "body": "## The short answer\n\nThe WhatsApp Business app is a phone with a person replying by hand. The WhatsApp Business API (Meta's WhatsApp Business Platform, through the Cloud API) is what lets an AI agent reply automatically, 24 hours a day.\n\n## App vs. API\n\n| | WhatsApp Business app | API (Meta Cloud API) |\n|---|---|---|\n| Who replies | A person, by hand | An AI agent, automatically |\n| Hours | When someone is on the phone | 24/7 |\n| Where it lives | On a phone | On Meta's platform |\n\n## Can I keep my current number?\n\nYes. With **coexistence**, your number stays in the app and is also connected to the API. You keep your chats and can still reply from your phone.\n\nWithout coexistence, a number that moves to the API stops working in the app.\n\n## How it connects\n\nThe connection goes through a Meta-authorized provider, with no code:\n\n1. You log in with Facebook.\n2. You choose your WhatsApp Business account.\n3. You confirm the number with a code.\n\n## How long it takes\n\nThe connection takes minutes. After that, Meta reviews your account's display name, which can take about a day or more, and may ask to verify your company. Timing depends on Meta.\n\n## Frequently asked questions\n\n**Do I need to know how to code?**\nNo. You log in with Facebook, choose your account and confirm the number with a code.\n\n**Do I lose my chats?**\nWith coexistence, no: the number stays in the app with your chats and is also connected to the API.\n\n**How long does approval take?**\nThe connection takes minutes; the display name review depends on Meta and can take about a day or more.\n\n[Book a 30-minute call with Avenza](https://calendly.com/avenzawork)\n\n> **What this means for your company**\n> You can have an AI agent answering on WhatsApp without changing your number or giving up your phone. Avenza connects an agent that answers instantly and sends the booking link. [Book a 30-minute call](https://calendly.com/avenzawork)."
  },
  {
    "slug": "can-whatsapp-block-my-number-for-using-ai",
    "esSlug": "bloqueo-numero-whatsapp-ia",
    "section": "Guías",
    "title": "Can WhatsApp block my number for using AI?",
    "seoTitle": "Can WhatsApp block my number for using a bot?",
    "dek": "Bots that run on the regular app violate WhatsApp's terms. The official API is the way to use AI without putting your number at risk, though the anti-spam rules still apply.",
    "metaDescription": "Bots that run on the regular app violate WhatsApp's terms. The official API is the way to use AI without putting your number at risk, though the anti-spam rules still apply.",
    "ogTitle": "Can WhatsApp block my number for using a bot?",
    "ogDescription": "Bots that run on the regular app violate WhatsApp's terms. The official API is the way to use AI without putting your number at risk, though the anti-spam rules still apply.",
    "date": "2026-10-31",
    "author": "Adrian Perez, founder",
    "coverAlt": "A phone with a protective shield",
    "coverAltOg": "Blue halftone dot pattern forming a diagonal band on a light paper background",
    "sources": [
      {
        "title": "Unauthorized use of automated or bulk messaging on WhatsApp (WhatsApp Help Center)",
        "url": "https://faq.whatsapp.com/5957850900902049"
      },
      {
        "title": "About account bans (WhatsApp Help Center)",
        "url": "https://faq.whatsapp.com/465883178708358"
      },
      {
        "title": "WhatsApp Business Messaging Policy (WhatsApp)",
        "url": "https://business.whatsapp.com/policy"
      },
      {
        "title": "WhatsApp Terms of Service",
        "url": "https://www.whatsapp.com/legal/terms-of-service"
      }
    ],
    "body": "## The short answer\n\nIt depends on how the AI is connected. Bots and add-ons that run on the regular WhatsApp app violate its terms and can get your number blocked. The official WhatsApp Business API is the way to use AI without taking that risk. The risk is never zero: Meta's spam and quality policies still apply.\n\n## Why WhatsApp blocks numbers\n\nWhatsApp explains that it bans accounts when it believes their activity violates its Terms of Service, for example spam, scams or risks to users' safety ([Help Center](https://faq.whatsapp.com/465883178708358)).\n\nIt also says its products aren't designed for unauthorized bulk or automated messaging, and that this has always violated its terms ([Help Center](https://faq.whatsapp.com/5957850900902049)). For businesses, it offers two official tools: the WhatsApp Business app and the WhatsApp Business Platform.\n\nOne useful detail from the same article: receiving many messages at once does not cause a ban.\n\n## QR connection vs. the official API\n\nBots that connect by scanning a QR code, or that are installed on top of the regular app, are not the official way to automate. They break the terms and can cost you your number.\n\nThe official API is the route Meta offers so a company can reply automatically.\n\n## Good practices\n\n- Reply to people who write to you; don't send unsolicited bulk messages.\n- Follow the [WhatsApp Business messaging policy](https://business.whatsapp.com/policy).\n- Let people ask to stop receiving messages, and respect it.\n\n## How a responsible agent works\n\nIt uses the official API, replies only to people who write in, answers instantly and sends the booking link. When it doesn't know something, it hands the conversation to a person.\n\n## Frequently asked questions\n\n**Is using a bot against WhatsApp's rules?**\nUsing bots on top of the regular app does violate its terms. Automating through the official WhatsApp Business API is the route Meta offers companies, as long as you respect its messaging policies.\n\n**Is connecting by QR riskier?**\nYes. QR connections or add-ons on top of the regular app are not official and can lead to your number being blocked.\n\n**What do I do if I get blocked?**\nWhatsApp shows a notice and lets you request a review from the app. If that option doesn't appear, the ban is final ([Help Center](https://faq.whatsapp.com/465883178708358)).\n\n**Can I send bulk messages?**\nWhatsApp prohibits unauthorized bulk or automated messaging. An agent that only replies to people who write in avoids that problem.\n\n[Book a 30-minute call with Avenza](https://calendly.com/avenzawork)\n\n> **What this means for your company**\n> If you're going to use AI on WhatsApp, do it through the official API and only to reply to people who write to you. That's how Avenza works: an agent that answers instantly and sends the booking link. [Book a 30-minute call](https://calendly.com/avenzawork)."
  },
  {
    "slug": "dapta-raises-6-million-ai-agents-non-english-businesses",
    "esSlug": "dapta-levanta-6-millones-agentes-ia",
    "section": "Noticias",
    "title": "Dapta raises $6 million to bring AI agents to businesses that don't speak English",
    "seoTitle": "Dapta raises $6 million to bring AI agents to businesses that don't speak English",
    "dek": "The Colombian startup closed a seed round led by Chingona Ventures to grow its sales agents on WhatsApp and phone.",
    "metaDescription": "The Colombian startup closed a seed round led by Chingona Ventures to grow its sales agents on WhatsApp and phone.",
    "ogTitle": "Dapta raises $6 million to bring AI agents to businesses that don't speak English",
    "ogDescription": "The Colombian startup closed a seed round led by Chingona Ventures to grow its sales agents on WhatsApp and phone.",
    "date": "2026-10-20",
    "dateline": "BOGOTÁ, Oct 20, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "Illustration of a WhatsApp chat over a map of the Americas",
    "coverAltOg": "Blue halftone dot pattern forming a ring on a light paper background",
    "sources": [
      {
        "title": "Dapta Raises $6M to Bring AI Agents to Non-English Businesses (Dapta, Oct 13, 2026)",
        "url": "https://dapta.ai/blog-posts/dapta-raises-6m-seed-round/"
      },
      {
        "title": "Dapta raises $6M seed round led by Chingona Ventures (LatamList, Oct 20, 2026)",
        "url": "https://latamlist.com/dapta-raises-6m-seed-round-led-by-chingona-ventures/"
      },
      {
        "title": "Dapta: $6 million seed round (Datapile)",
        "url": "https://datapile.co/funding-news/dapta-19286"
      }
    ],
    "body": "**BOGOTÁ, Oct 20, 2026** — Dapta, a Colombian artificial intelligence startup, raised a $6 million seed round to grow its sales agents. Chingona Ventures leads the round, with Crew Capital and Cometa, and Broom Ventures, 500 Global and Fen Ventures also take part.\n\nThe company announced it on its blog on October 13. LatamList reported it on the 20th.\n\n## What Dapta does\n\nDapta builds AI agents that contact potential customers on WhatsApp and by phone, answer questions and qualify leads, according to Datapile's listing.\n\nIts CEO, Nicolas Rojas, describes it as \"the platform where any business builds its own AI team, with no engineers.\"\n\n## Where the money is going\n\nRojas writes that the round has one goal: to win its category in the United States. It plans more content and community for Spanish-speaking founders, and agents that run the front office on their own.\n\nThe title of the announcement sums up the bet: bringing AI agents to businesses that don't work in English.\n\n## Why it matters\n\nInvestors are funding agents that work inside the channels where customers already are, like WhatsApp, rather than in a new app. And language stops being a barrier: the product is designed in Spanish first.\n\n## Sources\n\n- [Dapta announcement](https://dapta.ai/blog-posts/dapta-raises-6m-seed-round/)\n- [LatamList](https://latamlist.com/dapta-raises-6m-seed-round-led-by-chingona-ventures/)\n- [Datapile](https://datapile.co/funding-news/dapta-19286)\n\n> **What this means for your company**\n> Your customers already write to you on WhatsApp, and more and more tools are being built to answer them there, in their language. It's worth measuring how many messages arrive after hours and how long you take to reply. That's what Avenza is for: an agent on WhatsApp that answers instantly and sends the booking link. If you'd like to see how it works, [book a 30-minute call with Avenza](https://calendly.com/avenzawork)."
  },
  {
    "slug": "mistral-voxtral-3-voice-agents",
    "esSlug": "mistral-voxtral-3-agentes-de-voz",
    "section": "Noticias",
    "title": "Mistral launches Voxtral 3: agents that listen, think and respond in under a second",
    "seoTitle": "Mistral launches Voxtral 3: agents that listen, think and respond in under a second",
    "dek": "The French company introduced new voice models and a kit for building agents that handle phone and web calls in more than 50 languages.",
    "metaDescription": "The French company introduced new voice models and a kit for building agents that handle phone and web calls in more than 50 languages.",
    "ogTitle": "Mistral launches Voxtral 3: agents that listen, think and respond in under a second",
    "ogDescription": "The French company introduced new voice models and a kit for building agents that handle phone and web calls in more than 50 languages.",
    "date": "2026-10-20",
    "dateline": "PARIS, Oct 20, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A sound wave turning into a speech bubble",
    "coverAltOg": "Blue halftone dot pattern forming a diamond on a light paper background",
    "sources": [
      {
        "title": "Voxtral 3: Speech-to-Text, TTS & Voice Agents (Mistral)",
        "url": "https://mistral.ai/news/voxtral-3/"
      },
      {
        "title": "Changelog, October 20 (Mistral Docs)",
        "url": "https://docs.mistral.ai/resources/changelogs"
      },
      {
        "title": "Mistral AI Launches Voxtral 3 With Voice Agent SDK and 50+ Languages (Technobezz)",
        "url": "https://www.technobezz.com/news/mistral-ai-voxtral-3-voice-agent-sdk"
      }
    ],
    "body": "**PARIS, Oct 20, 2026** — Mistral, the French AI lab, launched Voxtral 3, a family of voice models and a kit (SDK) for building agents that hold real-time conversations by phone or on the web.\n\nThe family includes three transcription models and one speech synthesis model. They transcribe in more than 50 languages and speak in more than 35, according to Mistral.\n\n## How it works\n\nThe kit combines four steps into one: listening, reasoning, using tools and speaking. It's built on LiveKit.\n\nMistral says each turn of the conversation completes in under a second and that the agent stops talking when the person interrupts it.\n\nIt works over phone lines (SIP) and in browsers and apps (WebRTC). It's used through Mistral's API, with servers in Europe, the United States and global, or installed on your own infrastructure.\n\n## Who it's for\n\nMistral is aiming at contact centers, service desks and virtual assistants: places where people call and expect a quick answer.\n\n## Why it matters\n\nUntil recently, a voice agent meant stitching together several pieces from different providers. Now a single kit covers the whole path. That lowers the barrier for more companies to try agents that answer by voice, not just by text.\n\n## Sources\n\n- [Mistral announcement](https://mistral.ai/news/voxtral-3/)\n- [Mistral changelog](https://docs.mistral.ai/resources/changelogs)\n- [Technobezz](https://www.technobezz.com/news/mistral-ai-voxtral-3-voice-agent-sdk)\n\n> **What this means for your company**\n> Fast response is becoming the norm, whether by voice or by chat. If a customer waits hours today for someone to reply, that gap shows more every month. Avenza applies the same idea on WhatsApp: an agent that answers instantly and sends the booking link. If you'd like to see how it works, [book a 30-minute call with Avenza](https://calendly.com/avenzawork)."
  },
  {
    "slug": "tractian-raises-130-million-series-d-factory-ai",
    "esSlug": "tractian-serie-d-130-millones",
    "section": "Noticias",
    "title": "Tractian raises $130 million and is now valued at $1.4 billion with AI for factories",
    "seoTitle": "Tractian raises $130 million and is now valued at $1.4 billion with AI for factories",
    "dek": "The Brazil-founded company closed a Series D led by Sapphire Ventures and M&G's Catalyst for its AI that predicts machine failures.",
    "metaDescription": "The Brazil-founded company closed a Series D led by Sapphire Ventures and M&G's Catalyst for its AI that predicts machine failures.",
    "ogTitle": "Tractian raises $130 million and is now valued at $1.4 billion with AI for factories",
    "ogDescription": "The Brazil-founded company closed a Series D led by Sapphire Ventures and M&G's Catalyst for its AI that predicts machine failures.",
    "date": "2026-10-23",
    "dateline": "SÃO PAULO, Oct 23, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "An industrial gear with a sensor and a pulse line",
    "coverAltOg": "Blue halftone dot pattern forming two circles on a light paper background",
    "sources": [
      {
        "title": "Tractian raises $130M Series D at $1.4B valuation (LatamList, Oct 23, 2026)",
        "url": "https://latamlist.com/tractian-raises-130m-series-d-at-1-4b-valuation/"
      },
      {
        "title": "Week 43: Latin America Startup Funding Led by Tractian (Techloy, Oct 23, 2026)",
        "url": "https://www.techloy.com/week-43-latin-america-startup-funding-tractian/"
      }
    ],
    "body": "**SÃO PAULO, Oct 23, 2026** — Tractian, an industrial AI company founded in Brazil, raised $130 million in a Series D round that values it at $1.4 billion.\n\nSapphire Ventures and Catalyst, from M&G, lead the round. N47, General Catalyst, Bosch Ventures, 53 Stations, Monashees, Endeavor Catalyst, Norte Ventures and Y Combinator take part.\n\n## What it does\n\nTractian combines sensors and AI software. It monitors industrial equipment, detects failures before they happen and recommends what maintenance to do.\n\n## The week in context\n\nIt was the largest round of the week in the region. According to Techloy, Latin American startups raised $181.9 million in rounds disclosed that week, most of it in industrial AI and health.\n\n## Why it matters\n\nThe AI that attracts the most money isn't always the flashiest. Tractian solves a concrete, expensive problem: a machine that stops without warning. Investors are rewarding tools that save time and prevent measurable losses.\n\n## Sources\n\n- [LatamList](https://latamlist.com/tractian-raises-130m-series-d-at-1-4b-valuation/)\n- [Techloy](https://www.techloy.com/week-43-latin-america-startup-funding-tractian/)\n\n> **What this means for your company**\n> The useful question isn't \"how do I use AI?\" but \"what problem costs me money every week?\" For many companies, that problem is a customer who writes in and nobody answers in time. That's where Avenza works: an agent on WhatsApp that answers instantly and sends the booking link. If you'd like to see how it works, [book a 30-minute call with Avenza](https://calendly.com/avenzawork)."
  },
  {
    "slug": "matria-alice-ai-agents-hospitals",
    "esSlug": "matria-alice-agentes-ia-salud",
    "section": "Noticias",
    "title": "AI agents arrive in hospitals: Matria raises $6.5 million and Alice $40 million",
    "seoTitle": "AI agents arrive in hospitals: Matria raises $6.5 million and Alice $40 million",
    "dek": "Two Brazilian health companies raised capital to use AI for administrative tasks: exams, payments and visit notes.",
    "metaDescription": "Two Brazilian health companies raised capital to use AI for administrative tasks: exams, payments and visit notes.",
    "ogTitle": "AI agents arrive in hospitals: Matria raises $6.5 million and Alice $40 million",
    "ogDescription": "Two Brazilian health companies raised capital to use AI for administrative tasks: exams, payments and visit notes.",
    "date": "2026-10-23",
    "dateline": "BELO HORIZONTE, Oct 23, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A medical clipboard surrounded by speech bubbles",
    "coverAltOg": "Blue halftone dot pattern forming vertical bars on a light paper background",
    "sources": [
      {
        "title": "Week 43: Latin America Startup Funding Led by Tractian (Techloy, Oct 23, 2026)",
        "url": "https://www.techloy.com/week-43-latin-america-startup-funding-tractian/"
      },
      {
        "title": "Alice raises $40M Series D led by IFC (LatamList, Oct 20, 2026)",
        "url": "https://latamlist.com/alice-raises-40m-series-d-led-by-ifc/"
      }
    ],
    "body": "**BELO HORIZONTE, Oct 23, 2026** — Matria, a health company from Belo Horizonte, raised $6.5 million in a seed round for its AI agents for hospitals. That same week, Alice, also from Brazil, raised $40 million in a Series D.\n\n## Matria: agents for administrative work\n\nAstella leads Matria's round, with Endeavor Scale Up Ventures, Floating Point, FluentVC and its investor Afya.\n\nIts agents connect a hospital's management, billing and clinical systems. They schedule exams, organize payments and identify pending clinical needs, according to Techloy. It will use the money for product, engineering and expansion in Brazil and Mexico.\n\n## Alice: AI in the health plan\n\nAlice offers health plans. The International Finance Corporation (IFC) leads its Series D, with DEG, Finnfund, Kaszek, ThornTree Capital and Canary.\n\nIt will use the funds for its AI operations: supporting doctors with visit notes and helping its members find their way through the health system.\n\n## What we'd do this week\n\nCount how many repetitive tasks your team handles each day: confirming appointments, answering the same questions, sending links. That list is the best starting point for any agent.\n\n## Frequently asked questions\n\n**Does this change how I handle WhatsApp?**\nNot overnight. But it shows where customer service is heading: agents take the repetitive work and people take what needs judgment. On WhatsApp, that starts with quickly answering frequently asked questions and sending the right link.\n\n**Should I do something now?**\nYou don't need to buy anything. It is worth measuring how long you take to reply and how many messages arrive after hours. With those two numbers you'll know whether an agent makes sense for your company.\n\n## Sources\n\n- [Techloy](https://www.techloy.com/week-43-latin-america-startup-funding-tractian/)\n- [LatamList](https://latamlist.com/alice-raises-40m-series-d-led-by-ifc/)\n\n> **What this means for your company**\n> AI in health starts with administration, not diagnosis. The same goes for any company that runs on appointments: answer quickly and point the person to the right next step. If you'd like to see how it works on WhatsApp, [book a 30-minute call with Avenza](https://calendly.com/avenzawork)."
  },
  {
    "slug": "crusoe-paraguay-itaipu-ai-cloud",
    "esSlug": "crusoe-paraguay-itaipu-nube-ia",
    "section": "Noticias",
    "title": "Crusoe picks Paraguay and Itaipú's power for its first AI cloud in the region",
    "seoTitle": "Crusoe picks Paraguay and Itaipú's power for its first AI cloud in the region",
    "dek": "The U.S. company and Paraguay's Araico will build an AI computing center next to the dam, with a start expected in mid-2027.",
    "metaDescription": "The U.S. company and Paraguay's Araico will build an AI computing center next to the dam, with a start expected in mid-2027.",
    "ogTitle": "Crusoe picks Paraguay and Itaipú's power for its first AI cloud in the region",
    "ogDescription": "The U.S. company and Paraguay's Araico will build an AI computing center next to the dam, with a start expected in mid-2027.",
    "date": "2026-10-22",
    "dateline": "ASUNCIÓN, Oct 22, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A hydroelectric dam connected to rows of servers",
    "coverAltOg": "Blue halftone dot pattern forming a spiral on a light paper background",
    "sources": [
      {
        "title": "Crusoe Partners with Araico to Deploy AI Cloud Infrastructure in Paraguay (Crusoe, Oct 22, 2026)",
        "url": "https://www.crusoe.ai/resources/newsroom/crusoe-araico-hydroelectric-ai-infrastructure-partnership"
      },
      {
        "title": "U.S. firm plans AI data centers powered by Paraguay's Itaipu dam (UPI, Oct 22, 2026)",
        "url": "https://www.upi.com/Top_News/World-News/2026/10/22/latam-paraguay-data-center-plan/7691792685697/"
      }
    ],
    "body": "**ASUNCIÓN, Oct 22, 2026** — Crusoe, a U.S. AI infrastructure company, announced a partnership with Paraguayan developer Araico to build its first AI cloud site in Latin America, next to the Itaipú dam's substation.\n\nThe initial deployment is expected for mid-2027. Crusoe talks about a path to up to 106 MW of capacity and long-term options of around 280 MW.\n\n## Who does what\n\nAraico develops the land and local infrastructure. Crusoe installs and operates the computing equipment. The site will use hydroelectric power from Itaipú, the dam that Brazil and Paraguay share, and will serve customers in the United States and Latin America.\n\n## What isn't known\n\nNeither Crusoe nor the U.S. government disclosed the amount of the investment, according to UPI. Deputy Secretary of State Christopher Landau wrote on X that the deal \"has the potential to be the largest foreign private investment in Paraguay's history.\"\n\n## Summary in 3 lines\n\n- Crusoe's first AI cloud in the region.\n- 100% hydroelectric power from Itaipú.\n- Expected start: mid-2027.\n\n## Frequently asked questions\n\n**Which AI news matters to a company this month?**\nThe kind that brings the technology closer. More computing centers in the region means AI services run closer to users. For a company, the practical effect is that tools like chat agents become more common and easier to adopt.\n\n## Sources\n\n- [Crusoe press release](https://www.crusoe.ai/resources/newsroom/crusoe-araico-hydroelectric-ai-infrastructure-partnership)\n- [UPI](https://www.upi.com/Top_News/World-News/2026/10/22/latam-paraguay-data-center-plan/7691792685697/)\n\n> **What this means for your company**\n> AI infrastructure is reaching the region, and with it more ready-to-use tools. You don't need a data center to benefit: just start with one process. If you'd like to see a WhatsApp agent that answers instantly and sends the booking link, [book a 30-minute call with Avenza](https://calendly.com/avenzawork)."
  },
  {
    "slug": "latin-america-startup-funding-q3-2026",
    "esSlug": "inversion-startups-america-latina-q3-2026",
    "section": "Noticias",
    "title": "Latin American startup funding rises 26%, with AI in the lead",
    "seoTitle": "Latin American startup funding rises 26%, with AI in the lead",
    "dek": "The region's startups raised $1.3 billion in the third quarter, according to Crunchbase, with AI and financial infrastructure as favorites.",
    "metaDescription": "The region's startups raised $1.3 billion in the third quarter, according to Crunchbase, with AI and financial infrastructure as favorites.",
    "ogTitle": "Latin American startup funding rises 26%, with AI in the lead",
    "ogDescription": "The region's startups raised $1.3 billion in the third quarter, according to Crunchbase, with AI and financial infrastructure as favorites.",
    "date": "2026-10-19",
    "dateline": "MEXICO CITY, Oct 19, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A bar chart rising over a map of Latin America",
    "coverAltOg": "Blue halftone dot pattern forming a square on a light paper background",
    "sources": [
      {
        "title": "LatAm Startup Funding Jumps 26% In Q3 As VCs Begin 'Rediscovering' The Region (Crunchbase News, Oct 19, 2026)",
        "url": "https://news.crunchbase.com/venture/q3-2026-latam-startup-funding-jumps-ai-fintech-mexico/"
      }
    ],
    "body": "**MEXICO CITY, Oct 19, 2026** — Latin American startups raised $1.3 billion in the third quarter of 2026, 26% more than a year earlier, according to Crunchbase data. Compared with the second quarter, the figure fell 9%.\n\nAbout 20.5% of that money, around $266 million, went to angel and seed stages.\n\n## Where the interest is\n\nCrunchbase says investors are concentrating on AI-native businesses and on financial infrastructure, such as stablecoins and cross-border payments.\n\n## Two rounds that define the quarter\n\nIn Mexico, Kapital, an AI-driven financial services company, raised a $125 million Series C at a $1.6 billion valuation.\n\nIn Brazil, Decade, an AI-native wealth advisory firm, raised $85 million: the largest seed round on record for a Latin American startup, according to Crunchbase. It was founded by Vitor Olivier, a former Nubank CTO, and Felipe Meneses.\n\n## Why it matters\n\nCapital is returning to the region and arriving earlier: more money at early stages means more new companies building with AI from day one.\n\n## Sources\n\n- [Crunchbase News](https://news.crunchbase.com/venture/q3-2026-latam-startup-funding-jumps-ai-fintech-mexico/)\n\n> **What this means for your company**\n> Companies being born today already serve customers with AI from the start, and their customers get used to instant answers. You don't have to transform everything: just start with the channel where people write to you most. For WhatsApp, Avenza offers an agent that answers instantly and sends the booking link. If you'd like to see how it works, [book a 30-minute call with Avenza](https://calendly.com/avenzawork)."
  },
  {
    "slug": "revi-raises-8-3-million-reais-whatsapp-ai-sales",
    "esSlug": "revi-recauda-8-millones-reales-whatsapp-ia",
    "section": "Noticias",
    "title": "Revi raises R$8.3 million to automate sales on WhatsApp with AI",
    "seoTitle": "Revi raises R$8.3 million to automate sales on WhatsApp with AI",
    "dek": "Brazilian startup Revi closed a R$8.3 million (US$1.5 million) seed round led by ABSeed Ventures for its WhatsApp marketing automation.",
    "metaDescription": "Brazilian startup Revi closed a R$8.3 million (US$1.5 million) seed round led by ABSeed Ventures for its WhatsApp marketing automation.",
    "ogTitle": "Revi raises R$8.3 million to automate sales on WhatsApp with AI",
    "ogDescription": "Brazilian startup Revi closed a R$8.3 million (US$1.5 million) seed round led by ABSeed Ventures for its WhatsApp marketing automation.",
    "date": "2026-11-05",
    "dateline": "SÃO PAULO, Nov 5, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A WhatsApp chat with automatic follow-ups",
    "coverAltOg": "Blue halftone dot pattern forming a chat bubble on a light paper background",
    "sources": [
      {
        "title": "Brazil VC Deals — Week 1 of November 2026 (VC Brazil, Nov 4, 2026)",
        "url": "https://vcbrazil.com/2026/11/brazil-vc-deals-week-1-of-november-2026/"
      }
    ],
    "body": "**SÃO PAULO, Nov 5, 2026** — Revi, a Brazilian artificial intelligence startup, raised a R$8.3 million (about US$1.5 million) seed round to grow its WhatsApp marketing automation. The round, reported on October 29, is led by ABSeed Ventures.\n\nBesides ABSeed, Crivo Ventures, GR8 Ventures, Stamina VC, Veredas Partners and VERVE CAPITAL take part. That's six funds, a broad group for a seed round in Brazil, according to VC Brazil.\n\n## What Revi does\n\nRevi works as a sales copilot inside WhatsApp: it follows up, segments audiences and picks up signals in conversations that a salesperson wouldn't see at scale. It focuses on sectors where selling depends on a personal touch: fashion, wellness and professional services.\n\nWith this round, Revi has raised about R$10.8 million in total. Before that it raised a pre-seed round in November 2024, led by Veredas Partners. Sources disagree on its founding year (2022 or 2023).\n\n## Gaio, the same week\n\nThe same week, Gaio, also from São Paulo, raised R$5.5 million (about US$1 million) in a seed round with G4 Educação as an investor. Gaio uses AI to follow up with customers between Instagram and the online store. G4 was a customer before it invested.\n\n## Why it matters\n\nInvestors are betting on AI that works inside the channels companies already use, like WhatsApp and Instagram, instead of asking them to adopt a new platform. In Brazil, where almost everyone uses WhatsApp and few businesses have a mature CRM, that bet has a local advantage.\n\n## Sources\n\n- [VC Brazil](https://vcbrazil.com/2026/11/brazil-vc-deals-week-1-of-november-2026/)"
  },
  {
    "slug": "itau-buys-neospace-ai-models",
    "esSlug": "itau-compra-neospace-modelos-ia",
    "section": "Noticias",
    "title": "Itaú buys NeoSpace for R$2.925 billion to have its own AI models",
    "seoTitle": "Itaú buys NeoSpace for R$2.925 billion to have its own AI models",
    "dek": "Itaú Unibanco agreed to buy the Brazilian AI startup that had spent almost two years building models on its data for credit, CRM and fraud.",
    "metaDescription": "Itaú Unibanco agreed to buy the Brazilian AI startup that had spent almost two years building models on its data for credit, CRM and fraud.",
    "ogTitle": "Itaú buys NeoSpace for R$2.925 billion to have its own AI models",
    "ogDescription": "Itaú Unibanco agreed to buy the Brazilian AI startup that had spent almost two years building models on its data for credit, CRM and fraud.",
    "date": "2026-11-10",
    "dateline": "SÃO PAULO, Nov 10, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A bank facade with a network of data nodes",
    "coverAltOg": "A bank facade with a network of data nodes",
    "sources": [
      {
        "title": "Material Fact: acquisition of NeoSpace (Itaú Unibanco via SEC, Form 6-K, Oct 26, 2026)",
        "url": "https://www.sec.gov/Archives/edgar/data/1132597/000113259726000245/materialfact_neospace.htm"
      },
      {
        "title": "Itaú agrees to buy NeoSpace for R$2.9bn, expanding AI investment (Valor International, Oct 26, 2026)",
        "url": "https://valorinternational.globo.com/business/news/2026/10/26/itau-agrees-to-buy-neospace-for-r29bn-expanding-ai-investment.ghtml"
      },
      {
        "title": "Itaú Buys AI Startup NeoSpace for US$588M (The Rio Times, Oct 26, 2026)",
        "url": "https://www.riotimesonline.com/itau-buys-ai-startup-neospace-us588-million/"
      }
    ],
    "body": "**SÃO PAULO, Nov 10, 2026** — Itaú Unibanco, the São Paulo-based bank, signed an agreement to buy 100% of NeoSpace, a Brazilian artificial intelligence startup. The price is R$2.925 billion, about US$588 million according to The Rio Times.\n\nThe bank reported it to the market on October 26 in a material fact notice. The purchase still needs approval from Cade, Brazil's competition authority, and from the Central Bank.\n\n## What NeoSpace does\n\nNeoSpace develops foundation models: AI models trained on large volumes of data. It had been working for Itaú for almost two years using the bank's own data, in credit, customer relationship management (CRM) and fraud prevention.\n\nAccording to Valor, the technology will also be used to improve ia.i, the bank's generative AI assistant, with credit offers and financial guidance tailored to each customer's profile.\n\n## How it's paid\n\nItaú will pay part at closing and the rest in installments over five years, subject to contract conditions. The bank did not disclose the amount of the first installment.\n\nNeoSpace will keep operating independently. Its team stays, and its founder, Bruno Pierobon, remains chief executive officer.\n\n## From customer to owner\n\nAccording to The Rio Times, Itaú already owned 15% of NeoSpace since early 2025, when it led an $18 million round. Now the supplier becomes a subsidiary.\n\n## Why it matters\n\nThe signal is clear: a large bank prefers to own the models it uses with its data, rather than just rent them. And the bet wasn't on a chatbot, but on AI applied to concrete decisions: who to lend to and which transaction to block.\n\n## Sources\n\n- [Itaú Unibanco, material fact (SEC)](https://www.sec.gov/Archives/edgar/data/1132597/000113259726000245/materialfact_neospace.htm)\n- [Valor International](https://valorinternational.globo.com/business/news/2026/10/26/itau-agrees-to-buy-neospace-for-r29bn-expanding-ai-investment.ghtml)\n- [The Rio Times](https://www.riotimesonline.com/itau-buys-ai-startup-neospace-us588-million/)\n\n> **What this means for your company**\n> The AI that creates the most value usually works with the data a company already has: its history of customers, sales and conversations. Before choosing a tool, it's worth checking what data you keep, whether it's organized and who owns it."
  },
  {
    "slug": "celes-raises-5-million-retail-replenishment-ai",
    "esSlug": "celes-levanta-5-millones-ia-abastecimiento-retail",
    "section": "Noticias",
    "title": "Celes raises $5 million so AI can decide how much to restock in each store",
    "seoTitle": "Celes raises $5 million so AI can decide how much to restock in each store",
    "dek": "The Colombian startup closed a Series A led by SP Ventures to grow in Mexico, Colombia and Chile and enter Brazil.",
    "metaDescription": "The Colombian startup closed a Series A led by SP Ventures to grow in Mexico, Colombia and Chile and enter Brazil.",
    "ogTitle": "Celes raises $5 million so AI can decide how much to restock in each store",
    "ogDescription": "The Colombian startup closed a Series A led by SP Ventures to grow in Mexico, Colombia and Chile and enter Brazil.",
    "date": "2026-11-17",
    "dateline": "BARRANQUILLA, Nov 17, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A store shelf with boxes connected by data lines",
    "coverAltOg": "A store shelf with boxes connected by data lines",
    "sources": [
      {
        "title": "Celes levanta US$5 millones para llevar su inteligencia artificial a más cadenas de retail (Entorno VC, Nov 6, 2026, in Spanish)",
        "url": "https://entorno.vc/celes-levanta-us5-millones-para-llevar-su-inteligencia-artificial-a-mas-cadenas-de-retail/"
      },
      {
        "title": "Celes raises $5M Series A led by SP Ventures (LatamList)",
        "url": "https://latamlist.com/celes-raises-5m-series-a-led-by-sp-ventures/"
      },
      {
        "title": "Celes levanta 5 millones de dólares para automatizar el abasto en México (Fast Company México, Nov 11, 2026, in Spanish)",
        "url": "https://fastcompany.mx/2026/11/11/celes-serie-a-ia-abastecimiento-mexico/"
      }
    ],
    "body": "**BARRANQUILLA, Nov 17, 2026** — Celes, a Colombian artificial intelligence startup for retail, raised a $5 million Series A. Brazilian fund SP Ventures leads the round, with Fulcrum Global Capital (United States), 30N Ventures (Mexico) and Taram Capital (Chile).\n\nEntorno VC reported the round on November 6. Fast Company México expanded on it on the 11th.\n\n## What Celes does\n\nCeles forecasts demand for each product in each store and turns that calculation into restocking orders. It combines predictive models with AI agents.\n\nAccording to Entorno VC and LatamList, its platform generates 55 million forecasts a day for more than 8,500 stores in eight countries. More than 90% of restocking decisions are executed autonomously.\n\nIt connects to the systems chains already use, such as SAP and Oracle, without asking them to replace them. Its customers include Olímpica, FEMSA Salud and Tiendas Neto.\n\n## Who's behind it\n\nThe company was born in Barranquilla in 2023. It was founded by Luis Ricardo Almanza (CEO), Luis Ballestas (COO) and David Florián (CTO).\n\nIn 2024, FEMSA Ventures led its $3 million seed round, according to Fast Company México.\n\n## Where the money is going\n\nCeles will use the capital to consolidate its operations in Colombia, Mexico and Chile and to formally enter Brazil.\n\n\"This investment reflects the funds' confidence in building a more efficient supply chain for the region,\" CEO Luis Ricardo Almanza said, according to Entorno VC (translated from Spanish).\n\n## Why it matters\n\nThe AI that gets investment in retail isn't just a chat with customers. It's also the AI that decides, every day, how much to order and which store to send it to. And it works on top of the systems that already exist, not in place of them.\n\n## Sources\n\n- [Entorno VC](https://entorno.vc/celes-levanta-us5-millones-para-llevar-su-inteligencia-artificial-a-mas-cadenas-de-retail/)\n- [LatamList](https://latamlist.com/celes-raises-5m-series-a-led-by-sp-ventures/)\n- [Fast Company México](https://fastcompany.mx/2026/11/11/celes-serie-a-ia-abastecimiento-mexico/)\n\n> **What this means for your company**\n> A forecast is only useful if recorded inventory is up to date. Before thinking about automating purchasing, it's worth checking whether your sales system and your inventory tell the same story, and how many times a month a product runs out."
  },
  {
    "slug": "palomma-raises-14-million-ai-agents-rentals",
    "esSlug": "palomma-levanta-14-millones-agentes-ia-arriendo",
    "section": "Noticias",
    "title": "Palomma raises $14 million to bring AI agents to rentals",
    "seoTitle": "Palomma raises $14 million to bring AI agents to rentals",
    "dek": "The Colombian startup raised $14 million, with a Series A led by Cometa, to grow in Colombia with AI agents, payments and rental guarantees.",
    "metaDescription": "The Colombian startup raised $14 million, with a Series A led by Cometa, to grow in Colombia with AI agents, payments and rental guarantees.",
    "ogTitle": "Palomma raises $14 million to bring AI agents to rentals",
    "ogDescription": "The Colombian startup raised $14 million, with a Series A led by Cometa, to grow in Colombia with AI agents, payments and rental guarantees.",
    "date": "2026-11-24",
    "dateline": "MEDELLÍN, Nov 24, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A house with a chat bubble, drawn with blue dots",
    "coverAltOg": "A house with a chat bubble, drawn with blue dots",
    "sources": [
      {
        "title": "Exclusive: Nubank Alum Raises $14M For Colombia's Palomma To Tackle Rent Payments, Landlord Financing (Crunchbase News, Nov 11, 2026)",
        "url": "https://news.crunchbase.com/fintech/nubank-alum-colombia-startup-palomma-ai-rental-services/"
      },
      {
        "title": "Palomma recibe inversión de US$14 millones para convertirse en el 'Nu de los arriendos' (Portafolio, Nov 11, 2026, in Spanish)",
        "url": "https://www.portafolio.co/negocios/empresas/palomma-recibe-inversion-de-us-14-millones-para-convertirse-en-el-nu-de-los-arriendos-506130"
      },
      {
        "title": "Palomma levanta US$14 millones para convertirse en el banco del sector inmobiliario (Forbes Colombia, Nov 11, 2026, in Spanish)",
        "url": "https://forbes.co/emprendedores/palomma-levanta-us14-millones-para-convertirse-en-el-banco-del-sector-inmobiliario/"
      },
      {
        "title": "Palomma raises $14M to expand rental payment platform (LatamList, Nov 13, 2026)",
        "url": "https://latamlist.com/palomma-raises-14m-to-expand-rental-payment-platform/"
      }
    ],
    "body": "**MEDELLÍN, Nov 24, 2026** — Palomma, a Colombian artificial intelligence and payments startup for housing rentals, raised $14 million. Mexican fund Cometa, Volpe Capital, Clocktower Technology Ventures, Tekton Ventures, Simma Capital and Yango Ventures take part in the round.\n\nAccording to Crunchbase News, that figure includes a $10 million Series A led by Cometa and $4 million that the company had not previously disclosed. Portafolio and LatamList report the same breakdown. Crunchbase News reported it on November 11. Forbes Colombia and Portafolio expanded on it the same day.\n\n## What Palomma does\n\nPalomma sells real estate agencies an AI agent that answers people looking for an apartment on WhatsApp. According to Portafolio, it replies in 14 seconds and schedules the property viewing.\n\n56% of those messages arrive outside business hours, and an agency could take up to 72 hours to reply. The company says that with its agents, out of every 100 contacts, 36 end in an appointment; before, it was 10.\n\nThat agent is the front door. After that, Palomma processes the rent payment and offers financial products: advances of up to 12 months of rent for landlords and guarantees if the tenant doesn't pay.\n\n## The numbers\n\nAccording to the company, it processes about $130 million in rent every month, for more than 200,000 tenants and more than 500 real estate agencies in Colombia. Its annualized recurring revenue grew 30 times in 18 months and reached about $3 million.\n\nAs of November 4 it had 18 employees, its CEO told Crunchbase News. A single customer service person works alongside AI agents to serve those 200,000 tenants.\n\n## Who's behind it\n\nIt was founded in 2023 by Cipriano Echavarría (CEO), who worked almost two years at Nubank Colombia, Felipe Monsalve (CTO) and Nicolás Gómez del Campo, engineers trained at MIT. They joined Y Combinator in January 2023 with a different payments idea and later focused on rentals.\n\n## Where the money is going\n\nPalomma will use the capital to grow in Colombia, develop more AI and financial products, and prepare its entry into Mexico, Brazil and the Spanish-speaking market in the United States.\n\n\"The goal of the $14 million is to win Colombia, to win rentals in Colombia,\" Echavarría said in an interview with Portafolio (translated from Spanish).\n\n## Why it matters\n\nThe AI that attracts investment in Latin America isn't always the final product. Here, an agent that answers WhatsApp on time is the way into a bigger business: the payments and credit that come after.\n\n## Sources\n\n- [Crunchbase News](https://news.crunchbase.com/fintech/nubank-alum-colombia-startup-palomma-ai-rental-services/)\n- [Portafolio](https://www.portafolio.co/negocios/empresas/palomma-recibe-inversion-de-us-14-millones-para-convertirse-en-el-nu-de-los-arriendos-506130)\n- [Forbes Colombia](https://forbes.co/emprendedores/palomma-levanta-us14-millones-para-convertirse-en-el-banco-del-sector-inmobiliario/)\n- [LatamList](https://latamlist.com/palomma-raises-14m-to-expand-rental-payment-platform/)\n\n> **What this means for your company**\n> If your customers write to you on WhatsApp, measure two things this week: how many messages arrive outside business hours and how long you take to answer them. That number says more about the appointments you're losing than any campaign."
  },
  {
    "slug": "avra-raises-6-million-ai-credit-fraud-model",
    "esSlug": "avra-levanta-6-millones-modelo-ia-credito-fraude",
    "section": "Noticias",
    "title": "Avra raises $6 million for its AI model for credit and fraud",
    "seoTitle": "Avra raises $6 million for its AI model for credit and fraud",
    "dek": "The Brazilian startup closed a seed round led by Argentine fund NXTP after adding six customers in 2026, including Inter, PicPay and Ambev.",
    "metaDescription": "The Brazilian startup closed a seed round led by Argentine fund NXTP after adding six customers in 2026, including Inter, PicPay and Ambev.",
    "ogTitle": "Avra raises $6 million for its AI model for credit and fraud",
    "ogDescription": "The Brazilian startup closed a seed round led by Argentine fund NXTP after adding six customers in 2026, including Inter, PicPay and Ambev.",
    "date": "2026-12-01",
    "dateline": "SÃO PAULO, Dec 1, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "A network of connected nodes, drawn with blue dots",
    "coverAltOg": "A network of connected nodes, drawn with blue dots",
    "sources": [
      {
        "title": "Avra faz rodada para escalar sua AI para PMEs (Brazil Journal, Nov 26, 2026, in Portuguese)",
        "url": "https://braziljournal.com/avra-faz-rodada-para-escalar-sua-ai-para-pmes"
      },
      {
        "title": "Com mais US$ 6M no caixa, Avra aposta em P&D para crescer dentro da base (Startups, Nov 26, 2026, in Portuguese)",
        "url": "https://startups.com.br/negocios/rodada-de-investimento/com-mais-us-6m-no-caixa-avra-aposta-em-pd-para-crescer-dentro-da-base/"
      },
      {
        "title": "Brazil Journal: startup de IA Avra capta US$ 6 milhões (Let's Money, Nov 26, 2026, in Portuguese)",
        "url": "https://www.letsmoney.com.br/ia/avra-capta-6-milhoes-ia-nxtp/"
      }
    ],
    "body": "**SÃO PAULO, Dec 1, 2026** — Avra, a Brazilian startup that trained its own foundation AI model for credit decisions, fraud prevention and customer acquisition, raised $6 million, about R$35 million.\n\nNXTP, an Argentine venture capital fund, led the seed round. According to Brazil Journal, which published the news on November 26, ClockTower Ventures, Credit Saison, Vivo Ventures, Endeavor and Citrino also took part. Maya Capital and Norte Ventures, which invested in the first round in 2024, came back in, and Norte increased its stake.\n\n## What Avra does\n\nCompanies that hire Avra use it to decide which small and medium-sized businesses and individuals to close deals with: estimating the risk that they won't pay and how much value each customer will bring over the course of the relationship.\n\nThe model was trained on text, image, audio and PDF data from different sources, to understand how Brazilians behave and how the country's 60 million companies operate, according to Brazil Journal. On that base, Avra tailors the analysis to each customer.\n\n\"A CPF or a CNPJ says little on its own. The most important insight is who it's connected to,\" said Bruno Alano, CTO and one of the founders, quoted by Startups (translated from Portuguese). That's why the company calls it a relational model: it looks at the connections between customers, transactions, suppliers and devices.\n\n## The numbers\n\nAvra spent its first two years with only two customers. In 2026 it added six: Inter, Getnet, PicPay, Vivo, Ambev and Stone.\n\n\"This year was our big turning point,\" CEO Viviane Meister, also a founder of the company, told Brazil Journal (translated from Portuguese). According to her, recurring revenue grew 8 times. The company did not disclose the figure.\n\nAccording to Startups, its main customers expanded their contracts up to four times. Avra charges like an infrastructure provider: annual contracts and pay per inference, that is, for each decision that passes through the model.\n\n## Where the money is going\n\nMost of it will go to research and product. The research team has 12 people, all with master's or doctoral degrees in AI, and works remotely from several countries. Avra expects to at least double it in 2027. This year, three of its papers were accepted at NeurIPS, one of the main machine learning conferences.\n\nThe rest goes to the commercial side. The goal is to multiply revenue by six in a year, with new customers and more use among current ones.\n\nMeister told Startups that the focus remains on Brazil, although some customers already use the technology in other Latin American operations.\n\n## Why it matters\n\nIt's the second Brazilian foundation model startup to appear in a few weeks: Itaú announced the purchase of NeoSpace, which was building its own models on its data. Avra's bet is different: sell one model to several large companies and grow as each of them uses it in more areas.\n\n## Sources\n\n- [Brazil Journal](https://braziljournal.com/avra-faz-rodada-para-escalar-sua-ai-para-pmes)\n- [Startups](https://startups.com.br/negocios/rodada-de-investimento/com-mais-us-6m-no-caixa-avra-aposta-em-pd-para-crescer-dentro-da-base/)\n- [Let's Money](https://www.letsmoney.com.br/ia/avra-capta-6-milhoes-ia-nxtp/)\n\n> **What this means for your company**\n> Avra starts from a simple idea: you understand a customer better by who they're connected to than by their isolated record. If you decide who to extend credit to or which customers to pursue, review what relationship data you already have, such as payments, suppliers or referrals, and whether you're using it."
  },
  {
    "slug": "google-gemini-agent-businesses-worldwide-minis",
    "esSlug": "google-agente-gemini-companias-minis",
    "section": "Noticias",
    "title": "Google opens its Gemini agent to companies worldwide and adds minis",
    "seoTitle": "Google opens its Gemini agent to companies worldwide and adds minis",
    "dek": "The agent does multi-step tasks in Gmail, Chat and Docs, and administrators can turn on Anthropic models and, starting next week, OpenAI's.",
    "metaDescription": "The agent does multi-step tasks in Gmail, Chat and Docs, and administrators can turn on Anthropic models and, starting next week, OpenAI's.",
    "ogTitle": "Google opens its Gemini agent to companies worldwide and adds minis",
    "ogDescription": "The agent does multi-step tasks in Gmail, Chat and Docs, and administrators can turn on Anthropic models and, starting next week, OpenAI's.",
    "date": "2026-12-10",
    "dateline": "MOUNTAIN VIEW, Dec 10, 2026",
    "author": "Adrian Perez, founder",
    "coverAlt": "An agent connected to an email, a chat and a document, with two minis, drawn with blue dots",
    "coverAltOg": "An agent connected to an email, a chat and a document, with two minis, drawn with blue dots",
    "coverCaption": "An agent connected to an email, a chat and a document, with two minis, drawn with blue dots",
    "sources": [
      {
        "title": "Bringing the Gemini agent to businesses everywhere (Google, Sundar Pichai, Dec 9, 2026)",
        "url": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/"
      },
      {
        "title": "Scaling the Gemini agent for every business (Google Cloud, Thomas Kurian, Dec 9, 2026)",
        "url": "https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent"
      },
      {
        "title": "Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace (Google Workspace, Dec 9, 2026)",
        "url": "https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace"
      },
      {
        "title": "Google is rolling out its Gemini AI agent for work (The Verge, Dec 9, 2026)",
        "url": "https://www.theverge.com/tech/1052532/google-gemini-ai-agent-work-minis"
      },
      {
        "title": "Exclusive: Google's business AI agent can tap OpenAI, Anthropic models (Axios, Dec 9, 2026)",
        "url": "https://www.axios.com/2026/12/09/google-gemini-agent-openai-anthropic"
      }
    ],
    "body": "**MOUNTAIN VIEW, Dec 10, 2026** — Google began opening its Gemini agent for work worldwide on Wednesday, December 9, aimed at companies of any size. It's an assistant you give a goal, such as preparing a reply to a customer or putting together a summary, and it carries out the steps on its own inside Gmail, Chat, Docs and other tools.\n\nThe rollout is phased, according to The Verge, so not every account will see it on the same day. Google introduced the agent in October, for select customers only.\n\n## What the agent does\n\nIt runs in the cloud, not in a browser tab. According to Google, Axios and The Verge, you can assign it a task, close your computer and review the result later from another device.\n\nIn Gmail, the AI Inbox feature highlights urgent emails, and with one click you can ask Gemini to prepare a reply using data from Drive. Google says the agent stops and asks for approval before sending an email on the user's behalf. It also connects with Jira, Microsoft 365, Salesforce, ServiceNow and Slack.\n\n## The minis\n\nGoogle also introduced minis, agents for repeating tasks, such as customer onboarding, a weekly sales report or a pre-launch review. They're created with plain-language instructions, with no coding.\n\nThere are personal minis and team minis. According to Google, team minis have their own Workspace account and their own email, and only see the folders and conversations shared with them. Each one carries an agent badge, a human owner and a log of its actions.\n\nMinis are in preview, and the sources don't agree on the timeline: Google speaks of the next 10 days; The Verge and Axios, of the coming weeks for collaboration among multiple people.\n\n## Which models it uses\n\nThe agent is optimized for Gemini 4 Neon, Google's latest model, but administrators can also turn on Claude Opus 5.5 and Claude Sonnet 5.5, from Anthropic, starting December 9. OpenAI models will arrive in preview next week, according to Google, The Verge and Axios.\n\nThe model behind a given task \"may be a Google model. It may not be a Google model,\" Aparna Ramani, vice president and general manager for cloud AI at Google Cloud, told Axios. According to Axios, the agent can choose the model on its own depending on the task.\n\n## How you buy it\n\nAxios reports that Google offers pay-as-you-go pricing or subscriptions with an included amount of usage. Google Cloud mentions self-service plans, with a 30-day trial for up to 5 seats on the Team Standard plan. That trial appears only in Google's source.\n\n## Why it matters\n\nAccording to Google, until now AI at work was mostly an assistant inside each application. CEO Sundar Pichai wrote that what Google is seeing \"is a shift from wanting Gemini to know things to wanting Gemini to do things.\"\n\nFor Axios, Google is betting on being a central piece of how companies use AI even if the underlying model isn't its own. What remains to be seen, according to the same outlet, is how much autonomy companies will give these agents and whether they save work instead of creating more.\n\n## Sources\n\n- [Google: Bringing the Gemini agent to businesses everywhere](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)\n- [Google Cloud: Scaling the Gemini agent for every business](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)\n- [Google Workspace: Welcome to the agentic workspace](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)\n- [The Verge](https://www.theverge.com/tech/1052532/google-gemini-ai-agent-work-minis)\n- [Axios](https://www.axios.com/2026/12/09/google-gemini-agent-openai-anthropic)\n\n> **What this means for your company**\n> If your team uses Google Workspace or Microsoft 365, this kind of agent may soon show up in the tools you already have. Before turning it on, decide which repeated task you'd try first, who approves what the agent sends, and which folders and emails you give it access to."
  }
];
