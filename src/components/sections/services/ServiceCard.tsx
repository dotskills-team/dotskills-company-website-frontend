"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export interface Service {
  title: string;
  description: string;
  image: string;
  href: string;
  technologies: string[];
  /** Descriptive anchor text for the card link. */
  linkLabel?: string;
}

interface ServiceCardProps {
  service: Service;
  index?: number;
}

const MAX_TECH = 3;

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const visible = service.technologies.slice(0, MAX_TECH);
  const extra = service.technologies.length - MAX_TECH;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative h-full rounded-[28px] p-px transition-shadow duration-500 hover:shadow-2xl hover:shadow-secondary/15"
    >
      {/* Gradient border (visible on hover) */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-[28px] bg-border transition-opacity duration-500 group-hover:opacity-0"
      />
      <div
        aria-hidden
        className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[color:var(--ai-blue)] via-[color:var(--ai-violet)] to-[color:var(--ai-blue)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Card body */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-[27px] bg-background">
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 88vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Dark gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Tint on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--ai-blue)]/25 to-[color:var(--ai-violet)]/25 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-100" />

          {/* Number badge */}
          <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-white backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Arrow button */}
          <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:border-transparent group-hover:bg-secondary group-hover:text-secondary-foreground">
            <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:rotate-12" />
          </span>

          {/* Tech chips on image */}
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
            {visible.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md"
              >
                {tech}
              </span>
            ))}
            {extra > 0 && (
              <span className="rounded-full border border-white/20 bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                +{extra}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-secondary sm:text-2xl">
            {service.title} 
          </h3>

          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {service.description}
          </p>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
            <Link
              href={service.href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground after:absolute after:inset-0 after:rounded-[28px] after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
            >
              <span className="relative">
                {service.linkLabel ?? "Learn More"}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-[color:var(--ai-blue)] to-[color:var(--ai-violet)] transition-all duration-500 group-hover:w-full" />
              </span>
            </Link>

            <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}