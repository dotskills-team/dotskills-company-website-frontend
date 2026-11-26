import type { LandingContent } from "./types";

export const softwareDevelopmentContent: LandingContent = {
  slug: "software-development",
  metaTitle: "Software Development Services in Bangladesh | DotSkills",
  metaDescription:
    "Custom software, web & mobile app development in Bangladesh. Transparent pricing, source-code ownership, NDA. Get a free project estimate from DotSkills.",
  title: "Software Development Services in Bangladesh —",
  // byline: "Last updated 5 November 2026 · Written and reviewed by the DotSkills engineering team.",
  sectionHeading: "Software Development Services in Bangladesh",
  h2: "Custom Software, Web & Mobile Apps",
  intro: [
    "DotSkills builds custom software, web applications, and mobile apps for businesses in Bangladesh — from idea to launch and beyond. Our software development services in Bangladesh help SME owners, startup founders, and institutions like schools, clinics, and retailers run on software built for how they actually work.",
    "We offer six core services: custom software, web application, mobile app, MVP, AI integration, and maintenance & support. You own the source code. We sign an NDA before we see your idea. Book a free scoping call and get a clear estimate.",
  ],
  ctas: [
    { label: "Get a free project scope & estimate", href: "/contact" },
    { label: "Book a free scoping call", href: "/contact" },
  ],
  blocks: [
    {
      kind: "list",
      heading: "What are software development services?",
      intro:
        "Software development services are the planning, building, and support of software made to solve a business problem. A team gathers your needs, designs the software, writes the code, tests it, and launches it. This whole path is called the SDLC — the software development life cycle. The main types of software development services are:",
      items: [
        { title: "Custom software development", body: "software built for one business process." },
        { title: "Web application development", body: "apps that run in a browser." },
        { title: "Mobile app development", body: "apps for Android and iOS." },
        { title: "MVP development", body: "a first working version for startups." },
        { title: "AI integration", body: "adding chatbots and AI features to your software." },
        { title: "Maintenance & support", body: "fixing, updating, and improving live software." },
      ],
    },
    {
      kind: "cards",
      heading: "Our software development services",
      intro:
        "Here are the six services DotSkills delivers. Each one has its own page with full details, deliverables, and examples. Click through to the service that fits your project.",
      items: [
        {
          title: "Custom software development",
          body: "We build bespoke software for one specific business process. Think a school fee system, a clinic patient record, or a factory stock tracker. Off-the-shelf tools force you to change how you work. Custom software fits your process instead. It works well for small businesses that have outgrown spreadsheets.",
          note: "a system mapped to your workflow, full source code, and a trained team.",
          link: { label: "Explore custom software development", href: "/services/software-development" },
        },
        {
          title: "Web application development",
          body: "A web application runs in any browser, with no install needed. We build portals, dashboards, and SaaS products using Laravel, React, and Next.js. Your customers can pay through bKash, Nagad, or SSLCommerz right inside the app. Staff can log in from any device, anywhere.",
          note: "a secure, fast web app with local payment integration built in.",
          link: { label: "Explore web application development", href: "/services/web-development" },
        },
        {
          title: "Mobile app development",
          body: "We build mobile apps for both Android and iOS. Using Flutter, we write one codebase that runs on both platforms. This cuts your cost and keeps both versions in sync. Your app can send push alerts, work offline, and connect to your web system.",
          note: "one app on Google Play and the App Store, built from a single codebase.",
          link: { label: "Explore mobile app development", href: "/services/mobile-app-development" },
        },
        {
          title: "MVP & startup development",
          body: "An MVP is a minimum viable product — the smallest version that proves your idea works. Startups use it to test the market and show investors. We help you pick the core features, build fast, and launch in weeks, not months. You then grow the product based on real user feedback.",
          note: "a working prototype you can test, pitch, and build on.",
          link: { label: "Explore MVP development", href: "/services/saas-development" },
        },
        {
          title: "AI integration services",
          body: "We add AI features to your software using the OpenAI (ChatGPT) and Claude APIs. This can mean a support chatbot, smart search, or auto-summaries of long documents. AI integration saves staff time on repeat tasks. You keep control of your data and your costs.",
          note: "a chatbot or AI feature wired into your existing system.",
        },
        {
          title: "Maintenance & support",
          body: "Software needs care after launch. We fix bugs, add features, and keep your system safe and fast. We also modernize legacy software that has grown slow or hard to update. The same team that builds your software supports it, so nothing gets lost in a handover.",
          note: "an SLA, fast bug fixes, and steady updates.",
        },
      ],
      outro:
        "Many clients start with a ready solution and then customize it. We also build school management software, inventory management software, multivendor e-commerce platforms, and HR & payroll software for the Bangladeshi market.",
    },
    {
      kind: "list",
      ordered: true,
      heading: "How we build software — our development process",
      intro:
        "We follow a clear six-step process. You know what happens at each stage. We work in Agile/Scrum sprints of two weeks, so you see progress often and can give feedback early.",
      items: [
        { title: "Discovery", body: "We learn your business, goals, and budget." },
        {
          title: "Requirements (SRS)",
          body: "We write a clear spec — the SRS document — so everyone agrees on scope.",
        },
        { title: "UI/UX design", body: "We design screens you approve before any code is written." },
        { title: "Development", body: "We build the software in short sprints." },
        {
          title: "QA & UAT",
          body: "We test every feature, then you test it too in UAT (user acceptance testing).",
        },
        { title: "Deployment & support", body: "We launch the software and support it after go-live." },
      ],
      outro:
        "This process turns your idea into working software you can trust, from the first call to launch day.",
    },
    {
      kind: "list",
      heading: "Engagement models & pricing",
      intro: "You pick the model that fits your project. Here is how the three options compare:",
      items: [
        {
          title: "Fixed price",
          body: "one agreed price for a clear, well-defined project. Best when you know exactly what you need.",
        },
        {
          title: "Time & materials",
          body: "you pay for hours worked. Best when scope may change as you learn.",
        },
        {
          title: "Dedicated team",
          body: "a full team works only on your product, month to month. Best for long or growing projects.",
        },
      ],
      outro:
        "As a price signal, a small custom system in Bangladesh often starts from BDT 1,50,000–4,00,000. Larger platforms run higher. Our hourly rate for international clients is about USD 20–35. Every quote is scoped to your real needs — these are starting bands, not final prices. You own the source code once the project is paid in full. We sign an NDA before discovery. For a full breakdown, read our custom software development cost guide for Bangladesh.",
    },
    {
      kind: "list",
      heading: "Our technology stack",
      intro: "We use proven, modern tools — no risky experiments on your budget. We group our stack by layer:",
      items: [
        { title: "Frontend", body: "React, Next.js, JavaScript." },
        { title: "Backend", body: "PHP/Laravel, Node.js." },
        { title: "Mobile", body: "Flutter for Android and iOS." },
        { title: "Database", body: "MySQL, PostgreSQL." },
        { title: "Cloud", body: "AWS, DigitalOcean." },
        { title: "Payments", body: "bKash, Nagad, SSLCommerz." },
        { title: "AI", body: "OpenAI and Claude APIs." },
      ],
      outro:
        "We build for the Bangladeshi market, so local payment integration like bKash and Nagad comes standard, not as an extra.",
    },
    {
      kind: "list",
      heading: "Why choose DotSkills for software development in Bangladesh",
      intro: "Picking a software partner is a trust decision. Here is the proof behind ours:",
      items: [
        { title: "100+ projects delivered", body: "across education, retail, healthcare, engineering, and logistics." },
        { title: "An in-house team", body: "of engineers, designers, and QA testers." },
        { title: "A registered company", body: "with a valid trade licence." },
        { title: "You own the source code", body: "full IP transfer on final payment." },
        { title: "NDA signed up front", body: "so your idea stays private." },
        { title: "Post-launch warranty", body: "on every build." },
        { title: "Time-zone overlap", body: "for clients in Europe and the Gulf." },
      ],
    },
  ],
  faqHeading: "Frequently asked questions",
  faqs: [
    {
      q: "What software development services does DotSkills offer?",
      a: "DotSkills offers six software development services in Bangladesh: custom software, web application, mobile app, MVP, AI integration, and maintenance & support. Each service has its own page with deliverables and examples. Most clients start with one and add more over time.",
    },
    {
      q: "How much does custom software development cost in Bangladesh?",
      a: "A small custom system often starts from BDT 1,50,000–4,00,000. Larger platforms cost more. The final price depends on features, users, and integrations. We give a fixed quote after a short discovery call, so you see the full cost before you commit.",
    },
    {
      q: "Who owns the source code in outsourced software development?",
      a: "With DotSkills, you own the source code once the project is paid in full. We transfer all IP and hand over the code and accounts. You are never locked in to us. This is written into the contract before work starts.",
    },
    {
      q: "How long does custom software development take?",
      a: "Most small to mid-size projects take 8–16 weeks from discovery to launch. An MVP can ship faster. Larger platforms take longer. We work in two-week sprints, so you see working software early and often, not just at the end.",
    },
    {
      q: "What is the difference between custom software and off-the-shelf software?",
      a: "Off-the-shelf software is ready-made for a general need, like a template. Custom software is built for your exact process. Off-the-shelf is cheaper to start but forces you to adapt. Custom costs more up front but fits how you already work and can grow with you.",
    },
    {
      q: "Do you integrate bKash and Nagad payments?",
      a: "Yes. We integrate bKash, Nagad, and SSLCommerz into custom software, web apps, and mobile apps. Your customers pay with the methods they already use. Local payment integration is a standard part of our builds for the Bangladeshi market.",
    },
  ],
  closing: {
    heading: "Start your software project",
    body: "From custom software to web apps, mobile apps, MVPs, AI integration, and support — DotSkills covers the full range of software development services in Bangladesh. You own the source code. We sign an NDA first. We back every build with a warranty.",
    cta: { label: "Get a free project scope & estimate", href: "/contact" },
    note: "Tell us your idea and we will send a clear plan, timeline, and price.",
  },
};
