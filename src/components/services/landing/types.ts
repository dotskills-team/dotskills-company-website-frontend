export type LandingLink = { label: string; href: string };

type BlockExtras = { links?: LandingLink[]; quote?: string };

export type LandingBlock = BlockExtras &
  (
  | {
      kind: "cards";
      heading: string;
      intro?: string;
      items: { title: string; body: string; note?: string; link?: LandingLink }[];
      outro?: string;
    }
  | {
      kind: "list";
      heading: string;
      intro?: string;
      items: { title?: string; body: string }[];
      outro?: string;
      ordered?: boolean;
    }
  | {
      kind: "table";
      heading: string;
      intro?: string;
      columns: string[];
      rows: string[][];
      outro?: string;
    }
  );

export type LandingContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  h2: string;
  byline?: string;
  sectionHeading?: string;
  intro: string[];
  stats?: string;
  ctas: LandingLink[];
  blocks: LandingBlock[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  closing: { heading: string; body: string; cta: LandingLink; note?: string };
};
