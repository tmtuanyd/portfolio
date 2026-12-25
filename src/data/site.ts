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
  /** How to start using it, and what a visitor should know first. */
  tryIt?: string;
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
      projects:
        "Klarland Meet, Datameer, Webshop 3.0, Realclixx, PadelInvite, Hansefit, deWiz, Elevant.AI, Lilémø, Loyyo, SpeedX, Ganiga, BMONC, CANVVS",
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
      projects: "Ilico, Blicko",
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
      projects:
        "Lead Visibility Tool, AIntivirus, Phoenix, Hughes & Coleman, StumbleUpon, Expert Art Restorer, Skeleton, Matrix, WHACKD",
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
  /** The rest of the client work. Only the project board shows these; the CV page keeps the two lists above. */
  otherClientWork: [
    {
      slug: "padelinvite",
      title: "PadelInvite",
      color: { bg: "#1f6b4a", ink: "#ffffff" },
      category: "Padel match organizer",
      client: "ANSYS ICA · 2022–2023",
      summary:
        "App where padel players create matches, invite friends and groups, and share the match fee.",
      highlights: [
        "Built the Stripe subscriptions in NestJS: monthly and yearly plans, 3D Secure, cancellation, and renewals through signed webhooks.",
        "Let match hosts collect fees from players with Stripe Connect and payment links by email.",
        "Added password reset, fixed the refresh token handling, and built the subscription, profile, and payment history pages.",
      ],
      stack: ["Next.js", "TypeScript", "NestJS", "TypeORM", "MySQL", "Stripe", "MUI"],
      links: [],
      status: "No longer online",
    },
    {
      slug: "hughes-coleman",
      title: "Hughes & Coleman",
      shortTitle: "Hughes",
      color: { bg: "#12306b", ink: "#ffffff" },
      category: "Law firm website",
      client: "US · Freelance · 2026",
      summary:
        "Astro version of a personal injury law firm's WordPress site, made to load faster while the firm keeps editing in WordPress.",
      highlights: [
        "Connected the Astro pages to WordPress content: home, services, locations, about, and contact pages, with dynamic routes.",
        "Rebuilt the forms, navigation, client reviews, and the page templates that were still missing.",
        "Worked through several rounds of Lighthouse improvements on the home page and the templates.",
      ],
      stack: ["Astro", "WordPress REST API", "MySQL", "Lightning CSS"],
      image: {
        src: "/projects/hughes-coleman.webp",
        alt: "Homepage of the Astro version of the Hughes & Coleman website.",
        domain: "hughes-astro.vercel.app",
      },
      links: [{ label: "Firm's website", href: "https://www.hughesandcoleman.com" }],
      status: "The firm's website still runs on WordPress; the screenshot shows the Astro version",
    },
    {
      slug: "stumbleupon",
      title: "StumbleUpon AI directory",
      shortTitle: "StumbleUpon",
      color: { bg: "#b5391c", ink: "#ffffff" },
      category: "Directory of AI tools",
      client: "Freelance · 2025–2026",
      summary:
        "Directory where visitors find, compare, and save AI tools, with news, guides, and a gallery of AI creations. It started as Brick AI and was then rebranded.",
      highlights: [
        "Built the Brick AI frontend alone, in two design versions: discovery, directory, tool profiles, news, guides, and AI creations.",
        "Connected the StumbleUpon version to its API, with sign-up, email verification, and Google login.",
        "Added user profiles with saved tools and recent likes.",
      ],
      stack: ["Next.js", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "Radix UI", "Tailwind CSS"],
      links: [],
      status: "Not online at the moment",
    },
    {
      slug: "elevant",
      title: "Elevant.AI",
      color: { bg: "#3b1c6e", ink: "#ffffff" },
      category: "AI workspace for business transformation",
      client: "ANSYS ICA",
      summary:
        "Workspace where consultants and leaders plan and run transformation projects together with an AI assistant.",
      highlights: [
        "Built the new conversation interface, with a transcript that opens beside the work or in full view.",
        "Made AI answers show formatted text and images correctly, and kept long transcripts scrolled to the latest message.",
        "Updated the project settings and fixed labels in the translated versions.",
      ],
      stack: ["React", "Redux Toolkit", "MUI", "Tailwind CSS", "Vite"],
      image: {
        src: "/projects/elevant.webp",
        alt: "Elevant.AI homepage: your transformation unit, augmented by AI.",
        domain: "elevant.ai",
      },
      links: [{ label: "Product site", href: "https://www.elevant.ai/en" }],
    },
    {
      slug: "lilemo",
      title: "Lilémø Audio Studio",
      shortTitle: "Lilémø",
      color: { bg: "#4649c8", ink: "#ffffff" },
      category: "AI voice tool for a learning toy",
      client: "France · ANSYS ICA · 2025",
      summary:
        "Internal tool that creates the audio files for Lilémø, a French game that teaches children to read.",
      highlights: [
        "Built the frontend, from the first screen to audio made from typed text, text files, or an existing audio file.",
        "Added custom voices: users create a voice, name it, and choose it from a library.",
        "Built the audio list, with a player, downloads, and deleting.",
      ],
      stack: ["React", "TypeScript", "Vite", "Mantine", "Redux Toolkit", "TanStack Table"],
      links: [],
      status: "Internal tool, not public",
    },
    {
      slug: "loyyo",
      title: "Loyyo for Pets Place",
      shortTitle: "Loyyo",
      color: { bg: "#c4261d", ink: "#ffffff" },
      category: "Loyalty screens for shop staff",
      client: "Netherlands · ANSYS ICA · 2024",
      summary:
        "Checkout screens for a Dutch pet shop chain, where staff look up a member and see their pets, visits, and health reminders.",
      highlights: [
        "Built the whole frontend alone: member search, member page, pet profiles, and the form to add a pet.",
        "Made it work on tills, tablets, and phones.",
      ],
      stack: ["Next.js", "TypeScript", "Mantine", "CSS Modules"],
      image: {
        src: "/projects/loyyo.webp",
        alt: "Pet profile in the Pets Place loyalty screens, with a health reminder for the dog Brutus.",
        domain: "loyyo-jade.vercel.app",
      },
      links: [{ label: "Loyyo", href: "https://loyyo.com" }],
      status: "Screenshot from the prototype, with sample data",
    },
    {
      slug: "speedx",
      title: "SpeedX by MedUX",
      shortTitle: "SpeedX",
      color: { bg: "#0f6f6a", ink: "#ffffff" },
      category: "Internet speed test",
      client: "Spain · ANSYS ICA · 2023",
      summary:
        "Speed test in the browser that measures download, upload, latency, and web access, and keeps a history of the results.",
      highlights: [
        "Set up the React project and built the first version of the test screen, with progress and a stop button.",
        "Built the charts that draw the speed in real time while the test runs.",
      ],
      stack: ["React", "TypeScript", "Chakra UI", "FusionCharts"],
      image: {
        src: "/projects/speedx.webp",
        alt: "SpeedX start screen in Spanish, with the button that starts the speed test.",
        domain: "medux.com",
      },
      links: [{ label: "MedUX", href: "https://www.medux.com" }],
    },
    {
      slug: "ganiga",
      title: "Ganiga Smart Bin",
      shortTitle: "Ganiga",
      color: { bg: "#c5d92e", ink: "#14161a" },
      category: "Touch screen for an AI waste bin",
      client: "Italy · ANSYS ICA · 2025",
      summary:
        "Screen on a smart bin that recognizes waste. It guides people in Italian or English while the bin opens, scans, and sorts.",
      highlights: [
        "Connected the screen to the bin over WebSocket and REST, so each step follows what the machine is doing.",
        "Built the idle, open hatch, and inserted screens, plus the error, maintenance, and password-protected admin pages.",
      ],
      stack: ["React 19", "TypeScript", "WebSocket", "i18next", "Sass"],
      image: {
        src: "/projects/ganiga.webp",
        alt: "Smart bin screen that asks the user to open the hatch.",
        domain: "schermate.vercel.app",
      },
      links: [{ label: "Ganiga", href: "https://ganiga.ai" }],
    },
    {
      slug: "blicko",
      title: "Blicko",
      color: { bg: "#2f2fe0", ink: "#ffffff" },
      category: "Remote repair diagnosis & booking",
      client: "France · Ilico Software · 2020–2021",
      summary:
        "French/English platform where customers show a problem on video, book a diagnosis call, and pay. Staff then assign a repairer.",
      highlights: [
        "Built the customer request flow: describe the problem, upload photos or a short video, pick a time, and pay online.",
        "Developed the booking calendar, which offers only free call slots and handles time zones.",
        "Created the dashboard where staff filter requests, change status, add notes, and assign repairers.",
      ],
      stack: ["React", "Redux", "MUI", "React Admin", "DevExtreme", "PayPal", "AWS S3"],
      image: {
        src: "/projects/blicko.webp",
        alt: "Blicko homepage: plumbers in Lyon, Villeurbanne and the surrounding area.",
        domain: "blicko.fr",
      },
      links: [{ label: "Live site", href: "https://www.blicko.fr" }],
    },
    {
      slug: "bmonc",
      title: "BMONC",
      color: { bg: "#2b6f92", ink: "#ffffff" },
      category: "Building monitoring platform",
      client: "Austria · ANSYS ICA · 2024",
      summary:
        "Platform that collects sensor data from buildings, with tools to manage the devices.",
      highlights: [
        "Built the first version of a new device management app: layout, filters, and a device table fed by GraphQL.",
        "Added a tile to the existing app that opens the customer's Amazon QuickSight dashboard.",
      ],
      stack: ["React", "TypeScript", "AWS Amplify", "AppSync (GraphQL)", "MUI"],
      image: {
        src: "/projects/bmonc.webp",
        alt: "BMONC homepage, which presents the open bmonc measurement data platform.",
        domain: "bmonc.eu",
      },
      links: [{ label: "Company site", href: "https://www.bmonc.eu" }],
    },
    {
      slug: "eneries",
      title: "EneRies Energy Display",
      shortTitle: "EneRies",
      color: { bg: "#1b2a36", ink: "#ffffff" },
      category: "Solar energy display",
      client: "Austria · 2024",
      summary:
        "Wall display that shows a building's solar output, weather, room temperature, and saved CO₂.",
      highlights: [
        "Built the display alone: two slides that change by themselves and fit both large screens and phones.",
        "Built the support, privacy, and account deletion pages for the EneRies app.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Swiper"],
      image: {
        src: "/projects/eneries.webp",
        alt: "EneRies display in German with solar output, weather and room temperature.",
        domain: "dashboard-energy.vercel.app",
      },
      links: [{ label: "Display demo", href: "https://dashboard-energy.vercel.app" }],
      status: "The demo shows sample figures",
    },
    {
      slug: "lotec",
      title: "LOTEC Vietnam",
      shortTitle: "LOTEC",
      color: { bg: "#16406f", ink: "#ffffff" },
      category: "Website for a substation contractor",
      client: "Vietnam · 2026",
      summary:
        "Vietnamese website for a company that builds monitoring and automation systems for electrical substations and sells the equipment.",
      highlights: [
        "Built the site alone: solutions, projects, news, and a product catalogue by category.",
        "Added the download of the company profile and a contact form, with layouts for phones and tablets.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      image: {
        src: "/projects/lotec.webp",
        alt: "LOTEC Vietnam homepage about SCADA and PLC automation for substations.",
        domain: "lotec-opal.vercel.app",
      },
      links: [{ label: "Live site", href: "https://lotec-opal.vercel.app" }],
    },
    {
      slug: "expert-art-restorer",
      title: "Expert Art Restorer",
      shortTitle: "Art Restorer",
      color: { bg: "#e6ded3", ink: "#14161a" },
      category: "Enquiry tracking for a painting restorer",
      client: "United Kingdom · Freelance · 2026",
      summary:
        "Tracking that shows a London painting restorer which ads, keywords, and pages bring in enquiries. I set up the tracking, not the website.",
      highlights: [
        "Set up GA4 and Google Ads to count clicks on phone, WhatsApp, and email through Google Tag Manager.",
        "Added a cookie banner with Consent Mode v2, so nothing is tracked before the visitor agrees.",
        "Built a report of enquiries by keyword and landing page.",
      ],
      stack: ["GA4", "Google Tag Manager", "Google Ads", "Consent Mode v2", "Looker Studio"],
      image: {
        src: "/projects/expert-art-restorer.webp",
        alt: "Expert Art Restorer homepage: North London painting conservator and restorer.",
        domain: "expertartrestorer.co.uk",
      },
      links: [{ label: "Live site", href: "https://expertartrestorer.co.uk" }],
    },
    {
      slug: "canvvs",
      title: "CANVVS",
      color: { bg: "#d3122a", ink: "#ffffff" },
      category: "Marketplace for custom sneakers",
      client: "ANSYS ICA · 2025",
      summary: "Marketplace where sneaker artists sell one-of-one custom sneakers.",
      highlights: [
        "A short contribution: a show password option on the forms and a layout fix on the account verification page.",
      ],
      stack: ["Next.js", "TypeScript", "GraphQL", "Tailwind CSS"],
      image: {
        src: "/projects/canvvs.webp",
        alt: "CANVVS homepage: Discover the world's best creators.",
        domain: "canvvs.com",
      },
      links: [{ label: "Live site", href: "https://www.canvvs.com" }],
    },
    {
      slug: "skeleton",
      title: "Skeleton NFT",
      shortTitle: "Skeleton",
      color: { bg: "#17130f", ink: "#f3e9d8" },
      category: "Landing page for an NFT collection",
      client: "Freelance · 2025",
      summary: "Animated landing page that tells the story behind an NFT collection.",
      highlights: [
        "Built the page alone, with an animated banner, the origin story, and an image slider.",
        "Made separate layouts for phones, tablets, and desktop.",
      ],
      stack: ["Next.js", "TypeScript", "Framer Motion", "Swiper", "Tailwind CSS"],
      links: [],
      status: "No longer online",
    },
    {
      slug: "matrix",
      title: "Matrix",
      color: { bg: "#0b2a17", ink: "#d8ffe4" },
      category: "Website for a privacy project",
      client: "Freelance · 2025",
      summary: "Launch website for a Solana privacy project, with a roadmap, a how-it-works section, and questions and answers.",
      highlights: ["Set up the Next.js project and built the first version of the home page and navigation."],
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      links: [],
      status: "No longer online",
    },
    {
      slug: "whackd",
      title: "WHACKD",
      color: { bg: "#241413", ink: "#ffffff" },
      category: "Landing page for a token",
      client: "Freelance · 2025",
      summary: "One-page website for a community token.",
      highlights: ["Built the animated page and its layouts for phones and small screens."],
      stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
      links: [],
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
        "For builders who keep each job in spreadsheets, paper and chats. They measure the drawing, price the job and send a proposal the client signs online. Budget, change orders, invoices and the client's own page then run from that same job.",
      highlights: [
        "The budget shows what was planned, ordered, spent and left for each part of the work. Clients can pay an invoice in parts, and a mistake can be changed or voided.",
        "The first page lists who needs a call today, such as a late invoice or an unanswered proposal, with the message already written.",
        "Crews write photos, logs and hours without a connection. The phone sends them later, and each one is saved once.",
        "Claude can draft an estimate: it marks the drawing, the app does the measuring, and a person approves each line. So far this has only run against a test stand-in.",
        "PostgreSQL itself keeps each company's rows apart, and field staff never receive prices.",
      ],
      tryIt:
        "Drag a wall on the front page and watch the estimate change. No account needed. To run your own jobs, ask for access and I approve it. The free server sleeps when idle, so the first visit can take about a minute.",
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
        "For estate agencies that cannot answer every call. An AI assistant picks up, writes down what the buyer wants, finds homes that fit and asks for a viewing. An agent approves it or doesn't.",
      highlights: [
        "Each suggested home comes with reasons for and against, and one that breaks a must-have is left out.",
        "The buyer gets a private page with their viewings and homes, and no time can be booked twice.",
        "Buyers call from their browser through a link, in six languages. No phone line is connected yet.",
        "Every fact it saves points to the caller's own words. In France, England and Wales, asking prices are compared with recorded sales.",
      ],
      tryIt:
        "Answer four recorded calls at a made-up agency, or set up your own in any town for a week. No account needed. New calls need your own Claude API key.",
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
        "For shops that sell through chat. WhatsApp, Instagram and Messenger arrive in one inbox, and an AI assistant answers from the shop's own catalogue until a person is needed.",
      highlights: [
        "Finds out what a customer wants, books visits and drafts orders, which a person confirms.",
        "Every price is checked before a reply goes out, and the assistant has no way to give a discount.",
        "Answers price questions under Instagram posts, then carries on in a private message.",
        "The team sees each step live, can take over any chat, and follows leads, answer times and sales.",
      ],
      tryIt:
        "You get your own copy of a made-up e-bike shop, without an account. Send a customer's messages and watch the inbox. The answers are recorded model runs, and no real Meta account has been connected yet.",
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
        "For solar installers who want customers to see the result before they decide. Build the roof in 3D, place the panels and send a link. The customer sees their own house, the savings and the price, and accepts on the phone.",
      highlights: [
        "Roofs from sample houses or a satellite map: flat, gabled or hipped. Panels keep clear of skylights and tanks, and shade is counted.",
        "Your own price list with Excel import, ready packages, staff accounts and a public page where customers ask for a quote.",
        "A sent quote never changes, and cost prices are for the owner only.",
        "Homeowners can plan a system and check an installer's quote. In Vietnamese, English and Chinese, with savings estimated from NASA sun data and Vietnam's power prices.",
      ],
      tryIt:
        "Open the sample quote and accept it, or plan your own roof, without an account. To use it in your company, write to me and I will open one for you.",
      stack: ["React", "TypeScript", "Three.js", "MapLibre", "Hono", "PostgreSQL", "Drizzle", "TanStack Query", "Tailwind CSS", "Vite"],
      image: {
        src: "/projects/sunpitch-quote.webp",
        alt: "Sunpitch: the quote a customer opens from a link, with their house and its panels in 3D, the yearly savings and a button to accept.",
        domain: "sunpitch.vercel.app",
      },
      links: [
        { label: "Sample quote", href: "https://sunpitch.vercel.app/sample-quote" },
        { label: "Live demo", href: "https://sunpitch.vercel.app" },
      ],
    },
    {
      slug: "clausebook",
      title: "Clausebook",
      color: { bg: "#ffe04d", ink: "#14161a" },
      category: "Contract questions answered with checked quotes",
      client: "Personal project",
      summary:
        "For anyone who has to find something in a long contract and be sure of it. Ask a question, and every statement in the answer carries a quote that opens highlighted on the page.",
      highlights: [
        "The server compares each quote with the contract. A statement without a real quote is held back.",
        "Review twenty contracts against eight topics, correct the findings and download them as a table.",
        "Add your own PDF. Only you can see it, and it is deleted after 24 hours.",
        "Search finds 83% of the passages lawyers marked, against 59% for a plain vector search, on 12 contracts not used for tuning.",
      ],
      tryIt:
        "No account needed. The contracts are real public filings and the prepared answers are recordings. New questions find the passages; written answers need the app run with a Claude API key.",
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
        "For finance teams that check supplier invoices by hand. An AI agent reads each invoice, compares it with the order and the delivery, explains what does not add up and prepares the entry. A person approves it.",
      highlights: [
        "Finds wrong prices, missing goods, duplicates, wrong currencies and changed bank accounts.",
        "Shows each finding on the invoice itself. Correct a value and every check runs again.",
        "Code decides sums, tax and approval limits, so text in an invoice cannot talk its way through.",
        "Keeps a log of who did what, and a retry finds the first bill instead of adding a second.",
      ],
      tryIt:
        "Open an inbox of thirteen sample invoices, without an account, and press R to watch the agent work. The companies are made up, the runs are recordings, and you cannot upload your own invoices yet.",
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
        "For developers whose app has to tell other systems that something happened. Send Hookline one event. It signs it, delivers it to every receiver and keeps trying when one is down.",
      highlights: [
        "Shows every attempt live, and lets you replay what failed: one, several or all.",
        "Waits longer between retries, and pauses receivers that keep failing.",
        "Stores an event before the API answers, so an accepted event survives a crash.",
        "Comes with a typed SDK, an API reference and signatures in the Standard Webhooks format.",
      ],
      tryIt:
        "Open a private workspace with six test receivers, set one to fail and watch it recover. No account needed. The free server sleeps when idle, so the first visit can take about a minute.",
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
        "For online brands deciding which ad to make next. An AI agent reads the ad account, tells worn-out ads from those failing for another reason, and argues for the next idea. A person approves it or sends it back.",
      highlights: [
        "Shows the figures behind each verdict, and says so when there is too little data.",
        "Researches customers and rivals on the web. A quote that is not on the page is refused.",
        "Leads every claim back to its proof, and refuses one that cites something the agent never read.",
        "Reads your reason when you send an idea back, before it writes the next one.",
      ],
      tryIt:
        "Read the finished ideas and replay the agent's real runs, without an account. The demo is read-only. Its ads and results are made up, and the brands are not involved.",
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
        "For agencies that end up doing more than the client agreed to pay for. Every task and hour belongs to a priced item, so you see early when one is heading over and can turn the extra work into a change order.",
      highlights: [
        "A forecast for each item compares the hours used with the work done, and explains its own sum.",
        "The client approves a change order online, and scope, price and budget change together.",
        "Clients get their own portal with prices and progress. It never shows hours, rates or margin.",
        "A drag-and-drop board for mouse, touch and keyboard, and a documented REST API.",
      ],
      tryIt:
        "Pick a role and get a private workspace with a project in trouble, or sign up and start an empty one. Billing is a demo and never charges anyone.",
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
        "For anyone planning a home or a new layout. Draw the rooms in 2D, see them in 3D at once, furnish them and walk through before you move a thing.",
      highlights: [
        "Rooms appear with their area when walls close a loop, and doors and windows let daylight in.",
        "33 pieces of furniture, with a warning when they overlap or block a door.",
        "Undo for every step, metric or imperial, and a link that carries the whole plan.",
        "Exports a drawing sheet with dimensions and the 3D model.",
      ],
      tryIt:
        "It opens on a furnished home you can change right away. No account, and plans stay in your browser. Drawing walls needs a computer; a phone is for viewing, walking and small edits.",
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
        "For anyone who has wondered what that moving light in the sky is. A live globe of about 17,000 satellites in their real positions, and a list of the ones you can see from your place tonight.",
      highlights: [
        "Tells you when to go outside, where to look and how high.",
        "Point at a satellite for its name, altitude, speed and path, or search and filter by group and orbit.",
        "Pause, speed up to 900 times or jump to a date, and share what you see as a link.",
        "Orbits come from CelesTrak's public data and are computed on your device. Your location never leaves the browser.",
      ],
      tryIt:
        "Open it and enter your place. No account needed. It does not know about clouds, so check the weather first.",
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
        "For anyone whose wall never fits a standard shelf. Design shelving to your own measurements in 3D, see what it costs and why, and go through an order.",
      highlights: [
        "Drag uprights and shelves or type exact sizes, and undo any change.",
        "Says in plain words when a shelf would sag or a unit would tip, usually with a one-click repair.",
        "Splits the price into boards, fronts, finish, fittings and workshop time.",
        "Keeps the whole design in a link, and exports a cut list and a 3D model.",
      ],
      tryIt:
        "Start from a finished design and change it, without an account. The workshop, its prices and its payments are invented: no money moves and nothing is delivered.",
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
