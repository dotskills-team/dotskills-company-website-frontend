
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { featuredProjects } from "../projects/projects.data";
import ProjectCard from "../projects/ProjectCard";
import { Container } from "@/components/shared/container";

export default function FeaturedProjectsSection() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border bg-muted/20 py-12 sm:py-14 lg:py-16">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Grid */}
        <div
          className="
            absolute inset-0 opacity-[0.018]
            [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
            [background-size:64px_64px]
          "
        />

        {/* Soft accents */}
        <div className="absolute left-1/2 top-[-180px] size-[320px] -translate-x-1/2 rounded-full bg-secondary/5 blur-[120px]" />

        <div className="absolute -bottom-40 -left-40 size-[300px] rounded-full bg-secondary/4 blur-[110px]" />
      </div>

      <Container>
        <div className="px-4 sm:px-6 lg:px-0">
          {/* =====================================================
              HEADER
          ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="
              flex
              flex-col
              gap-6

              lg:flex-row
              lg:items-end
              lg:justify-between
              lg:gap-10
            "
          >
            {/* Left */}
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-secondary sm:w-10" />

                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-secondary sm:text-xs">
                  Selected Work
                </p>
              </div>

              <h2
                className="
                  text-3xl
                  font-black
                  leading-[1]
                  tracking-[-0.04em]
                  text-foreground

                  sm:text-4xl
                  md:text-5xl
                  lg:text-[3.25rem]
                  xl:text-5xl
                "
              >
                Ideas turned into{" "}
                <span className="text-muted-foreground">
                  real products.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm lg:text-[15px]">
                A selection of digital products we have designed and built to
                solve real business problems, simplify complex workflows, and
                create lasting value.
              </p>
            </div>

            {/* Project Count */}
            <div className="hidden shrink-0 text-right lg:block">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Featured
              </span>

              <div className="mt-0.5 text-3xl font-black tracking-[-0.05em] text-foreground">
                {String(featuredProjects.length).padStart(2, "0")}
              </div>

              <span className="text-[10px] text-muted-foreground">
                Projects
              </span>
            </div>
          </motion.div>

          {/* =====================================================
              PROJECT GRID — 3 COLUMNS
          ===================================================== */}
          <div
            className="
              mt-10
              grid
              grid-cols-1
              gap-7
              border-t
              border-border
              pt-7

              sm:mt-12
              sm:grid-cols-2
              sm:gap-7
              sm:pt-8

              lg:grid-cols-3
              lg:gap-6
              lg:gap-y-9

              xl:gap-8
              xl:gap-y-10
            "
          >
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                  ease: "easeOut",
                }}
                className="group relative min-w-0"
              >
                {/* Background Number */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-1
                    -top-5
                    select-none
                    text-[70px]
                    font-black
                    leading-none
                    tracking-[-0.08em]
                    text-muted-foreground/[0.035]
                    transition-colors
                    duration-500
                    group-hover:text-secondary/[0.07]

                    sm:text-[80px]
                    lg:text-[90px]
                    xl:text-[105px]
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Project Label */}
                <div className="relative z-10 mb-3 flex items-center gap-2">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="h-px w-5 bg-border transition-colors group-hover:bg-secondary" />

                  <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:text-[9px]">
                    Featured Project
                  </span>
                </div>

                {/* Project Card */}
                <div
                  className="
                    relative
                    z-10
                    overflow-hidden
                    rounded-xl
                    border
                    border-border
                    bg-background
                    transition-all
                    duration-400

                    group-hover:-translate-y-1
                    group-hover:border-secondary/30
                    group-hover:shadow-lg
                    group-hover:shadow-secondary/5

                    sm:rounded-2xl
                  "
                >
                  <ProjectCard project={project} />
                </div>

                {/* Bottom Meta */}
                <div
                  className="
                    relative
                    z-10
                    mt-3
                    flex
                    items-center
                    justify-between
                    border-b
                    border-border
                    pb-3

                    sm:mt-4
                    sm:pb-4
                  "
                >
                  <p className="text-[10px] text-muted-foreground sm:text-[11px]">
                    Project {String(index + 1).padStart(2, "0")}
                  </p>

                  <div
                    className="
                      flex
                      size-7
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-border
                      transition-all
                      duration-300

                      group-hover:-rotate-45
                      group-hover:border-secondary
                      group-hover:bg-secondary
                      group-hover:text-secondary-foreground

                      sm:size-8
                    "
                  >
                    <ArrowUpRight className="size-3.5" />
                  </div>
                </div>

                {/* Hover Accent */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-px
                    w-0
                    bg-secondary
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </motion.article>
            ))}
          </div>

          {/* =====================================================
              FOOTER
          ===================================================== */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="
              mt-8
              flex
              flex-col
              gap-4

              sm:mt-10
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <p className="max-w-xl text-[11px] leading-5 text-muted-foreground sm:text-xs">
              Every project begins with a challenge. We turn that challenge
              into a thoughtful, scalable digital experience.
            </p>

            <a
              href="/our-work"
              className="
                group
                inline-flex
                w-fit
                shrink-0
                items-center
                gap-2
                border-b
                border-foreground
                pb-1
                text-xs
                font-semibold
                text-foreground
                transition-colors
                hover:border-secondary
                hover:text-secondary
              "
            >
              View all projects

              <ArrowUpRight
                className="
                  size-3.5
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

