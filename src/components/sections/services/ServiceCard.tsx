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
}

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({
  service,
}: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.35 }}
      className="
        group
        overflow-hidden
        rounded-[30px]
        border
        border-primary/10
        bg-background
        shadow-sm
        transition-all
        duration-500
        hover:border-secondary/40
        hover:shadow-2xl
        hover:shadow-secondary/10
      "
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          priority={false}
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-background/80
            via-background/10
            to-transparent
          "
        />

        {/* Glow */}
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
      </div>

      {/* Content */}
      <div className="flex min-h-[320px] flex-col p-7">
        {/* Title */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-secondary">
            {service.title}
          </h3>

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-secondary/10
              text-secondary
              transition-all
              duration-300
              group-hover:bg-secondary
              group-hover:text-secondary-foreground
            "
          >
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </div>

        {/* Description */}
        {/* <p className="mt-5 text-[15px] leading-7 text-muted-foreground">
          {service.description}
        </p> */}

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {service.technologies.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                border
                border-primary/10
                bg-secondary/10
                px-3
                py-1.5
                text-xs
                font-semibold
                tracking-wide
                text-secondary
                transition-all
                duration-300
                group-hover:border-secondary/30
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-8">
          <Link
            href={service.href}
            className="
              inline-flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-foreground
              transition-colors
              hover:text-secondary
            "
          >
            Learn More

            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}