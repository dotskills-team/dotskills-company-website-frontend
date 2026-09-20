"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { featuredProjects } from "../projects/projects.data";
import ProjectCard from "../projects/ProjectCard";
import { Container } from "@/components/shared/container";

export default function FeaturedProjectsSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-muted/20 py-24 sm:py-28 lg:py-36">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Subtle grid */}
        <div
          className="
            absolute inset-0 opacity-[0.025]
            [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
            [background-size:72px_72px]
          "
        />

        {/* Soft accent */}
        <div className="absolute left-1/2 top-0 size-[420px] -translate-x-1/2 rounded-full bg-secondary/5 blur-[140px]" />

        <div className="absolute -bottom-32 -left-32 size-[360px] rounded-full bg-secondary/5 blur-[130px]" />
      </div>

      <Container>
        <div className="px-4 sm:px-6 lg:px-0">
          {/* =====================================================
              HEADER
          ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"
          >
            {/* Left */}
            <div className="max-w-4xl">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-secondary sm:w-14" />

                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-xs">
                  Selected Work
                </p>
              </div>

              <h2
                className="
                  text-4xl
                  font-black
                  leading-[0.95]
                  tracking-[-0.045em]
                  text-foreground

                  sm:text-5xl
                  md:text-6xl
                  lg:text-7xl
                "
              >
                Ideas turned into
                <span className="block text-muted-foreground">
                  real products.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base lg:text-lg">
                A selection of digital products we have designed and built to
                solve real business problems, simplify complex workflows, and
                create lasting value.
              </p>
            </div>

            {/* Right */}
            <div className="hidden lg:flex lg:flex-col lg:items-end">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Featured
              </span>

              <span className="mt-1 text-5xl font-black tracking-[-0.05em] text-foreground">
                {String(featuredProjects.length).padStart(2, "0")}
              </span>

              <span className="mt-1 text-xs text-muted-foreground">
                Projects
              </span>
            </div>
          </motion.div>

          {/* =====================================================
              PROJECT LIST
          ===================================================== */}
          {/* =====================================================
    PROJECT GRID — 2 PER ROW
===================================================== */}
          <div className="mt-16 grid gap-x-6 gap-y-10 border-t border-border pt-10 sm:mt-20 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:gap-x-10 lg:gap-y-14">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.08,
                  ease: "easeOut",
                }}
                className="group relative min-w-0"
              >
                {/* Large Background Number */}
                <div
                  className="
          pointer-events-none
          absolute
          -right-2
          -top-8
          select-none
          text-[100px]
          font-black
          leading-none
          tracking-[-0.08em]
          text-muted-foreground/[0.035]
          transition-all
          duration-700
          group-hover:text-secondary/[0.08]

          sm:text-[130px]
          lg:text-[150px]
        "
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Project Number */}
                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="text-xs font-bold tracking-[0.18em] text-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="h-px w-8 bg-border transition-colors duration-500 group-hover:bg-secondary" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Featured Project
                  </span>
                </div>

                {/* Project */}
                <div
                  className="
          relative
          z-10
          overflow-hidden
          rounded-[1.5rem]
          border
          border-border
          bg-background
          transition-all
          duration-500

          group-hover:-translate-y-1
          group-hover:border-secondary/30
          group-hover:shadow-2xl
          group-hover:shadow-secondary/5

          sm:rounded-[2rem]
        "
                >
                  <ProjectCard project={project} />
                </div>

                {/* Bottom Meta */}
                <div className="relative z-10 mt-5 flex items-center justify-between border-b border-border pb-5">
                  <p className="text-xs text-muted-foreground">
                    Project {String(index + 1).padStart(2, "0")}
                  </p>

                  <div
                    className="
            flex
            size-9
            items-center
            justify-center
            rounded-full
            border
            border-border
            transition-all
            duration-500

            group-hover:-rotate-45
            group-hover:border-secondary
            group-hover:bg-secondary
            group-hover:text-secondary-foreground
          "
                  >
                    <ArrowUpRight className="size-4" />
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
          duration-700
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
            transition={{ duration: 0.6 }}
            className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Every project begins with a challenge. We turn that challenge
              into a thoughtful, scalable digital experience.
            </p>

            <a
              href="/our-work"
              className="
                group
                inline-flex
                w-fit
                items-center
                gap-3
                border-b
                border-foreground
                pb-2
                text-sm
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
                  size-4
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