import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Smartphone,
} from "lucide-react";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  category: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  result: string;
  icon: LucideIcon;
  technologies: string[];
  stats: {
    value: string;
    label: string;
  }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "smart-retail-platform",
    title: "Smart Retail Management Platform",
    client: "Retail Business",
    category: "Software Development",
    industry: "Retail",
    description:
      "A complete business management platform designed to simplify retail operations, inventory, sales, and reporting.",
    challenge:
      "The business was managing products, inventory, sales, and operational data across disconnected tools, making daily operations difficult to monitor.",
    solution:
      "We designed and developed a centralized retail management platform with inventory, POS, product management, reporting, user roles, and business analytics.",
    result:
      "The platform brought core business operations into a single system and created a scalable foundation for future growth.",
    icon: ShoppingCart,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
    ],
    stats: [
      { value: "40%", label: "Less manual work" },
      { value: "3x", label: "Faster reporting" },
      { value: "1", label: "Unified platform" },
    ],
  },
  {
    slug: "learning-management-platform",
    title: "Modern Learning Management Platform",
    client: "Education Company",
    category: "SaaS Development",
    industry: "Education",
    description:
      "A scalable learning platform connecting administrators, instructors, and students through one digital experience.",
    challenge:
      "The organization needed a centralized platform to manage courses, learners, instructors, assessments, and learning progress.",
    solution:
      "We created a modular learning management platform with role-based access, course management, learner dashboards, assessments, and analytics.",
    result:
      "The organization gained a structured digital learning environment that can scale with its growing user base.",
    icon: GraduationCap,
    technologies: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
    ],
    stats: [
      { value: "100%", label: "Centralized learning" },
      { value: "24/7", label: "Platform availability" },
      { value: "RBAC", label: "Secure access" },
    ],
  },
  {
    slug: "healthcare-management-system",
    title: "Healthcare Management System",
    client: "Healthcare Provider",
    category: "Custom Software",
    industry: "Healthcare",
    description:
      "A digital management system helping healthcare teams organize operations, records, and workflows more efficiently.",
    challenge:
      "Important operational information was spread across manual processes, making it difficult for teams to maintain consistent workflows.",
    solution:
      "We developed a centralized system with structured workflows, role-based access, dashboards, and operational data management.",
    result:
      "The solution improved visibility across daily operations and provided a stronger digital foundation for the organization.",
    icon: HeartPulse,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST API",
    ],
    stats: [
      { value: "60%", label: "Fewer manual processes" },
      { value: "1", label: "Centralized system" },
      { value: "24/7", label: "Digital access" },
    ],
  },
  {
    slug: "business-analytics-dashboard",
    title: "Business Analytics Dashboard",
    client: "Growing Business",
    category: "Web Application",
    industry: "Business",
    description:
      "An interactive analytics dashboard transforming operational data into clear, actionable business insights.",
    challenge:
      "Business data existed in different systems and was difficult for decision-makers to understand quickly.",
    solution:
      "We built an interactive dashboard with KPIs, charts, filtering, reporting, and real-time business metrics.",
    result:
      "Decision-makers gained a clearer view of business performance through a centralized analytics experience.",
    icon: BarChart3,
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "REST API",
    ],
    stats: [
      { value: "10+", label: "Business metrics" },
      { value: "Real-time", label: "Data visibility" },
      { value: "360°", label: "Business overview" },
    ],
  },
  {
    slug: "mobile-business-app",
    title: "Mobile Business Application",
    client: "Service Business",
    category: "Mobile Development",
    industry: "Services",
    description:
      "A modern mobile application helping customers and business teams manage services from anywhere.",
    challenge:
      "Customers needed an easier way to access services while internal teams needed a mobile-first workflow.",
    solution:
      "We designed a responsive mobile experience with authentication, service management, notifications, and customer workflows.",
    result:
      "The business gained a convenient mobile channel for customer engagement and daily operations.",
    icon: Smartphone,
    technologies: [
      "React Native",
      "TypeScript",
      "Expo",
      "Node.js",
      "PostgreSQL",
    ],
    stats: [
      { value: "iOS", label: "Mobile platform" },
      { value: "Android", label: "Mobile platform" },
      { value: "Mobile-first", label: "Experience" },
    ],
  },
  {
    slug: "property-management-platform",
    title: "Property Management Platform",
    client: "Property Business",
    category: "SaaS Development",
    industry: "Property",
    description:
      "A centralized platform for managing properties, units, tenants, payments, and operational information.",
    challenge:
      "Property information, tenant records, and payment workflows were difficult to manage through disconnected processes.",
    solution:
      "We developed a structured management platform with property management, tenant records, rental workflows, and dashboards.",
    result:
      "The business gained a centralized operational system with better visibility into properties and tenants.",
    icon: Building2,
    technologies: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
    ],
    stats: [
      { value: "1", label: "Centralized platform" },
      { value: "Multi", label: "Property support" },
      { value: "Secure", label: "Role-based access" },
    ],
  },
];