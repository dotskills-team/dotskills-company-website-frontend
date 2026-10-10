import {
  Bot,
  Cloud,
  Code,
  Globe,
  LayoutTemplate,
  Palette,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  /** true হলে এই item-এ mega menu দেখাবে */
  megaMenu?: boolean;
}

export interface ServiceMenuItem {
  label: string;
  /** click করলে /services/<slug> এ যাবে */
  href: string;
  description: string;
  icon: LucideIcon;
}

export const PUBLIC_NAVIGATION: NavigationItem[] = [
  {
    label: "Services",
    href: "/services",
    megaMenu: true,
  },
  {
    label: "Our Work",
    href: "/work",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

/* -------------------------------------------------------------------------- */
/*  Services mega menu — শুধু এই অংশ edit করো                                   */
/*  নতুন service যোগ করতে একটা object add করো, href = "/services/<slug>"      */
/* -------------------------------------------------------------------------- */

export const SERVICES_MENU: ServiceMenuItem[] = [
  {
    label: "Software Development",
    href: "/services/software-development",
    description: "Custom, scalable software built around your business.",
    icon: Code,
  },
  {
    label: "Web Development",
    href: "/services/web-development",
    description: "Fast, secure and SEO-ready websites and web apps.",
    icon: Globe,
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
    description: "Smooth iOS and Android apps your users will love.",
    icon: Smartphone,
  },
  {
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    description: "Clean, intuitive interfaces that convert.",
    icon: Palette,
  },
  {
    label: "AI & Automation",
    href: "/services/ai-automation",
    description: "Smart workflows and AI features that save time.",
    icon: Bot,
  },
  {
    label: "Cloud & DevOps",
    href: "/services/cloud-devops",
    description: "Reliable deployment, hosting and CI/CD pipelines.",
    icon: Cloud,
  },
  {
    label: "WordPress & CMS",
    href: "/services/wordpress-cms",
    description: "Easy-to-manage websites on modern CMS platforms.",
    icon: LayoutTemplate,
  },
  {
    label: "QA & Testing",
    href: "/services/qa-testing",
    description: "Quality assurance that keeps releases stable.",
    icon: ShieldCheck,
  },
];