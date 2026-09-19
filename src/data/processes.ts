import type { ProcessStep } from "./types";

export const processes: ProcessStep[] = [
  { number: "01", title: "Discovery", description: "Understand the problem, users and desired outcomes." },
  { number: "02", title: "Strategy", description: "Define scope, architecture, milestones and delivery priorities." },
  { number: "03", title: "UI/UX Design", description: "Turn requirements into clear, usable product experiences." },
  { number: "04", title: "Development", description: "Build, review and integrate the product incrementally." },
  { number: "05", title: "Testing", description: "Validate quality, security, responsiveness and performance." },
  { number: "06", title: "Deployment", description: "Release to production using a controlled deployment process." },
  { number: "07", title: "Support", description: "Maintain, monitor and improve the product after launch." },
];
