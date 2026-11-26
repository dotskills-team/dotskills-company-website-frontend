import type { LandingContent } from "./types";

export const cloudDevopsContent: LandingContent = {
  slug: "cloud-devops",
  metaTitle: "Cloud Solutions in Bangladesh | DotSkills",
  metaDescription:
    "Cloud solutions in Bangladesh — website migration, managed cloud hosting & DevOps, billed in BDT. Move off slow shared hosting. Get a free migration quote.",
  title: "Cloud Solutions in Bangladesh —",
  h2: "Migration, Managed Hosting & DevOps",
  // byline: "Last updated November 2026 · Written by the DotSkills cloud team.",
  sectionHeading: "Cloud Solutions in Bangladesh",
  intro: [
    "Is your website slow? Do AWS bills in dollars scare you off? You are not alone. Most Bangladeshi businesses want the cloud but fear the cost and the setup.",
    "This guide explains cloud solutions in plain words — and shows how DotSkills moves your site onto a faster server, billed in taka.",
  ],
  ctas: [{ label: "Get a free migration quote", href: "/contact" }],
  blocks: [
    {
      kind: "list",
      heading: "What are cloud solutions?",
      intro:
        "Cloud solutions are services that run your website, app or files on rented servers over the internet. You pay monthly for computing power instead of buying hardware. The provider handles the machines; you use them from anywhere. These services come in three shapes:",
      items: [
        { title: "IaaS", body: "gives you a raw server to control." },
        { title: "PaaS", body: "gives you a ready platform to build on." },
        { title: "SaaS", body: "gives you finished software, like Gmail." },
      ],
      outro:
        "You can also choose a public cloud, a private cloud, or a hybrid cloud that mixes both. That is the theory. The rest of this page is about what you actually buy.",
      links: [{ label: "Want the full breakdown of SaaS? See our SaaS guide", href: "/services/saas-development" }],
    },
    {
      kind: "list",
      heading: "Why cloud matters for Bangladeshi businesses",
      intro:
        "Most local sites still sit on cheap shared hosting. One server holds hundreds of sites. When traffic rises, your store slows or crashes. You lose orders at the worst moment.",
      items: [
        { body: "The cloud fixes this. Your site gets its own cloud server with room to grow." },
        { body: "Pages load faster and uptime climbs." },
        { body: "You only pay for what you use." },
      ],
      outro:
        "There is a local catch, though. Foreign providers like AWS, Azure and Google Cloud bill in US dollars. Paying needs a dual-currency card and a USD limit many owners don't have. DotSkills removes that pain: we manage your cloud and bill you in BDT.",
    },
    {
      kind: "cards",
      heading: "Our cloud services",
      intro: "We sell the cloud work our own clients need most.",
      items: [
        {
          title: "Cloud migration",
          body: "We move your site from shared hosting to a proper cloud server — VPS, AWS, or DigitalOcean. We handle WordPress, WooCommerce and Laravel apps. One recent store dropped its load time from six seconds to under two. Your customers feel that difference.",
        },
        {
          title: "Managed cloud hosting",
          body: "We don't just set up the server and leave. We run it. That means uptime monitoring, daily backups, security patches and a response promise — all for one monthly BDT price. It suits busy e-commerce stores that can't afford downtime.",
        },
        {
          title: "AWS, Azure & Google Cloud setup",
          body: "Need a global platform? We set up and tune AWS, Azure or Google Cloud for your app — including Laravel on AWS and lean startup stacks. We are honest about what we are: a hands-on service team, not a badge-holding reseller.",
        },
        {
          title: "DevOps & deployment",
          body: "We ship your app the modern way. Docker packages it. CI/CD pipelines with GitHub Actions push updates safely. Monitoring warns us before users notice a problem. Fewer bugs reach production.",
        },
        {
          title: "Google Workspace & Microsoft 365",
          body: "Still using a free Gmail for business? We set up Google Workspace or Microsoft 365 so your email reads name@yourcompany.com. We migrate your old mail and bill in taka.",
        },
        {
          title: "Cloud backup & disaster recovery",
          body: "Data loss ends businesses. We set automatic cloud backups with clear restore times, so a crash or a bad update never wipes you out.",
        },
      ],
    },
    {
      kind: "table",
      heading: "Local cloud vs AWS: which is right for you?",
      intro:
        "This is the question every Bangladeshi buyer asks. The honest answer: it depends on billing, data location and speed. Here is a plain comparison.",
      columns: ["Factor", "Local cloud (BDIX / BD data centre)", "Foreign cloud (AWS, DigitalOcean)"],
      rows: [
        ["Billing currency", "BDT", "USD (needs dual-currency card)"],
        ["Where data lives", "Inside Bangladesh", "Mumbai, Singapore or farther"],
        ["Speed for local users", "Very fast on BDIX", "Fast, slight added latency"],
        ["Price", "Often lower monthly", "Pay-as-you-go, can scale high"],
        ["Best for", "Local-only audiences, data residency needs", "Apps serving users abroad, heavy scaling"],
      ],
      outro:
        "If your customers are all in Bangladesh and you care where data sits, local cloud often wins. If you serve users abroad or expect big spikes, AWS or DigitalOcean fits better. We help you choose, then bill you in taka either way.",
    },
    {
      kind: "list",
      ordered: true,
      heading: "How cloud migration works",
      intro: "Moving servers sounds risky. Done right, it isn't. Here is our process.",
      items: [
        { title: "Audit.", body: "We review your current site, traffic and files." },
        { title: "Provision.", body: "We set up the new cloud server and secure it with SSL." },
        { title: "Copy and test.", body: "We clone your site to a staging copy and test every page." },
        {
          title: "Cutover.",
          body: "We switch your DNS to the new server, usually with little or no downtime.",
        },
        { title: "Monitor.", body: "We watch load time and uptime for days after." },
      ],
      outro:
        "Most migrations finish in a few days. Your site stays live the whole time. You get a before-and-after on load time so you can see the gain.",
    },
    {
      kind: "list",
      heading: "Cloud hosting pricing in Bangladesh",
      intro:
        "Straight talk on cost. Local VPS plans in Bangladesh run from about ৳1,150 to ৳30,000 a month, depending on power. Our managed cloud hosting sits on top of that, adding monitoring, backups and support for one monthly BDT fee.",
      items: [
        {
          body: "Migration is a one-time fee based on your site's size. We quote it upfront — no surprises, no dollar bills.",
        },
      ],
    },
    {
      kind: "list",
      heading: "Common myths about the cloud",
      intro: "Let's clear up what holds businesses back.",
      items: [
        {
          title: "\"The cloud is too expensive.\"",
          body: "For most SMEs, managed hosting costs less than lost orders from a slow site.",
        },
        {
          title: "\"My data won't be safe abroad.\"",
          body: "You choose where data lives. We can keep it inside Bangladesh if that matters to you.",
        },
        {
          title: "\"Migration will break my site.\"",
          body: "With staging and a planned DNS cutover, downtime is minutes at most — often zero.",
        },
        {
          title: "\"I need to learn AWS myself.\"",
          body: "You don't. That is what a managed service is for.",
        },
      ],
    },
    {
      kind: "list",
      heading: "Pro tips before you move",
      intro: "A few things save money and stress:",
      items: [
        {
          title: "Right-size first.",
          body: "Don't rent a huge server \"just in case.\" Cloud cost optimization trims waste.",
        },
        {
          title: "Keep backups off the main server.",
          body: "A backup on the same machine isn't a backup.",
        },
        {
          title: "Match the region to your users.",
          body: "For Bangladesh-first traffic, closer is faster.",
        },
        {
          title: "Ask who manages it.",
          body: "Infrastructure alone isn't a service; hands-on support is.",
        },
      ],
    },
  ],
  faqHeading: "Frequently asked questions",
  faqs: [
    {
      q: "How much does cloud hosting cost in Bangladesh?",
      a: "Local VPS plans start around ৳1,150 a month and rise with power. Our managed cloud hosting adds monitoring, backups and support on top, for one BDT monthly fee. Migration is a separate one-time cost, quoted after we see your site.",
    },
    {
      q: "How long does cloud migration take?",
      a: "Most site migrations finish within a few days. Larger apps take longer. Your site stays online throughout, and the final DNS cutover usually causes little or no downtime.",
    },
    {
      q: "Is my data safe on a foreign cloud like AWS?",
      a: "Yes, major clouds are secure and encrypted. But you choose where data lives. If data residency inside Bangladesh matters to you, we host on a local cloud server instead.",
    },
    {
      q: "Can I pay for AWS in BDT?",
      a: "Through us, yes. AWS bills in USD directly, which needs a dual-currency card. DotSkills manages the cloud account and bills you in taka, so you skip the dollar problem.",
    },
    {
      q: "Will my website go down during migration?",
      a: "Rarely, and only for minutes. We prepare everything on a staging copy first, then switch DNS at a quiet time. Most clients see no visible downtime at all.",
    },
    {
      q: "Do you manage the server after migration?",
      a: "Yes. With managed cloud hosting we handle updates, backups, security and uptime monitoring. The team that moved your site keeps it running.",
    },
  ],
  closing: {
    heading: "Move to the cloud with DotSkills",
    body: "A slow site and dollar-only bills shouldn't hold your business back. DotSkills handles the whole move — migration, managed hosting and DevOps — and bills you in taka. The team that builds your site also keeps it fast and online.",
    cta: { label: "Get a free migration quote", href: "/contact" },
    note: "Ready to move? We'll show you the before-and-after on load time.",
  },
};
