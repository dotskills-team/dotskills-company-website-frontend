import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BrainCircuit,
  Cloud,
  Code2,
  Globe2,
  HeartHandshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

export type AboutValue = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type AboutExpertise = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type AboutIndustry = {
  title: string;
  icon: LucideIcon;
};

export type AboutProcess = {
  step: string;
  title: string;
  description: string;
};

export const aboutStats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "25+", label: "Technologies" },
  { value: "15+", label: "Industries Served" },
  { value: "99%", label: "Client Satisfaction" },
];

export const aboutValues: AboutValue[] = [
  {
    title: "Quality First",
    description:
      "We focus on building reliable, maintainable, and production-ready digital products.",
    icon: BadgeCheck,
  },
  {
    title: "Customer Success",
    description:
      "Every solution starts with understanding the business problem and the outcome our client needs.",
    icon: HeartHandshake,
  },
  {
    title: "Innovation",
    description:
      "We continuously explore modern technologies and better ways to solve complex problems.",
    icon: Lightbulb,
  },
  {
    title: "Transparency",
    description:
      "Clear communication, realistic expectations, and honest progress are part of how we work.",
    icon: Users,
  },
  {
    title: "Security",
    description:
      "Security and scalability are considered from the architecture stage, not added as an afterthought.",
    icon: ShieldCheck,
  },
  {
    title: "Long-Term Partnership",
    description:
      "We aim to become a technology partner that supports products beyond the initial launch.",
    icon: Rocket,
  },
];

export const aboutExpertise: AboutExpertise[] = [
  {
    title: "Web Development",
    description:
      "High-performance websites and modern web applications built for real business needs.",
    icon: Globe2,
  },
  {
    title: "Software Development",
    description:
      "Custom software solutions designed around your workflows, users, and business goals.",
    icon: Code2,
  },
  {
    title: "SaaS Development",
    description:
      "Scalable multi-tenant SaaS platforms with secure architecture and modern user experiences.",
    icon: Sparkles,
  },
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions that automate processes and turn business data into useful insights.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Reliable cloud infrastructure, deployment pipelines, monitoring, and scalable environments.",
    icon: Cloud,
  },
  {
    title: "Digital Product Strategy",
    description:
      "From product discovery to technical planning, we help turn ideas into executable products.",
    icon: Target,
  },
];

export const aboutIndustries: AboutIndustry[] = [
  { title: "E-commerce", icon: Globe2 },
  { title: "Healthcare", icon: HeartHandshake },
  { title: "Education", icon: Target },
  { title: "Finance", icon: ShieldCheck },
  { title: "Retail", icon: Rocket },
  { title: "SaaS", icon: Sparkles },
  { title: "Logistics", icon: Cloud },
  { title: "Professional Services", icon: Users },
];

export const aboutProcess: AboutProcess[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand your business, users, goals, challenges, and technical requirements.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We define the product scope, architecture, roadmap, technology, and implementation strategy.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We create intuitive interfaces and experiences that are aligned with your product goals.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "Our team develops the product using clean, scalable, and maintainable engineering practices.",
  },
  {
    step: "05",
    title: "Test",
    description:
      "We validate functionality, performance, security, responsiveness, and overall product quality.",
  },
  {
    step: "06",
    title: "Launch & Support",
    description:
      "After launch, we continue improving, monitoring, maintaining, and scaling your product.",
  },
];