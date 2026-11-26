import type { LandingContent } from "./types";

export const qaTestingContent: LandingContent = {
  slug: "qa-testing",
  metaTitle: "QA & Software Testing Services in Bangladesh | DotSkills",
  metaDescription:
    "QA testing company in Bangladesh — website, WooCommerce & Flutter app testing with named tools and clear reports. Get a one-time QA audit.",
  title: "QA & Software Testing Services in Bangladesh —",
  h2: "Named Tools, Real Reports",
  sectionHeading: "QA & Software Testing Services in Bangladesh",
  intro: [
    "DotSkills is a QA testing company in Bangladesh that finds bugs before your customers do — across websites, WooCommerce stores, and Flutter apps. We test the products we build, with a written process and named tools.",
    "We serve two kinds of client: overseas teams outsourcing QA for sharper rates, and local businesses who want proof their site works before launch. You get named tools, a clear test report, and a real Dhaka team.",
  ],
  ctas: [{ label: "Get a one-time QA audit", href: "/contact" }],
  blocks: [
    {
      kind: "list",
      heading: "What is QA testing?",
      intro:
        "QA (quality assurance) testing checks that software works correctly before you release it. Testers try every feature, find the bugs, and report them so developers can fix them first. Two terms get mixed up:",
      items: [
        { title: "QA", body: "builds quality into the whole process." },
        { title: "QC (quality control)", body: "is the checking step itself." },
        { title: "Manual testing", body: "a person clicks through the product." },
        { title: "Automation testing", body: "a script runs the checks." },
      ],
      outro: "We use both, matched to your project.",
    },
    {
      kind: "list",
      ordered: true,
      heading: "Our test process & the tools we use",
      intro: "Most competitors say “cutting-edge tools” and name none. We name ours. First, the written process:",
      items: [
        { title: "Test plan.", body: "We agree what to test and how." },
        { title: "Test cases.", body: "We write clear steps for every feature." },
        { title: "Execution.", body: "We run the tests, manual and automated." },
        { title: "Bug reports.", body: "We log each bug with severity and priority." },
        { title: "Regression.", body: "We re-test after fixes, so nothing new breaks." },
        { title: "Sign-off.", body: "We confirm the build is ready to release." },
      ],
      outro:
        "The tools we run: Playwright, Selenium and Cypress for web automation; Appium for mobile; Postman for APIs; JMeter or k6 for load testing; BrowserStack for cross-browser; and Jira / TestRail for tracking.",
    },
    {
      kind: "list",
      heading: "What our test report includes",
      intro:
        "You should see what you'll get before you buy. A DotSkills test report reads plainly, so a non-technical owner understands it too. Every report includes:",
      items: [
        { body: "A clear summary of the build's health" },
        { body: "Every bug grouped by severity" },
        { body: "Clear steps to reproduce each issue" },
        { body: "Screenshots and the test environment" },
      ],
      outro: "Ask us for a sample report — we'll share the format before you commit.",
    },
    {
      kind: "cards",
      heading: "What we test",
      intro: "We focus on a few areas deeply, not dozens thinly.",
      items: [
        {
          title: "Website & e-commerce testing",
          body: "We test WordPress sites and WooCommerce stores end to end — every page, form, and link, across browsers. We check the checkout flow and test bKash and Nagad payments, so no order fails at the last step.",
        },
        {
          title: "Mobile app testing",
          body: "We test Flutter and Android apps on real devices, not just a simulator. We run full Play Store pre-launch checks, so your app passes review and works on real phones.",
        },
        {
          title: "Test automation",
          body: "We automate your regression tests with Playwright, Selenium, or Cypress. The suite runs in CI (GitHub Actions) on every change, so bugs get caught the moment they appear.",
        },
        {
          title: "API & performance testing",
          body: "We test your APIs with Postman and load-test them with JMeter or k6. We find the breaking point before your users do, so the app holds up under real traffic.",
        },
        {
          title: "Manual & UAT",
          body: "Some bugs only a human finds. We run exploratory testing and support your UAT (user acceptance testing), so your team signs off with confidence.",
        },
      ],
    },
    {
      kind: "list",
      heading: "QA outsourcing & dedicated testers",
      intro:
        "Overseas teams hire us to test for less, without losing quality. You can book a single dedicated tester or a full QA team.",
      items: [
        { body: "White-label QA for agencies" },
        { body: "USD rates for international clients" },
        { body: "Time-zone overlap with Europe and the Gulf" },
        { body: "You keep control of the process and tools; we do the work and report daily" },
      ],
    },
    {
      kind: "list",
      heading: "QA testing rates & one-time audit",
      intro: "Three ways to buy, so you pick what fits:",
      items: [
        { title: "Hourly:", body: "flexible work, billed by the hour." },
        { title: "One-time audit:", body: "a fixed-price check of your live site or app." },
        { title: "Dedicated tester:", body: "a monthly rate for a tester who works only on your product." },
      ],
      outro:
        "The one-time audit is the easiest start — we test your key flows and send a full report. We quote clearly after a short call.",
    },
    {
      kind: "list",
      heading: "Why choose DotSkills",
      intro: "The local search results are padded with pages that have no office and no team. We are different:",
      items: [
        { title: "A real Dhaka team", body: "a dedicated QA engineer, not a programmatic page." },
        { title: "Named tools", body: "we tell you exactly what we run." },
        { title: "Clear reports", body: "see the report format before you commit." },
        { title: "We test what we build", body: "WordPress, WooCommerce, Flutter, and Laravel." },
      ],
    },
  ],
  faqHeading: "Frequently asked questions",
  faqs: [
    {
      q: "How much does QA testing cost?",
      a: "It depends on how you buy. Hourly work suits flexible needs, a one-time audit is a fixed price based on your site's size, and a dedicated tester is a monthly rate. We quote clearly after a short call, with no hidden fees.",
    },
    {
      q: "What does a QA test report include?",
      a: "A summary, every bug grouped by severity, clear steps to reproduce, screenshots, and the test environment. It is written so both developers and non-technical owners understand it.",
    },
    {
      q: "When should testing start in a project?",
      a: "As early as possible. Testing from the first build (called shift-left) catches bugs when they are cheap to fix. We can also test a finished product before launch. Earlier testing always costs less than fixing bugs in production.",
    },
    {
      q: "Is it safe to outsource QA?",
      a: "Yes, with the right partner. You keep ownership of your code and process. We sign an NDA, report daily, and use your tools if you prefer. A good outsourced team adds skills and devices without a full-time hire.",
    },
    {
      q: "Manual or automation testing — which do I need?",
      a: "Most projects need both. Manual testing finds UX and visual bugs a human notices. Automation runs repeat checks fast, ideal for regression. We recommend the right mix for your product and budget.",
    },
    {
      q: "Can you test my bKash/Nagad checkout?",
      a: "Yes. We test bKash, Nagad, and SSLCommerz checkout flows end to end, in sandbox and live. We make sure payments clear and orders record correctly, so you never lose a sale at the final step.",
    },
  ],
  closing: {
    heading: "Get a QA audit of your site or app",
    body: "From website and e-commerce to mobile, automation, and API testing — DotSkills finds the bugs before your customers do. We name our tools, share clear reports, and work from a real Dhaka team.",
    cta: { label: "Get a one-time QA audit", href: "/contact" },
    note: "Launching soon? We'll show you exactly what's broken before it costs you a customer.",
  },
};
