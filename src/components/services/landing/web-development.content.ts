import type { LandingContent } from "./types";

export const webDevelopmentContent: LandingContent = {
  slug: "web-development",
  metaTitle: "Web Development Company in Bangladesh | DotSkills",
  metaDescription:
    "DotSkills builds mobile-ready WordPress, e-commerce and custom websites for Bangladeshi businesses. Clear prices, full ownership. Get a free quote.",
  title: "Web Development Company in Bangladesh —",
  h2: "Websites That Bring You Customers",
  // byline: "Updated 8 November 2026 · Written by the DotSkills web development team.",
  sectionHeading: "Web Development Company in Bangladesh",
  intro: [
    "DotSkills is a web development company in Dhaka that builds fast, mobile-ready websites for businesses across Bangladesh. We design, build, launch, and maintain business sites, e-commerce stores, and custom-coded websites.",
    "Whether you need a first website or a redesign, we give you a clear price, a fixed timeline, and full ownership of everything. You keep the domain, the hosting, the code, and the admin login.",
  ],
  stats: "100+ projects completed · Clients in Bangladesh, the UAE and New Zealand",
  ctas: [
    { label: "Get a free quote in 24 hours", href: "/contact" },
    { label: "Chat on WhatsApp", href: "https://wa.me/8801568149801" },
    ],
  blocks: [
    {
      kind: "cards",
      heading: "Web Development Services We Offer",
      intro: "We build the right type of website for your goal and budget. Here are the main ones.",
      items: [
        {
          title: "Business & corporate websites",
          body: "A clean, fast website that explains what you do and brings in leads. Best for SMEs, firms, and institutions. Includes pages for services, about, and contact, plus a WhatsApp button.",
        },
        {
          title: "E-commerce websites",
          body: "An online store with a product catalogue, cart, and checkout. We add bKash, Nagad, and SSLCommerz so customers pay the way they already do.",
          link: { label: "See e-commerce development", href: "/services/ecommerce-development" },
        },
        {
          title: "WordPress websites",
          body: "Built on WordPress with Elementor, so you can edit text and images yourself. No code needed. This is the right fit for most business and e-commerce sites.",
        },
        {
          title: "Custom-coded websites",
          body: "For sites that need unique features, very high speed, or complex links to other systems. We build these with Laravel or Next.js.",
        },
        {
          title: "Landing pages",
          body: "A single, focused page built to turn ad clicks into calls or sign-ups. Fast to launch and easy to test. Great for a campaign or a new product.",
        },
        {
          title: "Website redesign",
          body: "A fresh look and faster load for a site that feels old or does not sell. We keep what works and fix what does not.",
        },
      ],
    },
    {
      kind: "table",
      heading: "Platforms We Build On — and When to Use Each",
      intro:
        "We pick the platform with you, based on your features, budget, and who will edit the site. Here is a quick guide.",
      columns: ["Platform", "Best for", "Owner can edit?", "Typical timeline"],
      rows: [
        ["WordPress + Elementor", "Business & corporate sites", "Yes, easily", "2–4 weeks"],
        ["WooCommerce", "E-commerce on WordPress", "Yes", "4–6 weeks"],
        ["Shopify", "Hosted online stores", "Yes", "3–5 weeks"],
        ["Laravel / Next.js", "Custom features & speed", "With training", "6–10 weeks"],
      ],
      links: [{ label: "Read our guide on WordPress vs a custom website", href: "/blog" }],
    },
    {
      kind: "list",
      heading: "Websites We've Built for Bangladeshi Businesses",
      intro:
        "We build for real companies in Dhaka and across Bangladesh. Here are a few.",
      items: [
        { title: "Zomidar Palace & Resort", body: "Hotel / resort, Kuakata · WordPress" },
        { title: "SAFE Resourcing & Security (SRS)", body: "Security company" },
        { title: "Space Creator Ltd.", body: "Architecture / building design" },
        { title: "Bismillah Trading", body: "Trading store · WooCommerce" },
        { title: "Faisons le Tour", body: "Tour operator" },
        { title: "ARS Trade & Engineering", body: "Engineering company" },
      ],
    },
    {
      kind: "list",
      ordered: true,
      heading: "How Our Web Development Process Works",
      intro: "You always know the next step and the launch date. We run every project in seven stages.",
      items: [
        { title: "Discovery call.", body: "We learn your goals, pages, and budget. 1–2 days" },
        { title: "Sitemap & wireframe.", body: "We map every page before any design. 2–3 days" },
        { title: "Design in Figma.", body: "You approve the look on screen first. 3–5 days" },
        { title: "Development.", body: "We build the site on a staging (test) link. 1–4 weeks" },
        {
          title: "Content, SEO setup & speed tuning.",
          body: "We add content and set up titles, schema, and speed. 2–4 days",
        },
        {
          title: "Testing.",
          body: "We test on phone and desktop, add SSL, and connect Google Search Console. 1–2 days",
        },
        { title: "Launch & training.", body: "We go live and train you to edit the site. 1 day" },
      ],
      outro: "Total time: a business site takes about 2–4 weeks; an e-commerce site about 4–6 weeks.",
    },
    {
      kind: "table",
      heading: "How Much Does Website Development Cost in Bangladesh?",
      intro:
        "A simple business website in Bangladesh costs less than an e-commerce store. Custom builds are quoted per project. The price depends on your pages, features, content, and integrations.",
      columns: ["Package", "Best for", "Pages", "Includes", "From (৳)"],
      rows: [
        ["Starter", "New small business", "3–5", "Responsive, contact form, basic SEO", "On request"],
        ["Business", "Growing SMEs", "6–10", "CMS, blog, SEO setup, WhatsApp", "On request"],
        ["E-commerce", "Online stores", "10+", "Products, bKash/Nagad, courier", "On request"],
        ["Custom", "Special features", "Varies", "Custom build, integrations", "Quoted"],
      ],
      links: [{ label: "See our website development cost guide", href: "/blog" }],
    },
    {
      kind: "list",
      heading: "What Every DotSkills Website Includes",
      intro: "Every site we build comes with these as standard, not as paid extras.",
      items: [
        { body: "Mobile-responsive design, tested on phones and desktops" },
        { body: "A mobile PageSpeed score target of 80+" },
        { body: "On-page SEO setup: titles, meta, schema, XML sitemap, Search Console" },
        { body: "SSL security (the padlock in the browser)" },
        { body: "Contact forms and a WhatsApp button" },
        { body: "Google Analytics for visitor tracking" },
        { body: "Admin training so you can edit the site" },
        { body: "30-day free support after launch" },
      ],
    },
    {
      kind: "list",
      heading: "Built for Bangladesh: Payments, Couriers and Bangla Content",
      intro:
        "We build for how business works here. That means local payments and delivery, out of the box.",
      items: [
        { title: "Payments:", body: "bKash, Nagad, SSLCommerz, and cash on delivery" },
        { title: "Couriers:", body: "Steadfast and Pathao, so orders flow straight to delivery" },
        { title: "Language:", body: "Bangla and English versions" },
        { title: "Domain & hosting:", body: ".com.bd domains and local hosting options" },
      ],
      outro: "None of the big competitor pages show this clearly. We make it standard.",
    },
    {
      kind: "list",
      heading: "Why Businesses Choose DotSkills",
      intro: "Picking a web partner is a trust choice. Here is what sets us apart, with proof.",
      items: [
        { title: "Transparent pricing", body: "clear BDT bands, a fixed written quote after one call." },
        { title: "You own everything", body: "domain, hosting, code, and logins, all in your name." },
        { title: "A named project manager", body: "one person who owns your project start to finish." },
        { title: "100+ projects delivered", body: "for clients across many industries in Bangladesh and abroad." },
        { title: "SEO built in", body: "by our in-house SEO team, not added later." },
      ],
      quote:
        '"They understood my requirements perfectly, communicated professionally, and delivered the work on time with great attention to detail." — Mohammad Fahim, Dhaka',
    },
    {
      kind: "list",
      heading: "After Launch: Maintenance and Support",
      intro:
        "Your site needs care to stay fast and safe. Our plans cover backups, plugin and security updates, uptime and speed checks, and content edits.",
      items: [
        { body: "Backups" },
        { body: "Plugin and security updates" },
        { body: "Uptime and speed checks" },
        { body: "Content edits" },
      ],
      outro: "Plans are billed monthly, with fast response times on every request.",
      links: [{ label: "See maintenance plans", href: "/contact" }],
    },
  ],
  faqHeading: "Frequently Asked Questions About Web Development in Bangladesh",
  faqs: [
    {
      q: "How much does a website cost in Bangladesh?",
      a: "A simple business website costs less than an e-commerce site, and custom builds are quoted per project. Price depends on page count, features, content, and integrations such as bKash. DotSkills sends a fixed written quote after one call.",
    },
    {
      q: "How long does it take to build a website?",
      a: "A business website takes about 2–4 weeks and an e-commerce site 4–6 weeks. The timeline depends on content readiness and feedback speed. DotSkills shares a week-by-week plan at kickoff, so you always know the launch date.",
    },
    {
      q: "Do I own my website after it is built?",
      a: "Yes. You own the domain, hosting account, design files, and source code, and you get full admin access at launch. DotSkills registers the domain in your name, not ours.",
    },
    {
      q: "Which is better for my business, WordPress or a custom website?",
      a: "WordPress suits most business and e-commerce sites because owners can edit it easily. A custom-coded site fits when you need unique features, very high speed, or complex integrations. We recommend the option that matches your goals and budget.",
    },
    {
      q: "Can you add bKash and Nagad payments to my website?",
      a: "Yes. DotSkills integrates bKash, Nagad, SSLCommerz, and cash on delivery into WooCommerce and custom stores. We also connect couriers such as Steadfast and Pathao so orders flow straight to delivery.",
    },
    {
      q: "Will my website be mobile-friendly and SEO-ready?",
      a: "Every site is built mobile-first and tested on phones and desktops. We set up page titles, meta descriptions, schema, an XML sitemap, and Google Search Console, and we target a mobile PageSpeed score of 80+.",
    },
    {
      q: "Do you provide hosting and domain?",
      a: "We can register your domain and set up fast, secure hosting with SSL, or work with the provider you already use. Either way, the accounts stay in your name.",
    },
    {
      q: "What happens after my website goes live?",
      a: "You get 30 days of free support, admin training, and a handover document. After that, you can choose a monthly maintenance plan covering backups, security updates, speed checks, and content edits.",
    },
  ],
  closing: {
    heading: "Start Your Website Project with DotSkills",
    body: "DotSkills builds fast, mobile-ready WordPress, e-commerce, and custom websites for businesses in Bangladesh. You get clear pricing, full ownership, and a team that supports you after launch.",
    cta: { label: "Get a free quote in 24 hours", href: "/contact" },
    note: "Call / WhatsApp: 01568149801 · Email: dotskillsbd@gmail.com · Dhaka, Bangladesh",
  },
};
