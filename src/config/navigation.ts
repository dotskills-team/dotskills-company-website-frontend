import {
  Cloud,
  Code,
  Globe,
  Layers,
  Megaphone,
  MousePointerClick,
  Palette,
  Search,
  ShieldCheck,
  ShoppingCart,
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
    description: "Custom software, web apps and MVPs.",
    icon: Code,
  },
  {
    label: "Web Development",
    href: "/services/web-development",
    description: "Fast, SEO-ready websites that convert.",
    icon: Globe,
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
    description: "Flutter apps for Android & iOS.",
    icon: Smartphone,
  },
  {
    label: "SaaS Development",
    href: "/services/saas-development",
    description: "Build or subscribe to cloud software.",
    icon: Layers,
  },
  {
    label: "E-commerce Development",
    href: "/services/ecommerce-development",
    description: "Stores with bKash & courier built in.",
    icon: ShoppingCart,
  },
  {
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    description: "Design that we also build.",
    icon: Palette,
  },
  {
    label: "Cloud & DevOps",
    href: "/services/cloud-devops",
    description: "Migration, managed hosting & DevOps.",
    icon: Cloud,
  },
  {
    label: "QA & Testing",
    href: "/services/qa-testing",
    description: "Testing with named tools & real reports.",
    icon: ShieldCheck,
  },
  {
    label: "SEO Services",
    href: "/services/seo-services",
    description: "Local, technical & semantic SEO.",
    icon: Search,
  },
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    description: "Ads & content that bring leads.",
    icon: Megaphone,
  },
  {
    label: "PPC & Google Ads",
    href: "/services/ppc-management",
    description: "Google Ads with every taka tracked.",
    icon: MousePointerClick,
  },
];