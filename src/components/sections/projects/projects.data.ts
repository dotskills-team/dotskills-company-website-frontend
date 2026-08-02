import type { Project } from "./ProjectCard";

export const featuredProjects: Project[] = [
  {
    title: "Business ERP",
    image: "/project/AURELIA SKIN.png",
    description:
      "A complete ERP solution for managing HR, inventory, accounting, payroll and business operations from one powerful dashboard.",
    href: "/projects/business-erp",
    tags: ["ERP", "Dashboard", "Web App"],
  },

  {
    title: "Learning Management System",
    image: "/project/EMBER HOUSE.png",
    description:
      "Modern online learning platform with student dashboard, instructor panel, live classes, quizzes and secure payment integration.",
    href: "/projects/lms",
    tags: ["Education", "LMS", "Platform"],
  },

  {
    title: "E-Commerce Platform",
    image: "/project/FLUX FINANCE.png",
    description:
      "High-performance online shopping platform with product management, secure checkout and order tracking.",
    href: "/projects/ecommerce",
    tags: ["E-Commerce", "Next.js", "Stripe"],
  },

  {
    title: "Hospital Management",
    image: "/project/NEXA ROBOTICS.png",
    description:
      "Hospital automation system including appointments, patient records, billing, pharmacy and doctor management.",
    href: "/projects/hospital-management",
    tags: ["Healthcare", "CRM", "Management"],
  },

  {
    title: "Real Estate Platform",
    image: "/project/VERDE HABITAT.png",
    description:
      "Premium real estate marketplace with property listings, advanced filters, maps and agent management.",
    href: "/projects/real-estate",
    tags: ["Real Estate", "Marketplace", "Maps"],
  },

  {
    title: "Company Portfolio",
    image: "/project/VOLTURA.png",
    description:
      "Creative portfolio website with modern animations, CMS integration and optimized SEO for digital businesses.",
    href: "/projects/company-portfolio",
    tags: ["Portfolio", "Branding", "Website"],
  },
];