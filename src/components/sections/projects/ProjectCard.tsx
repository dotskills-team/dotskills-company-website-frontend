"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export interface Project {
  title: string;
  image: string;
  description: string;
  href: string;
  tags: string[];
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
   <motion.article
  whileHover={{
    y: -10,
    scale: 1.01,
  }}
  transition={{
    duration: 0.35,
  }}
  className="
    group
    relative
    overflow-hidden
    rounded-[32px]

    border
    border-primary/10

    bg-card

    hover:border-secondary/40
    hover:shadow-[0_30px_80px_rgba(0,0,0,.15)]

    transition-all
    duration-500
  "
>
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
      <Image
  src={project.image}
  alt={project.title}
  fill
  className="
    object-cover
    transition-transform
    duration-700
    group-hover:scale-110
    group-hover:rotate-[1deg]
  "
/>

        <div
  className="
    absolute
    inset-0
    bg-gradient-to-t
    from-black/70
    via-black/20
    to-transparent
"
/>

<div
  className="
    absolute
    inset-0
    bg-secondary/10
    opacity-0
    transition-opacity
    duration-500
    group-hover:opacity-100
"
/>

        {/* Brand Glow */}
        <div
          className="
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
            bg-secondary/10
          "
        />

      {/* Content */}
<div className="absolute inset-0 flex items-end p-6">
  <motion.div
    initial={false}
    whileHover={{}}
    className="
      w-full
      rounded-[28px]
      border
      border-white/10
      bg-background/80
      backdrop-blur-xl
      p-6

      translate-y-[68%]
      transition-all
      duration-500

      group-hover:translate-y-0
    "
  >
    {/* Top */}
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-2xl font-bold text-foreground">
          {project.title}
        </h3>

        <p
          className="
            mt-3
            text-sm
            leading-7
            text-muted-foreground

            opacity-0
            translate-y-3

            transition-all
            duration-500
            delay-100

            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          {project.description}
        </p>
      </div>

      <Link
        href={project.href}
        className="
          flex
          h-12
          w-12
          shrink-0
          items-center
          justify-center
          rounded-full

          bg-secondary
          text-secondary-foreground

          transition-all
          duration-300

          hover:scale-105
        "
      >
        <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
      </Link>
    </div>

    {/* Tags */}
    <div className="mt-6 flex flex-wrap gap-2">
      {project.tags.map((tag, index) => (
        <span
          key={tag}
          style={{
            transitionDelay: `${150 + index * 70}ms`,
          }}
          className="
            rounded-full
            border
            border-secondary/20
            bg-secondary/10

            px-4
            py-2

            text-xs
            font-semibold

            text-secondary

            opacity-0
            translate-y-2

            transition-all
            duration-500

            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
</div>
      </div>
    </motion.article>
  );
}