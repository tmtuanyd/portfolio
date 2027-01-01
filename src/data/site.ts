export type ProjectLink = { label: string; href: string };

/** The parts of a project, in the order the page lists them. */
export const stackAreas = {
  frontend: "Frontend",
  threeD: "3D",
  backend: "Backend",
  data: "Data",
  ai: "AI",
  services: "Services",
  analytics: "Analytics",
  testing: "Testing",
} as const;

export type StackArea = keyof typeof stackAreas;
export type Stack = Partial<Record<StackArea, readonly [string, ...string[]]>>;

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
  stack: Stack;
  /** Screenshot of the live product, taken from its public site. */
  image?: { src: string; alt: string; domain: string };
  /** A few silent seconds of the product in use, the same shape as the picture. */
  video?: string;
  links: readonly ProjectLink[];
  /** Shown instead of links when the product has no public page left. */
  status?: string;
  /** Taken from the product's own interface; the project board fills with it. */
  color: { bg: string; ink: string };
};

export const site = {
  name: "Tuan Tran",
  url: "https://swellmade.dev",
  role: "Senior Full-Stack Engineer",
  tagline:
    "I build SaaS platforms, marketplaces, AI agents and 3D web apps, from the database to the interface, with TypeScript, React, Next.js, Node.js, NestJS, Python and PostgreSQL.",
  summary:
    "Senior full-stack engineer with 7+ years of building SaaS platforms, marketplaces, and AI-powered products for international clients. Owns features from the database to the interface, and uses Claude Code and Cursor daily, reviewing and testing every change.",
  email: "tmtuanyd@gmail.com",
  cvPdf: "/TuanTranCV.pdf",
  photo: "/tuan-tran-portrait.jpg",
  phone: "+84 346 731 336",
  phoneHref: "tel:+84346731336",
  location: "Hanoi, Vietnam",
  yearsOfWork: "7+ years of experience",
  latestRole: "Senior Full-Stack Engineer at Support Dept. (Australia)",
  education:
    "Hanoi University of Science and Technology — Engineer's Degree in Automatic Control (Very Good), 2013–2018",
  social: {
    github: "https://github.com/tmtuanyd",
    linkedin: "https://www.linkedin.com/in/tuan-tran-71ba90191",
    whatsapp: `https://wa.me/84346731336?text=${encodeURIComponent("Hi Tuan, I found your portfolio and ")}`,
  },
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
      projects: "Storypole, LostPenny, Soleira, Counterhand, Sunpitch, Clausebook, Tallyroom, Hookline and seven more",
      highlights: [
        "Built and deployed fifteen web apps, from a job book for builders and AI assistants to a webhook delivery service and 3D design tools.",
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
        "Klarland Meet, Datameer, Webshop 3.0, Realclixx, PadelInvite, Hansefit, deWiz, SpeedX, BMONC, CANVVS",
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
      projects: "Pipelyne by Swyft Energy, Swyft Energy website",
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
        "Lead Visibility Tool, AIntivirus, Phoenix, Hughes & Coleman, Expert Art Restorer",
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
      stack: {
        frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
        data: ["PostgreSQL", "Supabase"],
        ai: ["OpenAI"],
        services: ["Stripe", "Sentry", "PostHog"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/reelwork.mp4",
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        data: ["PostgreSQL", "Supabase"],
        ai: ["OpenAI"],
        services: ["Stripe", "AWS S3", "AWS MediaConvert", "Cloudflare"],
      },
      video: "/videos/insurevault.mp4",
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
      stack: {
        frontend: ["React", "TypeScript", "MUI", "TanStack Query", "Formik", "Monorepo"],
        services: ["Stripe"],
      },
      image: {
        src: "/projects/pipelyne-app.webp",
        alt: "The estimate page where Swyft Energy visitors choose solar panels or a boiler, with the homepage behind it.",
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
      stack: {
        frontend: ["React", "TypeScript", "Redux", "MUI", "dnd kit"],
        backend: ["GraphQL"],
        testing: ["Playwright"],
      },
      video: "/videos/datameer.mp4",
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
      stack: {
        frontend: ["React", "Redux", "Socket.IO"],
        threeD: ["Three.js"],
        services: ["Jitsi"],
      },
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
      stack: {
        frontend: ["Next.js", "TypeScript"],
        backend: ["Express", "Apollo GraphQL"],
        data: ["MongoDB", "Redis"],
      },
      image: {
        src: "/projects/realclixx.webp",
        alt: "Realclixx homepage as archived in June 2025.",
        domain: "realclixx.com (archived)",
      },
      links: [{ label: "Live site (password required)", href: "https://www.realclixx.com" }],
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
      stack: {
        frontend: ["React", "TypeScript", "Redux Toolkit", "MUI v5", "DataGrid Pro"],
        backend: ["Pimcore (PHP)"],
        services: ["AWS Amplify"],
      },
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
      stack: {
        frontend: ["Preact", "Redux", "Razzle (SSR)"],
        backend: ["GraphQL"],
        services: ["Auth0", "Stripe"],
      },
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
      stack: {
        frontend: ["React", "TypeScript", "MUI", "Highcharts"],
        services: ["Google Maps", "Firebase"],
      },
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
      stack: {
        frontend: ["React", "TypeScript", "Tailwind CSS", "TanStack Query"],
        backend: ["Fastify"],
        data: ["PostgreSQL", "Supabase"],
        services: ["DataForSEO"],
        testing: ["Vitest"],
      },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        services: ["Solana Web3.js", "Contentful", "Mux"],
      },
      image: {
        src: "/projects/aintivirus.webp",
        alt: "AIntivirus homepage as archived in January 2026.",
        domain: "aintivirus.ai (archived)",
      },
      links: [],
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
      stack: {
        frontend: ["Next.js 15", "React 19", "Framer Motion"],
        services: ["Contentful"],
      },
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
      stack: {
        frontend: ["React", "Redux", "MUI", "Leaflet"],
        backend: ["Server-sent events"],
      },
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
      slug: "swyft-energy",
      title: "Swyft Energy",
      color: { bg: "#2a0a52", ink: "#ffffff" },
      category: "Website for a solar and boiler installer",
      client: "Ireland · VMO Holdings · 2021–2022",
      summary:
        "Company website where homeowners in Ireland read about solar panels, boilers, and grants, and ask for an online estimate.",
      highlights: [
        "Built the website alongside Pipelyne, the product that turns its visitors into leads.",
        "Led visitors from the service pages into the estimate, where they answer questions and get matching products.",
      ],
      stack: {
        frontend: ["React", "TypeScript"],
      },
      video: "/videos/swyft-energy.mp4",
      image: {
        src: "/projects/swyft.webp",
        alt: "Swyft Energy homepage with a solar roof and a button to get an estimate.",
        domain: "swyftenergy.ie",
      },
      links: [{ label: "Live site", href: "https://www.swyftenergy.ie" }],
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
      stack: {
        frontend: ["Astro", "Lightning CSS"],
        backend: ["WordPress REST API"],
        data: ["MySQL"],
      },
      image: {
        src: "/projects/hughes-coleman.webp",
        alt: "Homepage of the Astro version of the Hughes & Coleman website.",
        domain: "hughes-astro.vercel.app",
      },
      links: [{ label: "Firm's website", href: "https://www.hughesandcoleman.com" }],
      status: "The firm's website still runs on WordPress; the screenshot shows the Astro version",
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
      stack: {
        frontend: ["React", "TypeScript", "Chakra UI", "FusionCharts"],
      },
      image: {
        src: "/projects/speedx-app.webp",
        alt: "SpeedX running a test, with progress and a live latency chart, and the start screen behind it.",
        domain: "medux.com",
      },
      links: [{ label: "About MedUX", href: "https://www.medux.com" }],
      status: "I worked on the speed test, not the company website",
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
      stack: {
        frontend: ["React", "Redux", "MUI", "React Admin", "DevExtreme"],
        services: ["PayPal", "AWS S3"],
      },
      image: {
        src: "/projects/blicko-app.webp",
        alt: "Sign-in and sign-up pages of the Blicko web app.",
        domain: "app.blicko.fr",
      },
      links: [
        { label: "App sign-in", href: "https://app.blicko.fr/login" },
        { label: "About Blicko", href: "https://www.blicko.fr" },
      ],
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
      stack: {
        frontend: ["React", "TypeScript", "MUI"],
        backend: ["AppSync (GraphQL)"],
        services: ["AWS Amplify"],
      },
      image: {
        src: "/projects/bmonc-app.webp",
        alt: "Sign-in and sign-up pages of the BMONC app, in German.",
        domain: "iot.bmonc.eu",
      },
      links: [
        { label: "App sign-in", href: "https://iot.bmonc.eu" },
        { label: "About BMONC", href: "https://www.bmonc.eu" },
      ],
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
      stack: {
        analytics: ["GA4", "Google Tag Manager", "Google Ads", "Consent Mode v2", "Looker Studio"],
      },
      video: "/videos/expert-art-restorer.mp4",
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
      stack: {
        frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
        backend: ["GraphQL"],
      },
      video: "/videos/canvvs.mp4",
      image: {
        src: "/projects/canvvs.webp",
        alt: "CANVVS homepage: Discover the world's best creators.",
        domain: "canvvs.com",
      },
      links: [{ label: "Live site", href: "https://www.canvvs.com" }],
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
        "Each company gets a chat for its own website. It answers only from what the company wrote and names the entry it used. If it does not know, it says so and the visitor can leave their details.",
        "Claude can draft an estimate: it marks the drawing, the app does the measuring, and a person approves each line. So far this has only run against a test stand-in.",
        "PostgreSQL itself keeps each company's rows apart, and field staff never receive prices.",
      ],
      tryIt:
        "Drag a wall on the front page and watch the estimate change. No account needed. To run your own jobs, ask for access and I approve it. The free server sleeps when idle, so the first visit can take about a minute.",
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "MUI"],
        backend: ["NestJS", "Fastify"],
        data: ["PostgreSQL", "Drizzle"],
        ai: ["Claude API", "Cloudflare Workers AI"],
        services: ["Cloudflare R2"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/storypole.mp4",
      image: {
        src: "/projects/storypole-home.webp",
        alt: "Storypole's first page of the day: tasks for the week, who needs a call, and how much of each contract is paid. The company and its jobs are examples.",
        domain: "storypole.swellmade.dev",
      },
      links: [{ label: "Live app", href: "https://storypole.swellmade.dev" }],
    },
    {
      slug: "lostpenny",
      title: "LostPenny",
      color: { bg: "#63cc92", ink: "#14161a" },
      category: "Spreadsheet and invoice checks for accountants",
      client: "Personal project",
      summary:
        "For accountants, and for anyone whose totals do not match. Drop in the files and see which rows are off, by how much and why. Everything runs in the browser, so no file is uploaded.",
      highlights: [
        "Twelve tools: compare, merge and reconcile Excel files, turn bank statement PDFs into Excel, find invoices that were entered twice, spread prepaid costs, and more.",
        "Checks a month of e-invoices against the books: what is missing, booked with another amount or booked twice. It reads seven XML formats, from Peppol to Mexico's CFDI.",
        "Every result adds up to the last cent. What cannot be explained is shown as open, not guessed away.",
        "On 92 public PDF invoices, the samples its rules were tuned on, it read 87 totals and 87 dates correctly.",
        "In English, Vietnamese and Chinese. 227 automated tests, and browser checks of every tool in light and dark at six widths.",
      ],
      tryIt:
        "Free and without an account. Every tool has sample files, so you can see a result in one click. It does not read scanned documents.",
      stack: {
        frontend: ["Astro", "React", "TypeScript", "Web Workers", "PDF.js", "SheetJS"],
        services: ["Cloudflare Pages"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/lostpenny.mp4",
      image: {
        src: "/projects/lostpenny.webp",
        alt: "LostPenny: four differences between the books and the invoices, with a till receipt that adds them up and a table of two invoices that were booked wrongly.",
        domain: "lostpenny.swellmade.dev",
      },
      links: [
        { label: "Live site", href: "https://lostpenny.swellmade.dev" },
        { label: "Check invoices against the books", href: "https://lostpenny.swellmade.dev/xml-invoice-to-excel/" },
      ],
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        backend: ["Python", "FastAPI"],
        data: ["PostgreSQL", "Supabase", "Drizzle"],
        ai: ["Claude API", "MCP"],
        services: ["n8n"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/soleira.mp4",
      image: {
        src: "/projects/soleira.webp",
        alt: "Soleira: a finished call with the assistant's steps, next to what the caller wants.",
        domain: "soleira.swellmade.dev",
      },
      links: [{ label: "Live demo", href: "https://soleira.swellmade.dev" }],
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        data: ["PostgreSQL", "Supabase", "Drizzle"],
        ai: ["Claude API"],
        services: ["WhatsApp Cloud API", "n8n"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/counterhand.mp4",
      image: {
        src: "/projects/counterhand.webp",
        alt: "Counterhand inbox: an open WhatsApp chat with the assistant's steps, next to the customer's phone.",
        domain: "counterhand.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://counterhand.swellmade.dev" },
        { label: "Source code", href: "https://github.com/tmtuanyd/counterhand" },
      ],
    },
    {
      slug: "halfshaft",
      title: "Halfshaft",
      color: { bg: "#c4160c", ink: "#ffffff" },
      category: "Product search that asks what it needs to know",
      client: "Personal project",
      summary:
        "For shops where the wrong part gets sent back. Type what you need in your own words. It asks only the questions that change the answer, then shows the products that fit and which seller is cheapest.",
      highlights: [
        "Real products and prices from 57 sellers in the US, for car parts, printer ink and light bulbs. Each price has its link and the day it was seen.",
        "Tap a wheel or the hood of one of six cars to see the cheapest part for that place. Matching products also appear while you type.",
        "Build a whole service for one car: tick the jobs and get every part, the total and a link to send to somebody.",
        "The basket finds the cheapest way to split the order between sellers, with shipping counted. It takes no payment itself.",
        "In 960 messy searches written by Claude, the first try was right 916 times, unclear 43 times and wrong once. That test ran on a made-up shop with 22.8 million rows.",
        "New product data is tested by simulated shoppers before anyone sees it. If a check fails, the old data stays live.",
      ],
      tryIt:
        "No account needed. Tap a price on the car, or type \"rear brake pads 2018 camry\" and answer one question. It covers six car models so far, and the prices are from December 2026.",
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        backend: ["Python", "FastAPI", "NumPy"],
        data: ["PostgreSQL"],
        ai: ["Claude Code"],
        testing: ["Playwright", "pytest"],
      },
      video: "/videos/halfshaft.mp4",
      image: {
        src: "/projects/halfshaft-studio.webp",
        alt: "Halfshaft: a red Honda Civic in a dark studio with the prices of its parts pinned on it, next to a set of brake pads and five more cars.",
        domain: "halfshaft.swellmade.dev",
      },
      links: [{ label: "Live demo", href: "https://halfshaft.swellmade.dev" }],
    },
    {
      slug: "fieldhouse",
      title: "Fieldhouse",
      color: { bg: "#17325c", ink: "#ffffff" },
      category: "3D walk-throughs of sports clubs before they are built",
      client: "Personal project",
      summary:
        "For people who plan a sports club and want others to see it before it exists. Walk through six finished clubs in the browser, put your own name on the wall, or draw your land and see how many courts fit.",
      highlights: [
        "Six clubs designed for this site: padel, tennis, football, basketball, gym and multi-sport, each by day and in the evening.",
        "The light is worked out in Blender beforehand, so the browser shows soft shadows without having to compute them.",
        "Draw the shape of your land or type the length of each side. The courts find their place at once, as a plan and a 3D model.",
        "Your club's name, its court colour and your drawing are kept in the link, and a club can be placed inside another website.",
      ],
      tryIt:
        "No account needed. Choose a sport and walk inside, or open Draw your land. The clubs are my own designs, not real places, and the court count is a first estimate.",
      stack: {
        frontend: ["React", "TypeScript", "Tailwind CSS", "Vite", "Zod"],
        threeD: ["Three.js", "React Three Fiber", "Blender (Python)"],
      },
      video: "/videos/fieldhouse.mp4",
      image: {
        src: "/projects/fieldhouse.webp",
        alt: "Fieldhouse: the entrance of a padel club in 3D, with a timber roof, blue courts behind glass and buttons for six sports.",
        domain: "fieldhouse.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://fieldhouse.swellmade.dev" },
        { label: "Draw your land", href: "https://fieldhouse.swellmade.dev/land" },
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
      stack: {
        frontend: ["React", "TypeScript", "Tailwind CSS", "TanStack Query", "MapLibre", "Vite"],
        threeD: ["Three.js", "React Three Fiber"],
        backend: ["Hono"],
        data: ["PostgreSQL", "Drizzle"],
      },
      video: "/videos/sunpitch.mp4",
      image: {
        src: "/projects/sunpitch-quote.webp",
        alt: "Sunpitch: the quote a customer opens from a link, with their house and its panels in 3D, the yearly savings and a button to accept.",
        domain: "sunpitch.swellmade.dev",
      },
      links: [
        { label: "Sample quote", href: "https://sunpitch.swellmade.dev/sample-quote" },
        { label: "Live demo", href: "https://sunpitch.swellmade.dev" },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        backend: ["Python", "FastAPI"],
        data: ["PostgreSQL", "pgvector"],
        ai: ["Claude API", "MCP"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/clausebook.mp4",
      image: {
        src: "/projects/clausebook.webp",
        alt: "Clausebook answering a question about insurance, with the quoted lines highlighted in the contract.",
        domain: "clausebook.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://clausebook.swellmade.dev" },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        data: ["PostgreSQL", "Prisma"],
        ai: ["Claude API", "MCP"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/tallyroom.mp4",
      image: {
        src: "/projects/tallyroom.webp",
        alt: "Tallyroom review of an invoice whose bank account differs from the supplier record.",
        domain: "tallyroom.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://tallyroom.swellmade.dev" },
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
      stack: {
        frontend: ["React", "TypeScript", "TanStack Query"],
        backend: ["NestJS", "Fastify", "OpenTelemetry"],
        data: ["PostgreSQL", "Redis"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/hookline.mp4",
      image: {
        src: "/projects/hookline.webp",
        alt: "Hookline delivery timeline for six receivers, two of them failing and being retried.",
        domain: "hookline.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://hookline.swellmade.dev" },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        data: ["PostgreSQL", "Prisma"],
        ai: ["Claude API"],
        testing: ["Vitest"],
      },
      video: "/videos/throughline.mp4",
      image: {
        src: "/projects/throughline.webp",
        alt: "Throughline home page: Know why the next ad should work.",
        domain: "throughline.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://throughline.swellmade.dev" },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        backend: ["Better Auth"],
        data: ["PostgreSQL", "Drizzle"],
        services: ["Stripe"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/scopeline.mp4",
      image: {
        src: "/projects/scopeline.webp",
        alt: "Scopeline project overview: heading for 325 hours, 45 past the 280 agreed.",
        domain: "scopeline.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://scopeline.swellmade.dev" },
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
      stack: {
        frontend: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Vite"],
        threeD: ["React Three Fiber"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/planform.mp4",
      image: {
        src: "/projects/planform.webp",
        alt: "Planform with a furnished flat as a 2D plan on the left and in 3D on the right.",
        domain: "planform.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://planform.swellmade.dev" },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Workers"],
        threeD: ["Three.js", "WebGL"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/overhead.mp4",
      image: {
        src: "/projects/overhead.webp",
        alt: "Overhead showing the globe above Sydney with tonight's satellite passes.",
        domain: "overhead.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://overhead.swellmade.dev" },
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
      stack: {
        frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
        threeD: ["React Three Fiber"],
        data: ["PostgreSQL", "Drizzle"],
        services: ["Stripe"],
        testing: ["Playwright", "Vitest"],
      },
      video: "/videos/shelfwright.mp4",
      image: {
        src: "/projects/shelfwright.webp",
        alt: "Shelfwright showing an oak bookcase in 3D with its size controls and price.",
        domain: "shelfwright.swellmade.dev",
      },
      links: [
        { label: "Live demo", href: "https://shelfwright.swellmade.dev" },
        { label: "Source code", href: "https://github.com/tmtuanyd/shelfwright" },
      ],
    },
  ] satisfies Project[],
} as const;
