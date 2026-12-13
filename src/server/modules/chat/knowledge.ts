import "server-only";

import { teamMembers } from "@/components/sections/aboutUs/OurTeam";
import {
  CONTACT,
  faqs,
  industries,
  portfolio,
  reasons,
  techLayers,
} from "@/components/sections/home/home.content";
import { cloudDevopsContent } from "@/components/services/landing/cloud-devops.content";
import { digitalMarketingContent } from "@/components/services/landing/digital-marketing.content";
import { ecommerceDevelopmentContent } from "@/components/services/landing/ecommerce-development.content";
import { mobileAppDevelopmentContent } from "@/components/services/landing/mobile-app-development.content";
import { ppcManagementContent } from "@/components/services/landing/ppc-management.content";
import { qaTestingContent } from "@/components/services/landing/qa-testing.content";
import { saasDevelopmentContent } from "@/components/services/landing/saas-development.content";
import { seoServicesContent } from "@/components/services/landing/seo-services.content";
import { softwareDevelopmentContent } from "@/components/services/landing/software-development.content";
import type { LandingContent } from "@/components/services/landing/types";
import { uiUxDesignContent } from "@/components/services/landing/ui-ux-design.content";
import { webDevelopmentContent } from "@/components/services/landing/web-development.content";
import { SERVICES_MENU } from "@/config/navigation";

/* The assistant only knows what is in this file. Most of it is read from the
   same content files the website uses, so editing a page updates the bot too. */

const PHONE = "+880 1577-697124"; // same as the footer and contact page
const EMAIL = "dotskills.suport@gmail.com"; // same as the footer and contact page

/** Service pages, with the words (English, Bangla, Banglish) that point to them. */
const SERVICE_PAGES: { content: LandingContent; match: RegExp }[] = [
  { content: softwareDevelopmentContent, match: /software|erp|crm|pos\b|inventory|custom|সফটওয়্যার|সফটওয়্যার/i },
  { content: webDevelopmentContent, match: /web|site|wordpress|landing|domain|ওয়েব|ওয়েব|সাইট/i },
  { content: mobileAppDevelopmentContent, match: /mobile|\bapps?\b|android|ios|flutter|মোবাইল|অ্যাপ|এপ/i },
  { content: saasDevelopmentContent, match: /saas|subscription|school|স্কুল|সাস/i },
  { content: ecommerceDevelopmentContent, match: /e-?commerce|shop|store|bkash|nagad|courier|woocommerce|ইকমার্স|ই-কমার্স|দোকান|অনলাইন শপ|বিকাশ/i },
  { content: uiUxDesignContent, match: /\bui\b|\bux\b|design|figma|ডিজাইন/i },
  { content: cloudDevopsContent, match: /cloud|devops|hosting|server|aws|deploy|ক্লাউড|হোস্টিং|সার্ভার/i },
  { content: qaTestingContent, match: /\bqa\b|test|bug|টেস্ট/i },
  { content: seoServicesContent, match: /\bseo\b|rank|search engine|এসইও|র‍্যাংক|র‌্যাংক/i },
  { content: digitalMarketingContent, match: /marketing|facebook|social|boost|content|মার্কেটিং|ফেসবুক|বুস্ট/i },
  { content: ppcManagementContent, match: /ppc|google ads?|adwords|\bads?\b|campaign|গুগল অ্যাড|বিজ্ঞাপন|এডস/i },
];

// Older contact details still appear in some page copy.
const withCurrentContacts = (text: string) =>
  text
    .replace(/(\+?88)?01568-?149801/g, PHONE)
    .replace(/dotskillsbd@gmail\.com/g, EMAIL);

function servicePageToText(c: LandingContent): string {
  const lines = [`## ${c.sectionHeading ?? c.title} (page: /services/${c.slug})`, ...c.intro];
  for (const block of c.blocks) {
    lines.push(`### ${block.heading}`);
    if (block.intro) lines.push(block.intro);
    if (block.kind === "table") {
      lines.push(block.columns.join(" | "), ...block.rows.map((r) => r.join(" | ")));
    } else {
      for (const item of block.items) {
        lines.push(`- ${item.title ? `${item.title} ` : ""}${item.body}`);
      }
    }
    if (block.outro) lines.push(block.outro);
  }
  lines.push("### FAQ", ...c.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`));
  return withCurrentContacts(lines.join("\n"));
}

const CORE = withCurrentContacts(
  [
    "## Company",
    "DotSkills is a software development and digital marketing company based in Dhaka, Bangladesh.",
    `Office: ${CONTACT.city}. Working hours: Saturday to Thursday, 9:00 AM to 6:00 PM (Bangladesh time).`,
    `Phone: ${PHONE}. Email: ${EMAIL}.`,
    "Free 30-minute discovery call (video): book at /#schedule. Free quote: form at /contact.",
    "Website pages: /services, /work (our work), /blog, /about, /contact.",
    "## Services",
    ...SERVICES_MENU.map((s) => `- ${s.label}: ${s.description} (page: ${s.href})`),
    "## Why clients choose DotSkills",
    ...reasons.map((r) => `- ${r.title}: ${r.body}`),
    "## Technologies",
    ...techLayers.map((t) => `- ${t.layer}: ${t.items.join(", ")}`),
    "## Industries",
    ...industries.map((i) => `- ${i.industry}: ${i.built}`),
    "## Selected projects",
    ...portfolio.map((p) => `- ${p.project} (${p.industry}${p.location ? `, ${p.location}` : ""}): ${p.built}`),
    "## Team",
    ...teamMembers.map((m: { name: string; role: string }) => `- ${m.name}, ${m.role}`),
    "## FAQ",
    ...faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`),
  ].join("\n"),
);

const MAX_SERVICE_PAGES = 3;

/**
 * Company facts plus the full text of the service pages the visitor is asking
 * about. Sending only the relevant pages keeps replies fast and saves quota.
 */
export function buildKnowledge(question: string, recent: string): string {
  const matches = (text: string) => SERVICE_PAGES.filter((p) => p.match.test(text));
  const direct = matches(question);
  const pages = (direct.length > 0 ? direct : matches(recent)).slice(0, MAX_SERVICE_PAGES);
  return [CORE, ...pages.map((p) => servicePageToText(p.content))].join("\n\n");
}
