"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { featuredProjects } from "../projects/projects.data";
import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";

const pad = (n: number) => String(n).padStart(2, "0");

const CTA =
  "group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 text-sm font-semibold text-secondary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/25 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:w-auto";

const isDesktop = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

export default function FeaturedProjectsSection() {
  const rise = useRise();
  const [active, setActive] = useState(0);
  const current = featuredProjects[active];

  if (!current) {
    return null;
  }

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="relative isolate overflow-hidden border-y border-border bg-muted/30 py-16 sm:py-20 lg:py-24"
    >
      <AiBackground />

      <Container className="relative">
        <div className="px-4 sm:px-6 lg:px-0">
          {/* HEADER */}
          <motion.div
            {...rise(0, 18)}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
          >
            <div className="max-w-2xl">
              <Eyebrow>Selected Work</Eyebrow>
              <h2
                id="featured-projects-heading"
                className="mt-5 text-[1.9rem] font-black leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.5rem]"
              >
                Ideas turned into{" "}
                <span className="ai-text-gradient">real products.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                A selection of digital products we have designed and built to
                solve real business problems, simplify complex workflows, and
                create lasting value.
              </p>
            </div>

            <Link href="/our-work" className={`${CTA} hidden lg:inline-flex`}>
              View all projects
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* INDEX + PREVIEW */}
          <div className="mt-10 grid gap-x-10 sm:mt-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] xl:gap-x-16">
            {/* LIST */}
            <ul className="min-w-0 border-t border-border">
              {featuredProjects.map((project, index) => {
                const isActive = index === active;
                return (
                  <li key={project.title} className="border-b border-border">
                    <button
                      type="button"
                      id={`project-tab-${index}`}
                      aria-expanded={isActive}
                      aria-controls={`project-panel-${index}`}
                      data-active={isActive}
                      onClick={() => setActive(index)}
                      onFocus={() => isDesktop() && setActive(index)}
                      onMouseEnter={() => isDesktop() && setActive(index)}
                      className="group relative flex w-full items-center gap-3 py-4 text-left outline-none transition-colors focus-visible:bg-secondary/5 sm:gap-5 sm:py-5 lg:gap-4 lg:py-3.5 xl:gap-5 xl:py-5"
                    >
                      {/* active rail */}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-px left-0 h-px w-0 bg-gradient-to-r from-[color:var(--ai-blue)] to-[color:var(--ai-violet)] transition-all duration-500 group-data-[active=true]:w-full"
                      />

                      <span className="w-6 shrink-0 font-mono text-[11px] font-bold tabular-nums text-muted-foreground transition-colors duration-300 group-data-[active=true]:text-secondary sm:w-8 sm:text-xs xl:w-9 xl:text-sm">
                        {pad(index + 1)}
                      </span>

                      <span className="min-w-0 flex-1 text-base font-bold leading-snug tracking-tight text-muted-foreground transition-all duration-300 group-hover:text-foreground group-data-[active=true]:text-foreground sm:text-xl lg:text-lg xl:text-2xl 2xl:text-[1.7rem] motion-safe:group-data-[active=true]:translate-x-1">
                        {project.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 group-data-[active=true]:bg-secondary group-data-[active=true]:text-secondary-foreground sm:size-9 xl:size-10"
                      >
                        <Plus className="size-4 transition-transform duration-300 group-data-[active=true]:rotate-45 lg:hidden" />
                        <ArrowUpRight className="hidden size-4 lg:block" />
                      </span>
                    </button>

                    {/* MOBILE / TABLET accordion body */}
                    <div
                      id={`project-panel-${index}`}
                      role="region"
                      aria-labelledby={`project-tab-${index}`}
                      className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="pb-5 sm:grid sm:grid-cols-2 sm:items-center sm:gap-5">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted sm:rounded-xl">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes="(min-width: 640px) 45vw, 92vw"
                              className="object-cover"
                            />
                          </div>
                          <div className="mt-3 sm:mt-0">
                            <p className="text-[13px] leading-6 text-muted-foreground sm:text-sm">
                              {project.description}
                            </p>
                            <ul className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1">
                              {project.tags.map((tag) => (
                                <li key={tag} className="text-[11px] font-semibold text-secondary sm:text-xs">
                                  #{tag}
                                </li>
                              ))}
                            </ul>
                            <Link
                              href={project.href}
                              tabIndex={isActive ? 0 : -1}
                              className="group/l mt-4 inline-flex h-9 items-center gap-1.5 border-b border-foreground text-[13px] font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:text-sm"
                            >
                              View project
                              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* DESKTOP sticky preview */}
            <div className="relative hidden lg:block">
              <div className="sticky top-24" aria-live="polite">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted ring-1 ring-border xl:aspect-[16/12]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.title}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={current.image}
                        alt={current.title}
                        fill
                        sizes="(min-width: 1280px) 40vw, 45vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 font-mono text-xs font-bold tabular-nums text-foreground backdrop-blur-md">
                    {pad(active + 1)} / {pad(featuredProjects.length)}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6"
                  >
                    <p className="line-clamp-3 text-sm leading-7 text-muted-foreground xl:text-base xl:leading-8">
                      {current.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                      <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
                        {current.tags.map((tag) => (
                          <li key={tag} className="text-xs font-semibold text-secondary">
                            #{tag}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={current.href}
                        className="group/l inline-flex h-10 items-center gap-2 border-b border-foreground text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                      >
                        View project
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* CTA (mobile + tablet) */}
          <motion.div {...rise(0, 12)} className="mt-10 sm:mt-12 lg:hidden">
            <Link href="/our-work" className={CTA}>
              View all projects
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}