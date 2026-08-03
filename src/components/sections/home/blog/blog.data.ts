export interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: string;
  featured?: boolean;
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "How Custom Software Helps Businesses Scale Faster",
    description:
      "Discover how tailored software solutions improve efficiency, automate workflows, and accelerate long-term business growth.",
    image: "/project/AURELIA SKIN.png",
    href: "/blog/custom-software-business-growth",
    category: "Software Development",
    author: "Dotskills Team",
    publishedAt: "July 18, 2026",
    readingTime: "6 min read",
    featured: true,
  },

  {
    id: 2,
    title: "Top UI/UX Design Trends Every Business Should Know",
    description:
      "Explore modern design trends that improve user experience, engagement, accessibility, and overall product satisfaction.",
    image: "/project/AURELIA SKIN.png",
    href: "/blog/ui-ux-design-trends",
    category: "UI / UX Design",
    author: "Dotskills Team",
    publishedAt: "July 12, 2026",
    readingTime: "5 min read",
  },

  {
    id: 3,
    title: "Why Every Company Needs a Modern Business Website",
    description:
      "Learn why a fast, responsive, and SEO-friendly website is essential for building trust and growing your brand.",
    image: "/project/AURELIA SKIN.png",
    href: "/blog/business-website",
    category: "Web Development",
    author: "Dotskills Team",
    publishedAt: "July 05, 2026",
    readingTime: "7 min read",
  },

  {
    id: 4,
    title: "SEO Strategies That Bring More Organic Traffic",
    description:
      "Effective SEO techniques to improve rankings, attract qualified visitors, and increase business conversions.",
    image: "/project/AURELIA SKIN.png",
    href: "/blog/seo-strategies",
    category: "SEO",
    author: "Dotskills Team",
    publishedAt: "June 28, 2026",
    readingTime: "8 min read",
  },

  {
    id: 5,
    title: "Cloud Solutions for Secure and Scalable Applications",
    description:
      "Understand how cloud technologies improve performance, security, reliability, and business scalability.",
    image: "/project/AURELIA SKIN.png",
    href: "/blog/cloud-solutions",
    category: "Cloud",
    author: "Dotskills Team",
    publishedAt: "June 20, 2026",
    readingTime: "6 min read",
  },

  {
    id: 6,
    title: "AI Automation for Modern Business Operations",
    description:
      "Discover how AI-powered automation saves time, reduces costs, and improves operational efficiency.",
    image: "/project/AURELIA SKIN.png",
    href: "/blog/ai-automation",
    category: "Artificial Intelligence",
    author: "Dotskills Team",
    publishedAt: "June 14, 2026",
    readingTime: "7 min read",
  },
];