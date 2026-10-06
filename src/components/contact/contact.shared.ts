// hue = oklch hue used to give every project type its own colour
export const PROJECT_TYPES = [
  { label: "Web application", hue: 250 },
  { label: "Mobile app", hue: 350 },
  { label: "SaaS product", hue: 165 },
  { label: "UI/UX design", hue: 60 },
  { label: "E-commerce", hue: 90 },
  { label: "Something else", hue: 300 },
];

export const BUDGETS = ["Under $5K", "$5K – $15K", "$15K – $50K", "$50K+", "Not sure yet"];

export const tone = (hue: number, l = 0.72, a = 0.16, alpha = 1) =>
  `oklch(${l} ${a} ${hue} / ${alpha})`;