import type { Service } from "./ServiceCard";

export const services: Service[] = [
  {
    title: "Web Development",
    description:
      "High-performance business websites and web applications built with modern technologies for speed, security and scalability.",
    image: "/services/web.jpeg",
    href: "/services/web-development",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
    ],
  },

  {
    title: "UI / UX Design",
    description:
      "Modern, intuitive and user-centered interface designs that create seamless digital experiences across every device.",
    image: "/services/ui.jpeg",
    href: "/services/ui-ux-design",
    technologies: [
      "Figma",
      "Wireframe",
      "Prototype",
      "Design System",
      "UX Research",
    ],
  },

  {
    title: "SaaS Development",
    description:
      "Custom SaaS platforms engineered with secure architecture, subscription management and enterprise-grade scalability.",
    image: "/services/web2.jpeg",
    href: "/services/saas-development",
    technologies: [
      "Multi Tenant",
      "Stripe",
      "Authentication",
      "Dashboard",
      "API",
    ],
  },

  {
    title: "ERP Solutions",
    description:
      "Powerful ERP systems that automate business operations including HR, inventory, finance and workflow management.",
    image: "/services/erp.jpeg",
    href: "/services/erp-solutions",
    technologies: [
      "HRM",
      "CRM",
      "Inventory",
      "Accounting",
      "Reports",
    ],
  },

  {
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications with beautiful UI, high performance and seamless user experience.",
    image: "/services/app.jpeg",
    href: "/services/mobile-development",
    technologies: [
      "React Native",
      "Flutter",
      "Firebase",
      "Android",
      "iOS",
    ],
  },

  {
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, deployment automation and DevOps solutions for secure, reliable and scalable applications.",
    image: "/services/clude.jpeg",
    href: "/services/cloud-devops",
    technologies: [
      "AWS",
      "Docker",
      "CI/CD",
      "Vercel",
      "Linux",
    ],
  },
];