export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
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
};

export const site = {
  name: "Tuan Tran",
  role: "Senior Full-Stack Engineer",
  tagline:
    "I build SaaS platforms, marketplaces, and Web3 products with React, Next.js, TypeScript, Node.js, and PostgreSQL.",
  summary:
    "Senior full-stack engineer with 7 years of building SaaS platforms, marketplaces, enterprise apps, and Web3 products for international clients. Strongest in React, Next.js, and TypeScript, and comfortable owning the backend in Node.js and PostgreSQL, including multi-tenant architecture, API design, authentication, and cloud integrations. Has shipped production AI features and uses Claude Code and Cursor daily, reviewing and testing every change.",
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
        "Redux Toolkit",
        "TanStack Query",
        "React Hook Form",
        "Zod",
        "Tailwind CSS",
        "MUI",
        "Three.js",
        "Highcharts",
        "Solana Web3.js",
        "Astro",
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
        "MongoDB",
        "Redis",
        "Supabase",
        "Row-Level Security",
        "REST",
        "OpenAPI",
        "GraphQL",
        "Socket.IO",
        "Stripe",
        "PHP",
      ],
    },
    {
      label: "Cloud & Integrations",
      items: [
        "AWS S3",
        "Lambda",
        "Amplify",
        "MediaConvert",
        "Cognito",
        "SES",
        "Cloudflare",
        "Firebase",
        "Resend",
        "Twilio",
        "Google Maps",
        "Payload CMS",
        "Contentful",
        "Vercel",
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
    {
      label: "AI",
      items: [
        "LLM APIs (OpenAI)",
        "GPT-4o vision",
        "Moderation",
        "Assistants",
        "Structured output",
        "Fallbacks for AI outages",
        "Claude Code",
        "Cursor",
      ],
    },
    {
      label: "Architecture",
      items: [
        "API design",
        "Multi-tenant SaaS",
        "RBAC",
        "Frontend architecture",
        "Design systems",
        "Performance (Core Web Vitals)",
        "WCAG AA",
        "SSR",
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
        "GitHub Actions (CI/CD)",
        "Sentry",
      ],
    },
  ],
  experience: [
    {
      company: "Support Dept.",
      title: "Senior Full-Stack Engineer",
      period: "Jul 2025 – Nov 2026",
      place: "Remote, Australia",
      projects: "ReelWork, InsureVault",
      highlights: [
        "Built new SaaS products from scratch, choosing the stack and designing the database schema.",
        "Set up CI/CD pipelines with contract tests, coverage floors, and bundle-size budgets, and wrote the team's code review guidelines.",
        "Built a Claude Code workflow where a hook blocks commits and PRs until the review checklist is filled in, and a second agent reviews each change without the author's context.",
        "Worked directly with founders to turn rough requirements into specs and release plans.",
      ],
    },
    {
      company: "ANSYS ICA GmbH",
      title: "Full-Stack Engineer",
      period: "Dec 2022 – Jun 2025",
      place: "Remote, Germany",
      projects: "Klarland Meet, Datameer, Webshop 3.0, Realclixx, Hansefit",
      highlights: [
        "Modernized the frontends of several client apps and set the coding standards the team followed.",
        "Worked in Agile sprints with product, design, and QA teams across time zones, for clients in Germany, the Netherlands, and the US.",
        "Built a shared component library that cut duplicated UI code by about 30%.",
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
        "Built web apps for international clients on tight release schedules.",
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
        "Built web apps in React and Next.js.",
        "Worked in a distributed team with code review and testing on every feature.",
      ],
    },
    {
      company: "Freelance",
      title: "Senior Full-Stack Engineer",
      period: "Apr 2025 – Present",
      place: "Remote",
      projects: "Lead Visibility Tool, AIntivirus",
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
      category: "Business management SaaS",
      client: "France · Ilico Software",
      summary:
        "French/English SaaS for employees, contracts, projects, leave, products, and partners; used by Silico in Lyon.",
      highlights: [
        "Built the management screens and data-entry forms for employees, contracts, projects, and leave.",
        "Added live updates over Socket.IO, French/English support, and Google Maps features.",
      ],
      stack: ["React", "Redux", "MUI", "Socket.IO"],
      image: {
        src: "/projects/ilico.webp",
        alt: "Ilico sign-in screen for the Silico workspace.",
        domain: "silico.ilico.cloud",
      },
      links: [{ label: "App sign-in", href: "https://silico.ilico.cloud" }],
    },
  ] satisfies Project[],
} as const;
