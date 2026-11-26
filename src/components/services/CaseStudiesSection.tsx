"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import { caseStudies } from "@/data/case-studies";

const categories = [
  "All",
  "Software Development",
  "SaaS Development",
  "Custom Software",
  "Web Application",
  "Mobile Development",
];

export function CaseStudiesSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-20 lap:py-28 desk:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================
            HEADER
        ====================================================== */}
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-secondary" />

              <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                Selected Work
              </p>
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-5xl lap:text-6xl desk:text-7xl">
              Products built
              <span className="block text-muted-foreground">
                around real problems.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              A selection of digital products and software solutions designed
              to solve meaningful business challenges and create long-term
              value.
            </p>
          </div>

          {/* Project Count */}
          <div className="flex items-center gap-4 lg:pb-2">
            <div className="flex size-12 items-center justify-center rounded-full border border-border">
              <Filter className="size-4 text-secondary" />
            </div>

            <div>
              <p className="text-2xl font-bold tracking-tight">
                {String(filteredProjects.length).padStart(2, "0")}
              </p>

              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Projects
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================
            FILTER
        ====================================================== */}
        <div className="mt-16 border-y border-border py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-secondary bg-secondary text-secondary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-secondary/40 hover:text-secondary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            PROJECT LIST
        ====================================================== */}
        <div className="mt-16">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <article
                key={project.slug}
                className="group relative border-b border-border py-12 first:border-t sm:py-16 lg:py-14 lap:py-16 desk:py-20"
              >
                {/* =================================================
                    PROJECT NUMBER
                ================================================== */}
                <div className="pointer-events-none absolute right-0 top-8 hidden select-none lg:block">
                  <span className="text-[180px] font-black leading-none tracking-[-0.08em] text-muted-foreground/[0.035] transition-all duration-700 group-hover:text-secondary/[0.06]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative grid gap-12 lg:grid-cols-[150px_1fr]">
                  {/* =================================================
                      LEFT META
                  ================================================== */}
                  <div className="hidden lg:block">
                    <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <div className="mt-8 flex size-12 items-center justify-center rounded-2xl border border-border bg-muted/30 text-secondary transition-all duration-500 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
                      <Icon className="size-5" />
                    </div>

                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-secondary">
                      {project.category}
                    </p>
                  </div>

                  {/* =================================================
                      MAIN CONTENT
                  ================================================== */}
                  <div>
                    {/* Mobile Meta */}
                    <div className="flex items-center gap-3 lg:hidden">
                      <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-muted/30 text-secondary">
                        <Icon className="size-4" />
                      </div>

                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                        {project.category}
                      </p>
                    </div>

                    {/* Project Heading */}
                    <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between lg:mt-0">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          {project.industry} · {project.client}
                        </p>

                        <h3 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-[-0.04em] transition-colors duration-300 group-hover:text-secondary sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
                          {project.title}
                        </h3>
                      </div>

                      {/* Arrow */}
                      <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:-rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
                        <ArrowUpRight className="size-5" />
                      </div>
                    </div>

                    {/* =================================================
                        DESCRIPTION
                    ================================================== */}
                    <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                      {project.description}
                    </p>

                    {/* =================================================
                        STATS
                    ================================================== */}
                    <div className="mt-10 grid max-w-3xl grid-cols-3 border-y border-border">
                      {project.stats.map((stat, statIndex) => (
                        <div
                          key={`${stat.value}-${stat.label}`}
                          className={`py-5 ${
                            statIndex !== project.stats.length - 1
                              ? "border-r border-border"
                              : ""
                          }`}
                        >
                          <p className="text-2xl font-bold tracking-tight text-secondary sm:text-3xl">
                            {stat.value}
                          </p>

                          <p className="mt-1 max-w-[110px] text-[11px] leading-5 text-muted-foreground">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* =================================================
                        CHALLENGE / SOLUTION / RESULT
                    ================================================== */}
                    <div className="mt-10 grid gap-8 md:grid-cols-3">
                      <ProjectInsight
                        number="01"
                        title="Challenge"
                        text={project.challenge}
                      />

                      <ProjectInsight
                        number="02"
                        title="Solution"
                        text={project.solution}
                      />

                      <ProjectInsight
                        number="03"
                        title="Result"
                        text={project.result}
                      />
                    </div>

                    {/* =================================================
                        FOOTER
                    ================================================== */}
                    <div className="mt-10 flex flex-col gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-border bg-muted/30 px-3 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-300 group-hover:border-secondary/20"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <Link
                        href={`/our-work/${project.slug}`}
                        className="group/cta inline-flex w-fit shrink-0 items-center gap-3 border-b border-foreground pb-2 text-sm font-semibold transition-colors hover:border-secondary hover:text-secondary"
                      >
                        View Case Study

                        <ArrowRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* =====================================================
            EMPTY STATE
        ====================================================== */}
        {filteredProjects.length === 0 && (
          <div className="border-b border-border py-24 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-border">
              <Filter className="size-5 text-muted-foreground" />
            </div>

            <p className="mt-5 text-sm font-medium text-muted-foreground">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
    PROJECT INSIGHT
========================================================= */

type ProjectInsightProps = {
  number: string;
  title: string;
  text: string;
};

function ProjectInsight({
  number,
  title,
  text,
}: ProjectInsightProps) {
  return (
    <div className="group/insight">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold tracking-[0.16em] text-secondary">
          {number}
        </span>

        <span className="h-px w-6 bg-border transition-all duration-300 group-hover/insight:w-10 group-hover/insight:bg-secondary" />

        <h4 className="text-sm font-semibold">
          {title}
        </h4>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        {text}
      </p>
    </div>
  );
}