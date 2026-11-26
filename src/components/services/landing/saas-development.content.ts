import type { LandingContent } from "./types";

export const saasDevelopmentContent: LandingContent = {
  slug: "saas-development",
  metaTitle: "SaaS Development Company in Bangladesh | DotSkills",
  metaDescription:
    "SaaS development company in Bangladesh — multi-tenant builds, ready-made products & bKash subscription billing. See a live demo & get a quote.",
  title: "SaaS Development Company in Bangladesh —",
  h2: "Build or Buy Cloud Software",
  // byline: "Last updated 8 November 2026 · Written by the DotSkills SaaS engineering team.",
  sectionHeading: "SaaS Development Company in Bangladesh",
  intro: [
    "DotSkills is a SaaS development company in Bangladesh. We build custom SaaS products and run ready-made, multi-tenant SaaS for local businesses. (Multi-tenant means one system safely serves many customers at once.)",
    "There are two ways to work with us. Founders can have a new product built. SME owners can subscribe to a ready product, with a monthly price in BDT and bKash billing.",
  ],
  ctas: [
    { label: "Get a SaaS quote", href: "/contact" },
    { label: "Request a live demo", href: "/contact" },
  ],
  blocks: [
    {
      kind: "list",
      heading: "What is SaaS development?",
      intro:
        "SaaS (software-as-a-service) is cloud software you use in a browser and pay for monthly. There is no install and no big one-time cost. The provider hosts, updates, and secures it for you. SaaS development is the work of building that software. It covers the product, the subscription billing, and the multi-tenant setup that serves many customers from one codebase. At DotSkills, SaaS serves two groups:",
      items: [
        { title: "Founders", body: "who want a new SaaS product built." },
        { title: "SME owners", body: "who want a ready-made product to subscribe to." },
      ],
    },
    {
      kind: "cards",
      heading: "Ready-made SaaS for Bangladeshi businesses",
      intro:
        "You do not always need to build from scratch. We run ready, white-label SaaS products for common business needs. Each comes with a live demo and a monthly BDT price.",
      items: [
        {
          title: "School management SaaS",
          body: "Attendance, fees, results, and parent access.",
        },
        {
          title: "HR & payroll SaaS",
          body: "Staff records, leave, and salary.",
        },
        {
          title: "Inventory SaaS",
          body: "Stock, purchases, and sales in one place.",
        },
        {
          title: "Multivendor marketplace SaaS",
          body: "Run a multi-seller store with payouts.",
        },
      ],
      outro:
        "Ask us for a demo login and monthly pricing for any product. You can white-label any of them with your own brand.",
    },
    {
      kind: "list",
      heading: "Build your own SaaS — MVP & custom development",
      intro:
        "Have a new product idea? We build it with you. We start with an MVP — a minimum viable product, the smallest version that proves the idea works.",
      items: [
        {
          body: "We launch a SaaS MVP in about 8 weeks. We scope the core features, build in sprints, and ship. Then you grow the product from real user feedback.",
        },
        { body: "For bigger needs, we build full custom, multi-tenant SaaS." },
      ],
      links: [{ label: "See MVP & custom software development", href: "/services/software-development" }],
    },
    {
      kind: "list",
      heading: "Multi-tenant architecture (how we build SaaS)",
      intro:
        "Multi-tenant means one codebase serves many customers, with each customer's data kept separate. Single-tenant gives each customer their own copy. Multi-tenant is the default for SME SaaS — it is cheaper to run and update.",
      items: [
        { title: "Tenant isolation", body: "safe data separation between customers." },
        { title: "Role-based access", body: "the right permissions for every user." },
        { title: "Clean REST / GraphQL API", body: "for integrations and mobile apps." },
        { title: "Hosting", body: "on AWS or DigitalOcean." },
      ],
      outro: "Security comes standard: SSL, encryption, backups, and OWASP best practices.",
    },
    {
      kind: "list",
      heading: "Subscription billing — including bKash & SSLCommerz",
      intro:
        "SaaS runs on recurring payments. Most global tools only support Stripe. We also bill in Bangladesh, which few builders do.",
      items: [
        { title: "Global:", body: "Stripe and Paddle for card and international billing." },
        { title: "Bangladesh:", body: "bKash tokenised / recurring billing and SSLCommerz." },
        { title: "Plans:", body: "free trial, monthly or yearly, and per-seat pricing." },
        { title: "Admin:", body: "automatic invoices and VAT handling." },
      ],
      outro: "This means your users can subscribe and pay with bKash, the way Bangladeshis already pay.",
    },
    {
      kind: "list",
      heading: "White-label SaaS & converting software to SaaS",
      intro:
        "White-label SaaS is a product you rebrand and sell as your own. It is a fast way to launch a SaaS business without building from zero. Resellers like this model.",
      items: [
        {
          body: "We also convert old desktop or one-time software into cloud SaaS. You move from a single install to a product people subscribe to.",
        },
      ],
    },
    {
      kind: "list",
      heading: "AI-powered SaaS",
      intro:
        "We add AI features to SaaS products using the OpenAI and Claude APIs. This can mean an AI chatbot, smart search, or auto-summaries inside your dashboard.",
      items: [{ body: "AI chatbot" }, { body: "Smart search" }, { body: "Auto-summaries inside your dashboard" }],
    },
    {
      kind: "list",
      heading: "SaaS development pricing in Bangladesh",
      intro:
        "An MVP build costs less than a growth or full build. You also pay a monthly running cost for hosting and support.",
      items: [
        {
          body: "Our developer hourly rate for international clients is about USD 15–30. Ready-made products are billed monthly in BDT. Every quote is fixed and scoped to your product.",
        },
      ],
    },
    {
      kind: "list",
      heading: "Why choose DotSkills",
      intro: "The best proof a SaaS builder can show is its own running products. Here is ours:",
      items: [
        { title: "Live multi-tenant products", body: "with demo logins — try before you commit." },
        { title: "bKash billing experience", body: "real recurring payments, not just Stripe." },
        { title: "You own the source code", body: "full handover on final payment." },
        { title: "SLA & maintenance", body: "uptime, backups, and updates covered." },
      ],
    },
  ],
  faqHeading: "Frequently asked questions",
  faqs: [
    {
      q: "How much does it cost to build a SaaS in Bangladesh?",
      a: "A SaaS MVP costs less than a full build, and you also pay a monthly running cost for hosting and support. Price depends on features, tenants, and billing. DotSkills sends a fixed written quote after one call.",
    },
    {
      q: "How long does it take to build a SaaS MVP?",
      a: "A SaaS MVP takes about 8 weeks from scope to launch. The timeline depends on features and feedback speed. We build in short sprints, so you see working software early. Full products take longer, built in stages.",
    },
    {
      q: "Who owns the SaaS code built by an agency?",
      a: "You do. Once the project is paid in full, DotSkills hands over the full source code and hosting accounts. You own the product and are never locked in to us for future changes.",
    },
    {
      q: "How do I take recurring payments in Bangladesh (bKash)?",
      a: "We integrate bKash tokenised and recurring billing, plus SSLCommerz, into your SaaS. Users subscribe and pay monthly with bKash. For global users, we add Stripe or Paddle. We also set up invoices and VAT.",
    },
    {
      q: "Is SaaS good for small businesses?",
      a: "Yes. SaaS means a low monthly cost instead of a large one-time spend. You get updates, backups, and support included. Our ready-made products — school, HR, inventory, and more — are built for Bangladeshi SME budgets.",
    },
    {
      q: "What is multi-tenant architecture?",
      a: "Multi-tenant means one system serves many customers, with each customer's data kept separate and safe. It is cheaper to run and update than giving everyone their own copy. It is the standard way to build SME SaaS.",
    },
  ],
  closing: {
    heading: "Start your SaaS project",
    body: "Whether you build a new product or subscribe to a ready one, DotSkills has a path for you. We bill through bKash, run live multi-tenant products, and hand you full code ownership.",
    cta: { label: "Get a SaaS quote", href: "/contact" },
    note: "Want to try first? Ask us for a live demo login.",
  },
};
