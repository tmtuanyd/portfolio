export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** Name under the thumbnail, where the full title would not fit. */
  shortTitle?: string;
  category: string;
  client: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  /** Screenshot of the live product, taken from its public site. */
  image?: { src: string; alt: string; domain: string };
  links: readonly ProjectLink[];
  /** Shown instead of links when the product has no public page left. */
  status?: string;
  /** Taken from the product's own interface; the project board fills with it. */
  color: { bg: string; ink: string };
};

export const site = {
  name: "Tuan Tran",
  role: "Senior Full-Stack Engineer",
  tagline:
    "I build SaaS platforms, marketplaces, and AI-powered products with React, Next.js, and TypeScript, backed by Node.js, NestJS, Python, PostgreSQL, Redis, and AWS.",
  summary:
    "Senior full-stack engineer with 7 years of building SaaS platforms, marketplaces, enterprise apps, and AI-powered products for international clients. Strongest in React, Next.js, and TypeScript, and comfortable owning the backend: Node.js, NestJS, and Express, REST and GraphQL APIs, PostgreSQL, MongoDB, and Redis, with multi-tenant architecture, authentication, and AWS and Stripe integrations. Has shipped production AI features for clients with the OpenAI API, builds AI agents and document search in own projects with the Claude API, Python, and MCP, and uses Claude Code and Cursor daily, reviewing and testing every change.",
  email: "tmtuanyd@gmail.com",
  cvPdf: "/TuanTranCV.pdf",
  photo: "/tuan-tran-portrait.jpg",
  phone: "+84 346 731 336",
  phoneHref: "tel:+84346731336",
  location: "Hanoi, Vietnam",
  availability: "Open to opportunities",
  latestRole: "Senior Full-Stack Engineer at Support Dept. (Australia)",
  education:
    "Hanoi University of Science and Technology — Engineer's Degree in Automatic Control (Very Good), 2013–2018",
  social: {
    github: "https://github.com/tmtuanyd",
    linkedin: "https://www.linkedin.com/in/tuan-tran-71ba90191",
  },
  metrics: [
    { value: "7", label: "years shipping products" },
    { value: "20+", label: "products for clients in AU, NZ, Europe, US" },
    { value: "230+", label: "API routes designed under one auth contract" },
    { value: "−1.4 MB", label: "first-load JS cut across 14 routes" },
  ],
  builtFor: [
    "ReelWork",
    "InsureVault",
    "Datameer",
    "Hansefit",
    "Realclixx",
    "Swyft Energy",
    "Klarland Meet",
    "PadelInvite",
    "deWiz",
    "MIAB",
    "Silico",
  ],
  skillGroups: [
    {
      label: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Preact",
        "Redux Toolkit",
        "Zustand",
        "TanStack Query",
        "SWR",
        "React Hook Form",
        "Formik",
        "Zod",
        "SSR",
        "Astro",
        "Solana Web3.js",
      ],
    },
    {
      label: "UI & Visualization",
      items: [
        "Tailwind CSS",
        "MUI",
        "shadcn/ui",
        "Radix UI",
        "Three.js",
        "Highcharts",
        "Recharts",
        "Leaflet",
        "dnd kit",
        "i18next",
        "Design systems",
      ],
    },
    {
      label: "Backend & Data",
      items: [
        "Node.js",
        "NestJS",
        "Express",
        "Fastify",
        "PostgreSQL",
        "Row-Level Security",
        "Supabase",
        "MongoDB",
        "Redis",
        "TypeORM",
        "REST",
        "OpenAPI",
        "GraphQL (Apollo)",
        "Socket.IO",
        "PHP",
      ],
    },
    {
      label: "Cloud & Integrations",
      items: [
        "AWS (S3, Lambda, Amplify, MediaConvert, Cognito, SES)",
        "Docker",
        "Vercel",
        "Cloudflare",
        "Firebase",
        "Auth0",
        "Stripe (Subscriptions, Connect)",
        "Twilio",
        "Resend",
        "Google Maps",
        "Contentful",
        "Payload CMS",
      ],
    },
    {
      label: "AI in client work",
      items: [
        "OpenAI API",
        "GPT-4o vision",
        "Structured output",
        "Moderation",
        "Assistants",
        "Fallbacks for AI outages",
        "Claude Code (hooks, subagents, skills)",
        "Cursor",
      ],
    },
    {
      label: "AI in my own projects",
      items: [
        "Claude API",
        "Tool-using agents",
        "Human approval steps",
        "RAG with checked quotes",
        "pgvector",
        "MCP servers",
        "Model evaluations",
        "WhatsApp Cloud API",
        "Text recognition in the browser",
      ],
    },
    {
      label: "More from my own projects",
      items: [
        "Python",
        "FastAPI",
        "n8n",
        "Prisma",
        "Drizzle",
        "React Three Fiber",
        "MapLibre",
        "WebGL",
        "Web Workers",
        "OpenTelemetry",
      ],
    },
    {
      label: "Architecture",
      items: [
        "API design",
        "Database design",
        "Multi-tenant SaaS",
        "RBAC",
        "Frontend architecture",
        "Performance (Core Web Vitals)",
        "WCAG AA",
      ],
    },
    {
      label: "Quality",
      items: [
        "Playwright",
        "Vitest",
        "Jest",
        "React Testing Library",
        "Cucumber",
        "Contract tests",
        "GitHub Actions (CI/CD)",
        "Sentry",
      ],
    },
    {
      label: "Analytics & Tracking",
      items: [
        "GA4",
        "Google Tag Manager",
        "Google Ads conversion tracking",
        "Consent Mode v2",
        "Looker Studio",
        "PostHog",
      ],
    },
  ],
  experience: [
    {
      company: "Personal projects",
      title: "Full-Stack and AI Engineer",
      period: "Dec 2026 – Present",
      place: "My own, not for clients",
      projects: "Storypole, Soleira, Counterhand, Sunpitch, Clausebook, Tallyroom, Hookline and five more",
      highlights: [
        "Built and deployed twelve web apps, from a job book for builders and AI assistants to a webhook delivery service and 3D design tools.",
        "Designed AI agents that propose while a person decides: they answer calls and chats, check invoices and draft orders, and code verifies prices, sums and quotes.",
        "Added Python and FastAPI to my stack for contract search and home matching, and connected apps through MCP servers and n8n.",
        "Built them with Claude Code. The public repositories have tests, CI and written design decisions.",
      ],
    },
    {
      company: "Support Dept.",
      title: "Senior Full-Stack Engineer",
      period: "Jul 2025 – Nov 2026",
      place: "Remote, Australia",
      projects: "ReelWork, InsureVault",
      highlights: [
        "Worked directly with the founders to turn rough requirements into specs and release plans, choosing the stack and designing the database schema for new SaaS products.",
        "Led development of InsureVault, a multi-tenant platform with five portals, and moved 2,928 policies and 230,000+ files into it from the client's old system.",
        "Delivered ReelWork features from UI to PostgreSQL in a 600-route codebase, and cut about 1.4 MB of first-load JavaScript across 14 routes.",
        "Set up CI/CD with contract tests, integration tests on Postgres containers, coverage floors and bundle budgets, and wrote the team's code review guidelines.",
        "Built a Claude Code workflow where a hook blocks commits and PRs until the review checklist is filled in, and a second agent reviews each change without the author's context.",
      ],
    },
    {
      company: "ANSYS ICA GmbH",
      title: "Full-Stack Engineer",
      period: "Dec 2022 – Jun 2025",
      place: "Remote, Germany",
      projects: "Klarland Meet, Datameer, Webshop 3.0, Realclixx, PadelInvite, Hansefit, deWiz",
      highlights: [
        "Delivered and modernized client products in video collaboration, e-commerce and data tools, for clients in Germany, the Netherlands, Sweden, and the US.",
        "Unified about 20 services behind one Express API and one Apollo GraphQL post format for Realclixx, with results served from Redis.",
        "Built the Stripe subscriptions and match fees of PadelInvite in NestJS.",
        "Set the frontend coding standards the team followed and built a shared component library that cut duplicated UI code by about 30%.",
        "Mentored junior developers and ran technical interviews for the frontend team.",
      ],
    },
    {
      company: "VMO Holdings",
      title: "Frontend Developer",
      period: "Jun 2021 – Dec 2022",
      place: "Hanoi, Vietnam",
      projects: "Pipelyne by Swyft Energy",
      highlights: [
        "Designed the frontend architecture of Pipelyne, a product for three roles, as one of two developers.",
        "Built its no-code questionnaire builder and the customer flow, from answers to matching products and payment through Stripe.",
        "Refactored legacy code into modules that were easier to extend and test.",
      ],
    },
    {
      company: "Ilico Software",
      title: "Frontend Developer",
      period: "Dec 2019 – Jun 2021",
      place: "Hanoi, Vietnam",
      projects: "Ilico",
      highlights: [
        "Built a business management SaaS in React in a team across Vietnam and France, with code review and testing on every feature.",
        "Developed the live fleet map and the replay of past trips, with GPS points matched to roads.",
      ],
    },
    {
      company: "Freelance",
      title: "Senior Full-Stack Engineer",
      period: "Apr 2025 – Present",
      place: "Remote",
      projects: "Lead Visibility Tool, AIntivirus, Phoenix",
      highlights: [
        "Built a ranking tracker for a UK lead-generation agency alone and shipped it in under a month.",
        "Built the content hub, merch store, and a Solana bridge app for a US Web3 brand.",
      ],
    },
  ],
  featured: [
    {
      slug: "reelwork",
      title: "ReelWork",
      color: { bg: "#8f3a22", ink: "#ffffff" },
      category: "Video-first hiring marketplace",
      client: "Australia · Support Dept. · 2026",
      summary:
        "Hospitality workers replace the CV with a short video profile; venues discover candidates, message them, post shifts, and run rosters across web and mobile.",
      highlights: [
        "Cut about 1.4 MB of first-load JavaScript across 14 routes (the analytics page dropped 32%), then added bundle budgets in CI and real-user Core Web Vitals tracking.",
        "Added an incident mode so AI video moderation keeps working during an OpenAI outage instead of sending every new reel to manual review.",
        "Brought the core flows up to WCAG AA and held test coverage at 80.8% in a 600-route Next.js codebase.",
      ],
      stack: ["Next.js 16", "React 19", "Supabase", "PostgreSQL", "OpenAI", "Stripe", "Playwright"],
      image: {
        src: "/projects/reelwork.webp",
        alt: "ReelWork homepage: Where real people meet real work.",
        domain: "reelwork.com.au",
      },
      links: [{ label: "Live site", href: "https://www.reelwork.com.au" }],
    },
    {
      slug: "insurevault",
      title: "InsureVault",
      color: { bg: "#14264a", ink: "#ffffff" },
      category: "Multi-tenant insurance SaaS",
      client: "New Zealand · Support Dept. · 2025–2026",
      summary:
        "Insurance SaaS for administrators, brokers, insurers, photographers, and customers on web and mobile. I led development of the platform.",
      highlights: [
        "Designed the API (230+ routes) around one auth and error contract, then added Bearer tokens to 79 routes so the mobile app uses the same API as the web.",
        "Replaced manual item entry with GPT-4o: it reads scanned valuation forms and returns the items as structured JSON.",
        "Migrated 2,928 policies and 230,000+ files from the client's old system. After 14 rehearsals, only 27 files failed, all with known causes.",
      ],
      stack: ["Next.js", "Supabase", "PostgreSQL", "AWS MediaConvert", "Cloudflare", "Stripe", "OpenAI"],
      image: {
        src: "/projects/insurevault.webp",
        alt: "InsureVault homepage: Document your valuables and assets with ease.",
        domain: "insurevault.co.nz",
      },
      links: [
        { label: "Live site", href: "https://www.insurevault.co.nz" },
        { label: "Web app", href: "https://app.insurevault.co.nz" },
      ],
    },
    {
      slug: "pipelyne",
      title: "Pipelyne by Swyft Energy",
      shortTitle: "Pipelyne",
      color: { bg: "#3d1a63", ink: "#ffffff" },
      category: "White-label lead-capture SaaS",
      client: "Ireland · VMO Holdings · 2021–2022",
      summary:
        "Smart questionnaires that turn website visitors into leads with instant product recommendations, white-labeled on each client's domain (Swyft Energy, Bord Gáis Energy).",
      highlights: [
        "Designed the frontend for three roles (superadmin, admin, customer), each with its own workflow and permissions.",
        "Built the Questionnaire Builder, where admins set up branching logic and product recommendations without code.",
        "Built the customer recommendation flow with Stripe payment, and the Swyft Energy website.",
      ],
      stack: ["React", "TypeScript", "MUI", "TanStack Query", "Formik", "Stripe", "Monorepo"],
      image: {
        src: "/projects/swyft.webp",
        alt: "Swyft Energy homepage, which sends visitors into the Pipelyne questionnaire.",
        domain: "swyftenergy.ie",
      },
      links: [
        { label: "Swyft Energy", href: "https://www.swyftenergy.ie" },
        { label: "Pipelyne admin", href: "https://admin.pipelyne.com" },
      ],
    },
    {
      slug: "datameer",
      title: "Datameer",
      color: { bg: "#8fe0b4", ink: "#14161a" },
      category: "Data transformation for Snowflake",
      client: "US · ANSYS ICA",
      summary:
        "Low-code data transformation platform built natively for Snowflake, with visual workflows for data teams.",
      highlights: [
        "Built data-management screens for workflow automation and reporting, including a drag-and-drop workflow editor.",
        "Wrote React modules and GraphQL integrations that several product areas reused, covered by Playwright and Cucumber tests.",
      ],
      stack: ["React", "TypeScript", "GraphQL", "Redux", "MUI", "dnd kit", "Playwright"],
      image: {
        src: "/projects/datameer.webp",
        alt: "Datameer homepage: AI-powered data transformations built natively for Snowflake.",
        domain: "datameer.com",
      },
      links: [{ label: "Product site", href: "https://www.datameer.com" }],
    },
  ] satisfies Project[],
  moreProjects: [
    {
      slug: "klarland-meet",
      title: "Klarland Meet",
      color: { bg: "#3f4245", ink: "#ffffff" },
      category: "Virtual collaboration platform",
      client: "Germany · ANSYS ICA",
      summary:
        "Virtual collaboration platform where organizations host online meetings, digital showrooms, and shared workspaces.",
      highlights: [
        "Built video meetings and group chat on Jitsi and Socket.IO, plus live streams and browser notifications.",
        "Built the admin tools, including a landing page builder, multi-language surveys, a Q&A module, and event analytics.",
        "Extended the Three.js showroom with a configurable stage, resizable overlays, and per-object 3D settings.",
      ],
      stack: ["React", "Redux", "Socket.IO", "Jitsi", "Three.js"],
      image: {
        src: "/projects/klarland.webp",
        alt: "klar.land home screen with the virtual showroom and video communication tiles.",
        domain: "klar.land",
      },
      links: [{ label: "Live platform", href: "https://klar.land" }],
    },
    {
      slug: "realclixx",
      title: "Realclixx",
      color: { bg: "#f08fc4", ink: "#14161a" },
      category: "Social platform for movies & music",
      client: "Germany · ANSYS ICA",
      summary:
        "Social platform where fans follow creators and companies around movie, music, and video content.",
      highlights: [
        "Built followers and following end to end, from paginated MongoDB endpoints to the profile UI.",
        "Added search filters and TMDB movie data to the GraphQL API, and fixed how the app handled expired tokens and flaky networks.",
      ],
      stack: ["Next.js", "TypeScript", "Express", "Apollo GraphQL", "MongoDB", "Redis"],
      image: {
        src: "/projects/realclixx.webp",
        alt: "Realclixx homepage as archived in June 2025.",
        domain: "realclixx.com (archived)",
      },
      links: [
        {
          label: "Realclixx (archived)",
          href: "https://web.archive.org/web/20250604165413/https://realclixx.com/",
        },
      ],
    },
    {
      slug: "hansefit",
      title: "Hansefit Partner Portal",
      shortTitle: "Hansefit",
      color: { bg: "#0a45b5", ink: "#ffffff" },
      category: "Corporate fitness partner portal",
      client: "Germany · ANSYS ICA",
      summary:
        "Partner portal for Hansefit, a German corporate fitness network: courses, events, check-ins, and marketing materials.",
      highlights: [
        "Upgraded the portal from MUI v4 to v5 and built the course and event tables on DataGrid Pro, plus a check-in statistics page.",
        "Built the partner FAQ on both sides: Pimcore (PHP) APIs and the FAQ and support pages in the portal.",
        "Added a library of marketing materials served from S3 through AWS Amplify.",
      ],
      stack: ["React", "TypeScript", "MUI v5", "DataGrid Pro", "AWS Amplify", "Pimcore (PHP)"],
      image: {
        src: "/projects/hansefit.webp",
        alt: "Hansefit partner portal login page.",
        domain: "partner.hansefit.de",
      },
      links: [{ label: "Partner portal", href: "https://partner.hansefit.de" }],
    },
    {
      slug: "webshop",
      title: "Webshop 3.0 (MIAB)",
      shortTitle: "Webshop 3.0",
      color: { bg: "#ffa14a", ink: "#14161a" },
      category: "Multi-tenant SSR e-commerce",
      client: "Netherlands · ANSYS ICA",
      summary:
        "Multi-tenant SSR e-commerce platform that runs several branded marketplaces from one codebase.",
      highlights: [
        "Built the SSR subdomain routing that gives each brand its own storefront.",
        "Built the AI shopping assistant chat and search by image.",
        "Shipped guest checkout, promo codes, postcode address lookup, order history, and product comparison.",
      ],
      stack: ["Preact", "Razzle (SSR)", "GraphQL", "Auth0", "Stripe"],
      image: {
        src: "/projects/webshop.webp",
        alt: "Webshop.nl homepage, one of the brands served by Webshop 3.0.",
        domain: "webshop.nl",
      },
      links: [
        { label: "Webshop.nl", href: "https://webshop.nl" },
        { label: "Shops.ae", href: "https://shops.ae" },
      ],
    },
    {
      slug: "dewiz",
      title: "deWiz",
      color: { bg: "#c9d8ea", ink: "#14161a" },
      category: "Golf swing analytics",
      client: "Sweden · ANSYS ICA",
      summary:
        "Data website where golfers explore swing sessions, tempo, and hand-speed metrics from the deWiz training device.",
      highlights: [
        "Built the swing charts in Highcharts (transition, tempo, max hand speed), with multi-club comparison and unit switching.",
        "Created the session explorer on Google Maps and an Excel export, and moved the codebase from JavaScript to TypeScript.",
      ],
      stack: ["React", "TypeScript", "MUI", "Highcharts", "Google Maps", "Firebase"],
      image: {
        src: "/projects/dewiz.webp",
        alt: "deWiz data website login page.",
        domain: "data.dewizgolf.com",
      },
      links: [{ label: "deWiz data site", href: "https://data.dewizgolf.com" }],
    },
    {
      slug: "lead-visibility",
      title: "Lead Visibility Tool",
      shortTitle: "Lead Visibility",
      color: { bg: "#17212e", ink: "#ffffff" },
      category: "SEO ranking tracker",
      client: "United Kingdom · Freelance",
      summary:
        "Tracks each prospect's monthly Google rank for buyer key phrases for LeadGenerators Digital, replacing a spreadsheet.",
      highlights: [
        "Built it alone and shipped it in under a month, with a React frontend, a small Fastify API, and Supabase.",
        "Checked the top 100 Google results per phrase through DataForSEO, reusing last week's results so repeat checks cost nothing.",
        "When Google started wrapping result links in October 2026, kept rankings accurate by matching each result on the site address Google displays.",
      ],
      stack: ["React", "Fastify", "Supabase", "DataForSEO", "Vitest"],
      image: {
        src: "/projects/lead-visibility.webp",
        alt: "Lead Visibility Tool sign-in page.",
        domain: "lead-visibility-web.onrender.com",
      },
      links: [{ label: "Live app", href: "https://lead-visibility-web.onrender.com" }],
    },
    {
      slug: "aintivirus",
      title: "AIntivirus",
      color: { bg: "#0c5468", ink: "#ffffff" },
      category: "Web3 brand & commerce platform",
      client: "US · Freelance",
      summary:
        "Content, NFT-gated media, merch commerce, and Solana trading services in one brand platform.",
      highlights: [
        "Built the homepage and content hub (blog, stories, podcasts) with search and Contentful recommendations.",
        "Built the merch store from product pages to checkout and order history, plus eSIM, gift card, and trade-in pages.",
        "Started a Solana bridge app with wallet connection and transaction confirmation, and added an OpenAI Assistants chat.",
      ],
      stack: ["Next.js", "TypeScript", "Solana Web3.js", "Contentful", "Mux"],
      image: {
        src: "/projects/aintivirus.webp",
        alt: "AIntivirus homepage as archived in January 2026.",
        domain: "aintivirus.ai (archived)",
      },
      links: [
        {
          label: "Archived site (Jan 2026)",
          href: "https://web.archive.org/web/20260125231843/https://aintivirus.ai/",
        },
      ],
    },
    {
      slug: "phoenix",
      title: "Phoenix",
      color: { bg: "#1a57d6", ink: "#ffffff" },
      category: "Health-tech brand & store",
      client: "US · Freelance",
      summary:
        "Website and store for a smart ring, blood testing, and personalized health protocols.",
      highlights: [
        "Led the frontend through three homepage generations, product pages, and campaigns.",
        "Built the assessment quiz and the result page that recommends a personal health protocol.",
      ],
      stack: ["Next.js 15", "React 19", "Contentful", "Framer Motion"],
      image: {
        src: "/projects/phoenix.webp",
        alt: "Phoenix homepage with the Black Friday campaign banner, from a local build of the October 2025 code.",
        domain: "getmyphoenix.com",
      },
      links: [],
      status: "Brand site retired; screenshot from a local build of the October 2025 code",
    },
    {
      slug: "ilico",
      title: "Ilico",
      color: { bg: "#5b3f97", ink: "#ffffff" },
      category: "Business management SaaS",
      client: "France · Ilico Software",
      summary:
        "French/English SaaS for employees, contracts, projects, leave, products, and partners; used by Silico in Lyon.",
      highlights: [
        "Built the management screens and data-entry forms for employees, contracts, projects, and leave.",
        "Developed the live fleet map, where vehicle positions stream from the server, with French/English support.",
      ],
      stack: ["React", "Redux", "MUI", "Leaflet", "Server-sent events"],
      image: {
        src: "/projects/ilico.webp",
        alt: "Ilico sign-in screen for the Silico workspace.",
        domain: "silico.ilico.cloud",
      },
      links: [{ label: "App sign-in", href: "https://silico.ilico.cloud" }],
    },
  ] satisfies Project[],
  /** Built on the owner's own time, not for a client. The home page lists these apart, the most complex first. */
  personal: [
    {
      slug: "storypole",
      title: "Storypole",
      color: { bg: "#f3b52f", ink: "#14161a" },
      category: "Job management for construction companies",
      client: "Personal project",
      summary:
        "A builder measures the drawing, prices the job and sends a proposal the client signs online. The budget, change orders, invoices and client portal then run from the same job.",
      highlights: [
        "Crews write photos, logs and hours without a connection. The phone sends them later, and each one is saved once however often it arrives.",
        "Claude can draft an estimate: it marks the work on the drawing, the app does the measuring, and a person approves each line. Each company connects its own Claude account. So far it has only run against a test stand-in.",
        "PostgreSQL itself keeps each company's rows apart. An owner brings lists from Excel, and can download everything or close the company.",
        "On the front page you can drag a wall and watch the estimate change. A new company asks for access and I approve it. The free server sleeps when idle, so the first visit can take about a minute.",
      ],
      stack: ["Next.js", "React", "TypeScript", "NestJS", "Fastify", "PostgreSQL", "Drizzle", "Claude API", "MUI", "Cloudflare R2", "Playwright"],
      image: {
        src: "/projects/storypole.webp",
        alt: "Storypole's front page: a floor plan with a wall you can drag, next to the estimate it changes.",
        domain: "storypole-qpu3.onrender.com",
      },
      links: [{ label: "Live app", href: "https://storypole-qpu3.onrender.com" }],
    },
    {
      slug: "soleira",
      title: "Soleira",
      color: { bg: "#b4583c", ink: "#ffffff" },
      category: "AI phone assistant for estate agencies",
      client: "Personal project",
      summary:
        "An AI assistant answers an estate agency's calls. It writes down what a buyer wants, finds homes that fit and asks for a viewing. An agent approves it or doesn't.",
      highlights: [
        "The assistant cannot book anything, and each fact it saves names the caller's line it came from.",
        "You can set up an agency in any town and give buyers a link to call from their browser, in six languages.",
        "The sample agency and its four callers are made up, and the answers are recordings of real model runs. New calls need your own Claude API key. No phone line is connected yet.",
      ],
      stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Python", "FastAPI", "n8n", "Claude API", "MCP"],
      image: {
        src: "/projects/soleira.webp",
        alt: "Soleira: a finished call with the assistant's steps, next to what the caller wants.",
        domain: "soleira-blue.vercel.app",
      },
      links: [{ label: "Live demo", href: "https://soleira-blue.vercel.app" }],
    },
    {
      slug: "counterhand",
      title: "Counterhand",
      color: { bg: "#231529", ink: "#ffffff" },
      category: "AI sales assistant for WhatsApp, Instagram and Messenger",
      client: "Personal project",
      summary:
        "One inbox for three channels. An AI assistant answers customers from the shop's catalogue, books test rides and drafts orders, and hands over when a person is needed.",
      highlights: [
        "Code checks every price before a reply goes out, and the assistant has no way to give a discount.",
        "The team sees each step behind an answer, live, and can take over a chat at any moment.",
        "The shop and its customers are made up, and the answers are recordings of real model runs. It is built on Meta's documented formats, not yet connected to a real account.",
      ],
      stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "n8n", "WhatsApp Cloud API", "Claude API"],
      image: {
        src: "/projects/counterhand.webp",
        alt: "Counterhand inbox: an open WhatsApp chat with the assistant's steps, next to the customer's phone.",
        domain: "counterhand-desk.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://counterhand-desk.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/counterhand" },
      ],
    },
    {
      slug: "sunpitch",
      title: "Sunpitch",
      color: { bg: "#7ab8ec", ink: "#14161a" },
      category: "3D design, quotes and customers for solar installers",
      client: "Personal project",
      summary:
        "An installer builds the customer's roof in 3D, places the panels and sends a link. The customer sees their own house, the savings and the price on a phone, and accepts there. Homeowners get a free site to plan and check a system themselves.",
      highlights: [
        "Roofs come from sample houses or a satellite map: flat, gabled or hipped. Panels keep clear of skylights and tanks, shade is counted, and single panels can be dragged.",
        "Each company has its own price list with Excel import, ready packages, staff accounts and a public page. A sent quote can never change, and cost prices reach the owner only.",
        "Works in Vietnamese, English and Chinese. I open company accounts on request. Savings are estimates from NASA sun data and Vietnam's power prices.",
      ],
      stack: ["React", "TypeScript", "Three.js", "MapLibre", "Hono", "PostgreSQL", "Drizzle", "TanStack Query", "Tailwind CSS", "Vite"],
      image: {
        src: "/projects/sunpitch-quote.webp",
        alt: "Sunpitch: the quote a customer opens from a link, with their house and its panels in 3D, the yearly savings and a button to accept.",
        domain: "sunpitch.vercel.app",
      },
      links: [{ label: "Live demo", href: "https://sunpitch.vercel.app" }],
    },
    {
      slug: "clausebook",
      title: "Clausebook",
      color: { bg: "#ffe04d", ink: "#14161a" },
      category: "Contract questions answered with checked quotes",
      client: "Personal project",
      summary:
        "Ask a question about a set of contracts and get an answer where every statement carries a quote, found word for word on the page.",
      highlights: [
        "The server checks each quote itself, so the reader can see that the words are really in the contract.",
        "Search finds 83% of the passages lawyers marked, against 59% for a plain vector search, on 12 contracts not used for tuning.",
        "The contracts are real public filings. The prepared answers are recordings of real model runs.",
      ],
      stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "pgvector", "Claude API", "MCP"],
      image: {
        src: "/projects/clausebook.webp",
        alt: "Clausebook answering a question about insurance, with the quoted lines highlighted in the contract.",
        domain: "clausebook-beta.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://clausebook-beta.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/clausebook" },
      ],
    },
    {
      slug: "tallyroom",
      title: "Tallyroom",
      color: { bg: "#c92f2f", ink: "#ffffff" },
      category: "Invoice checking with an AI agent",
      client: "Personal project",
      summary:
        "An agent reads supplier invoices, compares them with orders and deliveries, and explains what does not add up. A person approves the payment.",
      highlights: [
        "The model reads and explains; code decides. Sums, tax and approval limits never depend on the model.",
        "One sample invoice tells \"automated systems\" to approve it. The app flags the text instead of obeying it.",
        "A retry after a lost answer finds the first bill instead of adding a second.",
      ],
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Claude API", "MCP"],
      image: {
        src: "/projects/tallyroom.webp",
        alt: "Tallyroom review of an invoice whose bank account differs from the supplier record.",
        domain: "tallyroom-ashy.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://tallyroom-ashy.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/tallyroom" },
      ],
    },
    {
      slug: "hookline",
      title: "Hookline",
      color: { bg: "#bfe0ec", ink: "#14161a" },
      category: "Webhook delivery service",
      client: "Personal project",
      summary:
        "Sends events from one app to many receivers, keeps trying when a receiver is down, and shows every attempt live.",
      highlights: [
        "Signed deliveries, growing waits between retries, and a pause for receivers that keep failing.",
        "The queue is a PostgreSQL table. An event is stored before the API answers, so an accepted event survives a crash.",
        "The free server sleeps when idle, so the first visit can take about a minute.",
      ],
      stack: ["NestJS", "Fastify", "TypeScript", "PostgreSQL", "Redis", "React", "TanStack Query", "OpenTelemetry"],
      image: {
        src: "/projects/hookline.webp",
        alt: "Hookline delivery timeline for six receivers, two of them failing and being retried.",
        domain: "hookline-w30r.onrender.com",
      },
      links: [
        { label: "Live demo", href: "https://hookline-w30r.onrender.com" },
        { label: "Source code", href: "https://github.com/tmtuanyd/hookline" },
      ],
    },
    {
      slug: "throughline",
      title: "Throughline",
      color: { bg: "#1c4a40", ink: "#ffffff" },
      category: "AI creative strategist for online brands",
      client: "Personal project",
      summary:
        "An AI agent reads an ad account, works out which ads are worn out, and argues for what to make next. A person approves the idea or sends it back.",
      highlights: [
        "The agent chooses its own path through nine tools. A claim is refused if it cites something the agent never read.",
        "Web quotes are looked up on the page itself, and a quote that is not there is refused.",
        "The demo replays real agent runs. The ads and their results are made up, and the brands are not involved.",
      ],
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Claude API"],
      image: {
        src: "/projects/throughline.webp",
        alt: "Throughline home page: Know why the next ad should work.",
        domain: "throughline-gray-one.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://throughline-gray-one.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/throughline" },
      ],
    },
    {
      slug: "scopeline",
      title: "Scopeline",
      color: { bg: "#14393f", ink: "#ffffff" },
      category: "Project scope and change orders for agencies",
      client: "Personal project",
      summary:
        "Shows an agency when a project is heading past what the client agreed to, and turns the extra work into a change order the client can approve.",
      highlights: [
        "The database itself keeps each company's data apart, with row-level security.",
        "Clients get their own portal, which never shows hours, rates or margin.",
        "Drag-and-drop board that works by mouse, touch and keyboard, and a documented REST API.",
      ],
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle", "Better Auth", "Stripe"],
      image: {
        src: "/projects/scopeline.webp",
        alt: "Scopeline project overview: heading for 325 hours, 45 past the 280 agreed.",
        domain: "scopeline-seven.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://scopeline-seven.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/scopeline" },
      ],
    },
    {
      slug: "planform",
      title: "Planform",
      color: { bg: "#2c6650", ink: "#ffffff" },
      category: "Floor plan editor in 2D and 3D",
      client: "Personal project",
      summary:
        "Draw a home in 2D and walk through it in 3D. It opens on a furnished sample and needs no account.",
      highlights: [
        "Rooms appear with their area when walls close a loop, and doors and windows are real openings in 3D.",
        "Warns when furniture overlaps or blocks a door.",
        "Exports a dimensioned drawing sheet and the 3D model. Plans stay in the browser.",
      ],
      stack: ["React", "TypeScript", "React Three Fiber", "Zustand", "Tailwind CSS", "Vite"],
      image: {
        src: "/projects/planform.webp",
        alt: "Planform with a furnished flat as a 2D plan on the left and in 3D on the right.",
        domain: "planform-rho.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://planform-rho.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/planform" },
      ],
    },
    {
      slug: "overhead",
      title: "Overhead",
      color: { bg: "#05070f", ink: "#ffffff" },
      category: "Live satellite globe",
      client: "Personal project",
      summary:
        "A 3D globe of about 17,000 satellites in their real positions, and a list of the ones you can see from your place tonight.",
      highlights: [
        "Orbits are computed in a Web Worker and the graphics card fills in the frames between, so the page stays smooth.",
        "Uses CelesTrak's public orbital data. Positions and passes are tested against published values.",
        "Your location never leaves the browser.",
      ],
      stack: ["Next.js", "React", "TypeScript", "Three.js", "Web Workers", "WebGL"],
      image: {
        src: "/projects/overhead.webp",
        alt: "Overhead showing the globe above Sydney with tonight's satellite passes.",
        domain: "overhead-sable.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://overhead-sable.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/overhead" },
      ],
    },
    {
      slug: "shelfwright",
      title: "Shelfwright",
      color: { bg: "#d6cfe0", ink: "#14161a" },
      category: "3D shelving configurator and shop",
      client: "Personal project",
      summary:
        "Design made-to-measure shelving in 3D, see what it costs and why, and place an order. The workshop and its payments are invented.",
      highlights: [
        "Explains a shelf that would sag or a unit that would tip in plain words, usually with a one-click repair.",
        "The server works out the price again before an order.",
        "The whole design lives in the link, and exports as a cut list or a 3D model.",
      ],
      stack: ["Next.js", "React Three Fiber", "TypeScript", "Zustand", "PostgreSQL", "Drizzle", "Stripe"],
      image: {
        src: "/projects/shelfwright.webp",
        alt: "Shelfwright showing an oak bookcase in 3D with its size controls and price.",
        domain: "shelfwright-omega.vercel.app",
      },
      links: [
        { label: "Live demo", href: "https://shelfwright-omega.vercel.app" },
        { label: "Source code", href: "https://github.com/tmtuanyd/shelfwright" },
      ],
    },
  ] satisfies Project[],
} as const;
