import type { Service } from "./types";

const commonProcess = [
  { number: "01", title: "Discovery", description: "Clarify goals, users, scope, risks and measurable outcomes." },
  { number: "02", title: "Strategy", description: "Turn requirements into a practical technical and delivery roadmap." },
  { number: "03", title: "UI/UX Design", description: "Create intuitive flows and production-ready responsive interfaces." },
  { number: "04", title: "Development", description: "Build maintainable, tested and scalable product foundations." },
  { number: "05", title: "Testing", description: "Validate functionality, performance, security and real-device behavior." },
  { number: "06", title: "Deployment", description: "Release through a controlled production deployment process." },
  { number: "07", title: "Support", description: "Monitor, improve and evolve the product after launch." },
];

const commonFaqs = [
  { question: "How long does a project take?", answer: "Timelines depend on scope, integrations, complexity and delivery milestones. We define the schedule during discovery." },
  { question: "What technologies do you use?", answer: "We select technologies according to the product requirements, with a strong focus on maintainability, performance and security." },
  { question: "Do you provide UI/UX design?", answer: "Yes. UI/UX can be included as part of the product delivery process." },
  { question: "Can you work with an existing application?", answer: "Yes. We can audit an existing codebase and incrementally improve, modernize or extend it." },
  { question: "Do you provide maintenance?", answer: "Yes. Post-launch maintenance, monitoring and feature development can be included." },
  { question: "Can you build custom software?", answer: "Yes. Custom business software can be designed around your workflows, integrations and operational requirements." },
];

const serviceSeed = [
  ["web-development", "Web Development", "Development", "Globe", "High-performance websites and web applications built for modern businesses."],
  ["mobile-app-development", "Mobile App Development", "Development", "Smartphone", "Cross-platform and native mobile experiences focused on reliability and usability."],
  ["software-development", "Software Development", "Development", "Code2", "Custom software engineered around business workflows, users and measurable outcomes."],
  ["ui-ux-design", "UI/UX Design", "Design", "PenTool", "Research-driven interfaces that make complex digital products simple to use."],
  ["saas-development", "SaaS Development", "Product Engineering", "Layers3", "Multi-tenant SaaS platforms with scalable architecture, billing and administration."],
  ["ecommerce-development", "E-commerce Development", "Commerce", "ShoppingCart", "Conversion-focused commerce platforms with catalog, checkout and integrations."],
  ["ai-machine-learning", "AI & Machine Learning", "AI", "BrainCircuit", "Practical AI capabilities integrated into products, workflows and customer experiences."],
  ["cloud-solutions", "Cloud Solutions", "Infrastructure", "Cloud", "Cloud architecture and deployment foundations designed for resilience and scale."],
  ["devops", "DevOps", "Infrastructure", "GitBranch", "Automation, CI/CD and operational practices that make releases safer and faster."],
  ["cybersecurity", "Cybersecurity", "Security", "ShieldCheck", "Security-focused engineering across application, identity, infrastructure and delivery."],
  ["api-backend-development", "API & Backend Development", "Development", "Server", "Robust APIs and backend services designed for integration and growth."],
  ["qa-testing", "QA & Testing", "Quality", "TestTube2", "Systematic testing that protects product quality across releases and devices."],
] as const;

const defaultFeatures = [
  { title: "High-performance applications", description: "Fast, responsive experiences built with performance budgets in mind.", icon: "Code2" as const },
  { title: "Scalable architecture", description: "Clear boundaries and extensible foundations that can evolve with the business.", icon: "Layers3" as const },
  { title: "Secure authentication", description: "Identity and access patterns designed around least privilege and safe defaults.", icon: "ShieldCheck" as const },
  { title: "Payment integration", description: "Reliable payment workflows with clear transaction states and failure handling.", icon: "ShoppingCart" as const },
  { title: "Admin dashboards", description: "Operational interfaces that turn product data into actionable workflows.", icon: "Server" as const },
  { title: "API integration", description: "Well-defined integrations for third-party and internal systems.", icon: "GitBranch" as const },
];

export const services: Service[] = serviceSeed.map(([id, title, category, icon, shortDescription]) => ({
  id,
  title,
  category,
  shortDescription,
  description: `${shortDescription} Our engineering process combines product thinking, clean implementation and production-focused delivery.`,
  icon,
  image: `/images/services/${id}.jpg`,
  technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  features: defaultFeatures,
  benefits: [
    { title: "Built for real users", description: "Prioritize clear workflows, accessibility and reliable interactions.", icon: "Globe" },
    { title: "Ready to scale", description: "Use architecture that supports future features without unnecessary complexity.", icon: "Layers3" },
    { title: "Production focused", description: "Treat testing, observability, deployment and security as part of delivery.", icon: "ShieldCheck" },
    { title: "Maintainable code", description: "Keep components, data and business logic organized for long-term ownership.", icon: "Code2" },
  ],
  process: commonProcess,
  useCases: ["Business platforms", "Customer portals", "Internal tools", "Digital products"],
  faqs: commonFaqs,
}));

export function getService(slug: string) {
  return services.find((service) => service.id === slug);
}
