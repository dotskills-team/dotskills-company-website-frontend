export interface FooterNavigationSection {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}

export const FOOTER_NAVIGATION = [
  {
    title: "Services",
    links: [
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      {
        label: "Web Development",
        href: "/services/web-development",
      },
      {
        label: "Mobile App Development",
        href: "/services/mobile-app-development",
      },
      {
        label: "UI/UX Design",
        href: "/services/ui-ux-design",
      },
      {
        label: "Cloud Solutions",
        href: "/services/cloud-solutions",
      },
      {
        label: "AI & Automation",
        href: "/services/ai-automation",
      },
    ],
  },

  {
    title: "Technologies",
    links: [
      {
        label: "Frontend",
        href: "/technologies/frontend",
      },
      {
        label: "Backend",
        href: "/technologies/backend",
      },
      {
        label: "Mobile",
        href: "/technologies/mobile",
      },
      {
        label: "Cloud",
        href: "/technologies/cloud",
      },
      {
        label: "CMS",
        href: "/technologies/cms",
      },
      {
        label: "DevOps",
        href: "/technologies/devops",
      },
    ],
  },

  {
    title: "Company",
    links: [
      {
        label: "About Us",
        href: "/about",
      },
      {
        label: "Case Studies",
        href: "/case-studies",
      },
      {
        label: "Our Process",
        href: "/process",
      },
      {
        label: "Careers",
        href: "/careers",
      },
      {
        label: "Blog",
        href: "/blogs",
      },
      {
        label: "Contact",
        href: "/contact",
      },
    ],
  },

  {
    title: "Resources",
    links: [
      {
        label: "FAQ",
        href: "/faq",
      },
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
      },
      {
        label: "Cookie Policy",
        href: "/cookie-policy",
      },
      {
        label: "Support",
        href: "/support",
      },
      {
        label: "Sitemap",
        href: "/sitemap",
      },
    ],
  },
];