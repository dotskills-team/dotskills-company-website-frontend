export type IconName =
  | "Globe"
  | "Smartphone"
  | "Code2"
  | "PenTool"
  | "Layers3"
  | "ShoppingCart"
  | "BrainCircuit"
  | "Cloud"
  | "GitBranch"
  | "ShieldCheck"
  | "Server"
  | "TestTube2"
  | "Search"
  | "Megaphone"
  | "MousePointerClick";

export interface FeatureItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface Technology {
  name: string;
  category: string;
  description: string;
  icon?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  icon: IconName;
  image: string;
  technologies: string[];
  features: FeatureItem[];
  benefits: FeatureItem[];
  process: ProcessStep[];
  useCases: string[];
  faqs: FAQItem[];
}
