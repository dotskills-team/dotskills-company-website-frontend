import Link from "next/link";

// import { Container } from "@/components/shared/container";
import { Container } from "../../../components/shared/container";

export default function BlogNotFound() {
  return (
    <Container size="lg" className="flex flex-col items-center gap-4 py-32 text-center">
      <p className="text-6xl font-black text-secondary">404</p>
      <h1 className="text-2xl font-bold text-foreground">
        We couldn&apos;t find that article
      </h1>
      <p className="max-w-sm text-muted-foreground">
        It may have been moved or the link is out of date.
      </p>
      <Link
        href="/blog"
        className="mt-4 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
      >
        Back to the blog
      </Link>
    </Container>
  );
}
