import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface Project {
  title: string;
  image: string;
  description: string;
  href: string;
  tags: string[];
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const MAX_TAGS = 3;
const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const visible = project.tags.slice(0, MAX_TAGS);
  const extra = project.tags.length - MAX_TAGS;

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 focus-within:border-secondary/60 focus-within:ring-2 focus-within:ring-secondary/30 hover:border-secondary/40 hover:shadow-xl hover:shadow-secondary/10 motion-safe:hover:-translate-y-1">
      {/* Browser bar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-border transition-colors duration-300 group-hover:bg-secondary" />
          <span className="size-2 rounded-full bg-border transition-colors delay-75 duration-300 group-hover:bg-secondary/60" />
          <span className="size-2 rounded-full bg-border transition-colors delay-150 duration-300 group-hover:bg-secondary/30" />
        </div>
        {index !== undefined && (
          <span className="font-mono text-[11px] font-bold tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-secondary">
            {pad(index + 1)}
          </span>
        )}
      </div>

      {/* Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5 xl:p-6">
        <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-secondary sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>

        {/* Tags */}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {visible.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border bg-muted/50 px-2 py-1 text-[11px] font-medium leading-none text-muted-foreground"
            >
              {tag}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-md border border-secondary/20 bg-secondary/10 px-2 py-1 text-[11px] font-semibold leading-none text-secondary">
              +{extra}
            </li>
          )}
        </ul>

        {/* Footer link (covers the whole card) */}
        <div className="mt-auto flex items-center justify-between border-t border-border pt-4 sm:pt-5">
          <Link
            href={project.href}
            aria-label={`View ${project.title}`}
            className="text-sm font-semibold text-foreground outline-none after:absolute after:inset-0 after:content-[''] group-hover:text-secondary"
          >
            View project
          </Link>

          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground"
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" />
          </span>
        </div>
      </div>
    </article>
  );
}