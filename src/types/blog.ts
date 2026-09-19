export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level: 2 | 3 }
  | { type: "quote"; text: string; cite?: string }
  | { type: "code"; code: string; language?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogAuthor {
  name: string;
  role: string;
  initials: string;
  bio: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: BlogAuthor;
  publishedAt: string; // ISO date, e.g. "2026-08-18"
  readTime: number; // minutes
  featured?: boolean;
  content: ContentBlock[];
}
