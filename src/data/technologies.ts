import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
  SiRemix,
  SiAstro,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiChakraui,
  SiTypescript,
  SiJavascript,
  SiPhp,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiLaravel,
  SiDjango,
  SiFastapi,
  SiWordpress,
  SiWoocommerce,
  SiShopify,
  SiWebflow,
  SiStrapi,
  SiSanity,
  SiContentful,
  SiPayloadcms,
  SiPostgresql,
  SiMysql,
  SiMariadb,
  SiMongodb,
  SiSqlite,
  
  SiFirebase,
  SiPrisma,
  SiDrizzle,
  SiMongoose,
  SiSequelize,
  SiTypeorm,
  SiAuth0,
  SiClerk,
  SiSupabase,

  SiGooglecloud,
  SiVercel,
  SiNetlify,
  SiDigitalocean,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiApache,
  SiLinux,
  SiGithubactions,
  SiJenkins,
  SiTerraform,
  SiGit,
  SiGithub,
  SiGitlab,
  SiBitbucket,
  SiRedis,
  SiRabbitmq,
  SiApachekafka,
  SiGraphql,
  SiTrpc,
  SiJest,
  SiVitest,
  SiCypress,

  SiFlutter,
  SiExpo,
  SiAndroid,
  SiIos,

  SiTensorflow,
  SiPytorch,
  SiHuggingface,
  SiStripe,
  SiPaypal,
  SiElasticsearch,
  SiAlgolia,
  SiSentry,
  SiGoogleanalytics,
  SiShadcnui,
} from "react-icons/si";

import {
  Braces,
  Code2,
  CreditCard,
  Database,
  Globe,
  Server,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { Technology } from "./types";

export type TechnologyWithIcon = Omit<Technology, "icon"> & {
    icon: IconType | LucideIcon;
  };

export const technologies: TechnologyWithIcon[] = [
  {
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    description:
      "Production React framework for modern full-stack web applications.",
  },
  {
    name: "React",
    category: "Frontend",
    icon: SiReact,
    description:
      "Component-based JavaScript library for building interactive user interfaces.",
  },
  {
    name: "Vue.js",
    category: "Frontend",
    icon: SiVuedotjs,
    description:
      "Progressive JavaScript framework for building modern web interfaces.",
  },
  {
    name: "Remix",
    category: "Frontend",
    icon: SiRemix,
    description:
      "Full-stack React framework focused on web standards and fast user experiences.",
  },
  {
    name: "Astro",
    category: "Frontend",
    icon: SiAstro,
    description:
      "Modern web framework optimized for content-focused and high-performance websites.",
  },

  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    description:
      "Utility-first CSS framework for rapidly building custom user interfaces.",
  },
  {
    name: "Bootstrap",
    category: "Frontend",
    icon: SiBootstrap,
    description:
      "Popular CSS framework for responsive and mobile-first web development.",
  },
  {
    name: "Material UI",
    category: "Frontend",
    icon: SiMui,
    description:
      "React component library implementing Google's Material Design system.",
  },
  {
    name: "Shadcn UI",
    category: "Frontend",
    icon: SiShadcnui,
    description:
      "Reusable accessible UI components built with Radix UI and Tailwind CSS.",
  },
  {
    name: "Chakra UI",
    category: "Frontend",
    icon: SiChakraui,
    description:
      "Accessible React component library for building modern interfaces.",
  },

  {
    name: "TypeScript",
    category: "Language",
    icon: SiTypescript,
    description:
      "Strongly typed JavaScript language for safer and maintainable applications.",
  },
  {
    name: "JavaScript",
    category: "Language",
    icon: SiJavascript,
    description:
      "Core programming language of the modern web platform.",
  },
  {
    name: "PHP",
    category: "Language",
    icon: SiPhp,
    description:
      "Server-side programming language widely used for web applications and CMS platforms.",
  },
  {
    name: "Python",
    category: "Language",
    icon: SiPython,
    description:
      "General-purpose programming language widely used in web development, automation and AI.",
  },

  {
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    description:
      "JavaScript runtime for building scalable server-side applications and APIs.",
  },
  {
    name: "Express.js",
    category: "Backend",
    icon: SiExpress,
    description:
      "Minimal and flexible Node.js framework for APIs and web applications.",
  },
  {
    name: "NestJS",
    category: "Backend",
    icon: SiNestjs,
    description:
      "Progressive Node.js framework for scalable and maintainable server-side applications.",
  },
  {
    name: "Laravel",
    category: "Backend",
    icon: SiLaravel,
    description:
      "Modern PHP framework for building robust web applications and APIs.",
  },
  {
    name: "Django",
    category: "Backend",
    icon: SiDjango,
    description:
      "High-level Python web framework designed for rapid and secure application development.",
  },
  {
    name: "FastAPI",
    category: "Backend",
    icon: SiFastapi,
    description:
      "Modern Python framework for building high-performance APIs.",
  },

  {
    name: "WordPress",
    category: "CMS",
    icon: SiWordpress,
    description:
      "Popular content management system for websites, blogs and business platforms.",
  },
  {
    name: "WooCommerce",
    category: "CMS",
    icon: SiWoocommerce,
    description:
      "WordPress-based ecommerce platform for building online stores.",
  },
  {
    name: "Shopify",
    category: "CMS",
    icon: SiShopify,
    description:
      "Hosted ecommerce platform for creating and managing online stores.",
  },
  {
    name: "Webflow",
    category: "CMS",
    icon: SiWebflow,
    description:
      "Visual web development platform for designing and publishing responsive websites.",
  },
  {
    name: "Strapi",
    category: "CMS",
    icon: SiStrapi,
    description:
      "Open-source headless CMS for building customizable content APIs.",
  },
  {
    name: "Sanity",
    category: "CMS",
    icon: SiSanity,
    description:
      "Headless content platform for structured content and modern web applications.",
  },
  {
    name: "Contentful",
    category: "CMS",
    icon: SiContentful,
    description:
      "Cloud-based headless CMS for managing structured digital content.",
  },
  {
    name: "Payload CMS",
    category: "CMS",
    icon: SiPayloadcms,
    description:
      "TypeScript-based headless CMS designed for modern full-stack applications.",
  },

  {
    name: "PostgreSQL",
    category: "Database",
    icon: SiPostgresql,
    description:
      "Powerful open-source relational database for business-critical applications.",
  },
  {
    name: "MySQL",
    category: "Database",
    icon: SiMysql,
    description:
      "Popular relational database widely used in web applications and enterprise systems.",
  },
  {
    name: "MariaDB",
    category: "Database",
    icon: SiMariadb,
    description:
      "Open-source relational database compatible with MySQL workloads.",
  },
  {
    name: "MongoDB",
    category: "Database",
    icon: SiMongodb,
    description:
      "Document-oriented NoSQL database for flexible application data models.",
  },
  {
    name: "SQLite",
    category: "Database",
    icon: SiSqlite,
    description:
      "Lightweight embedded relational database suitable for local and smaller applications.",
  },
 
  {
    name: "Firebase",
    category: "Database",
    icon: SiFirebase,
    description:
      "Google platform providing databases, authentication and backend services.",
  },

  {
    name: "Prisma",
    category: "Database",
    icon: SiPrisma,
    description:
      "Modern TypeScript ORM for type-safe database access.",
  },
  {
    name: "Drizzle ORM",
    category: "Database",
    icon: SiDrizzle,
    description:
      "Lightweight TypeScript ORM designed for type-safe SQL development.",
  },
  {
    name: "Mongoose",
    category: "Database",
    icon: SiMongoose,
    description:
      "MongoDB object modeling library for Node.js applications.",
  },
  {
    name: "Sequelize",
    category: "Database",
    icon: SiSequelize,
    description:
      "Promise-based Node.js ORM supporting multiple SQL databases.",
  },
  {
    name: "TypeORM",
    category: "Database",
    icon: SiTypeorm,
    description:
      "TypeScript ORM for working with relational databases.",
  },

  // {
  //   name: "AWS",
  //   category: "Cloud",
  //   icon: SiAWs,
  //   description:
  //     "Comprehensive cloud platform providing scalable infrastructure and managed services.",
  // },
  // {
  //   name: "Microsoft Azure",
  //   category: "Cloud",
  //   icon: SiMicrosoftazure,
  //   description:
  //     "Microsoft cloud platform for enterprise applications and infrastructure.",
  // },
  {
    name: "Google Cloud",
    category: "Cloud",
    icon: SiGooglecloud,
    description:
      "Google cloud platform for applications, data, infrastructure and AI workloads.",
  },
  {
    name: "Vercel",
    category: "Cloud",
    icon: SiVercel,
    description:
      "Cloud platform optimized for deploying modern frontend and Next.js applications.",
  },
  {
    name: "Netlify",
    category: "Cloud",
    icon: SiNetlify,
    description:
      "Cloud platform for deploying modern web applications and static websites.",
  },
  {
    name: "DigitalOcean",
    category: "Cloud",
    icon: SiDigitalocean,
    description:
      "Developer-friendly cloud platform for virtual servers and application infrastructure.",
  },

  {
    name: "Docker",
    category: "Infrastructure",
    icon: SiDocker,
    description:
      "Container platform for consistent development, testing and production environments.",
  },
  {
    name: "Kubernetes",
    category: "Infrastructure",
    icon: SiKubernetes,
    description:
      "Container orchestration platform for deploying and managing scalable applications.",
  },
  {
    name: "Nginx",
    category: "Infrastructure",
    icon: SiNginx,
    description:
      "High-performance web server and reverse proxy for modern applications.",
  },
  {
    name: "Apache",
    category: "Infrastructure",
    icon: SiApache,
    description:
      "Widely used open-source web server for hosting web applications.",
  },
  {
    name: "Linux",
    category: "Infrastructure",
    icon: SiLinux,
    description:
      "Open-source operating system widely used for servers and cloud infrastructure.",
  },
  {
    name: "GitHub Actions",
    category: "Infrastructure",
    icon: SiGithubactions,
    description:
      "CI/CD automation platform integrated with GitHub repositories.",
  },
  {
    name: "Jenkins",
    category: "Infrastructure",
    icon: SiJenkins,
    description:
      "Open-source automation server for continuous integration and delivery.",
  },
  {
    name: "Terraform",
    category: "Infrastructure",
    icon: SiTerraform,
    description:
      "Infrastructure-as-code tool for provisioning and managing cloud resources.",
  },

  {
    name: "Git",
    category: "Engineering",
    icon: SiGit,
    description:
      "Distributed version control system for collaborative software development.",
  },
  {
    name: "GitHub",
    category: "Engineering",
    icon: SiGithub,
    description:
      "Code hosting and collaboration platform for development teams.",
  },
  {
    name: "GitLab",
    category: "Engineering",
    icon: SiGitlab,
    description:
      "DevOps platform combining source control, CI/CD and project management.",
  },
  {
    name: "Bitbucket",
    category: "Engineering",
    icon: SiBitbucket,
    description:
      "Git-based source code management and collaboration platform.",
  },

  {
    name: "Redis",
    category: "Infrastructure",
    icon: SiRedis,
    description:
      "In-memory data store commonly used for caching, sessions and queues.",
  },
  {
    name: "RabbitMQ",
    category: "Infrastructure",
    icon: SiRabbitmq,
    description:
      "Message broker for reliable asynchronous communication between services.",
  },
  {
    name: "Apache Kafka",
    category: "Infrastructure",
    icon: SiApachekafka,
    description:
      "Distributed event streaming platform for high-volume data pipelines.",
  },

  {
    name: "GraphQL",
    category: "Backend",
    icon: SiGraphql,
    description:
      "Query language and runtime for flexible API data fetching.",
  },
  {
    name: "tRPC",
    category: "Backend",
    icon: SiTrpc,
    description:
      "Type-safe API framework for TypeScript applications.",
  },

  {
    name: "Jest",
    category: "Testing",
    icon: SiJest,
    description:
      "JavaScript testing framework for unit and integration testing.",
  },
  {
    name: "Vitest",
    category: "Testing",
    icon: SiVitest,
    description:
      "Fast unit testing framework designed for modern JavaScript and TypeScript projects.",
  },
  {
    name: "Cypress",
    category: "Testing",
    icon: SiCypress,
    description:
      "End-to-end testing framework for modern web applications.",
  },
  
  {
    name: "Flutter",
    category: "Mobile",
    icon: SiFlutter,
    description:
      "Google UI toolkit for building cross-platform mobile applications.",
  },
  {
    name: "Expo",
    category: "Mobile",
    icon: SiExpo,
    description:
      "Development platform that simplifies React Native application development.",
  },
  {
    name: "Android",
    category: "Mobile",
    icon: SiAndroid,
    description:
      "Mobile operating system and development platform for Android applications.",
  },
  {
    name: "iOS",
    category: "Mobile",
    icon: SiIos,
    description:
      "Apple mobile operating system and platform for iPhone and iPad applications.",
  },

 
  {
    name: "TensorFlow",
    category: "AI",
    icon: SiTensorflow,
    description:
      "Open-source machine learning framework developed by Google.",
  },
  {
    name: "PyTorch",
    category: "AI",
    icon: SiPytorch,
    description:
      "Popular machine learning framework widely used for deep learning and AI research.",
  },
  {
    name: "Hugging Face",
    category: "AI",
    icon: SiHuggingface,
    description:
      "AI platform and ecosystem for machine learning models and datasets.",
  },

  {
    name: "Stripe",
    category: "Payment",
    icon: SiStripe,
    description:
      "Payment infrastructure for online businesses and digital products.",
  },
  {
    name: "PayPal",
    category: "Payment",
    icon: SiPaypal,
    description:
      "Global online payment platform for digital transactions.",
  },

  {
    name: "Elasticsearch",
    category: "Infrastructure",
    icon: SiElasticsearch,
    description:
      "Distributed search and analytics engine for fast data discovery.",
  },
  {
    name: "Algolia",
    category: "Infrastructure",
    icon: SiAlgolia,
    description:
      "Hosted search and discovery platform for fast application search experiences.",
  },

  {
    name: "Sentry",
    category: "Engineering",
    icon: SiSentry,
    description:
      "Application monitoring platform for tracking errors and performance issues.",
  },
  {
    name: "Google Analytics",
    category: "Engineering",
    icon: SiGoogleanalytics,
    description:
      "Analytics platform for understanding website and application usage.",
  },
];