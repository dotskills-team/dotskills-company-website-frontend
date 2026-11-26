"use client";

import { motion, type Variants } from "framer-motion";
import { Container } from "@/components/shared/container";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const line: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function BlogPageHero({ postCount }: { postCount: number }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-secondary/10 blur-[140px]" />
        <div className="absolute right-0 top-0 h-105 w-105 rounded-full bg-secondary/5 blur-[180px]" />
      </div>

      <Container className="relative py-20 lg:py-16 lap:py-20 desk:py-28">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.span variants={line} className="text-sm font-semibold text-secondary">
            {postCount}+ articles from our team
          </motion.span>

          <motion.h1
            variants={line}
            className="mt-4 text-4xl font-black leading-[1.09] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[2.6rem] lap:text-[3.1rem] desk:text-6xl"
          >
            Notes on building
            <span className="mt-1 block bg-linear-to-r from-secondary to-primary bg-clip-text text-transparent">
              better software
            </span>
          </motion.h1>

          <motion.p
            variants={line}
            className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          >
            Engineering write-ups, product thinking, and lessons from ERP,
            SaaS, and AI projects we&apos;ve shipped for real businesses.
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
