
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Globe,
  Quote,
  Star,
} from "lucide-react";

import type {
  TestimonialGroup,
  TestimonialClient,
} from "./testimonials.data";

interface TestimonialCardProps {
  testimonial: TestimonialGroup;
}

export default function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  const left = testimonial.clients[0];
  const right = testimonial.clients[1];

  const renderStars = (rating: number) =>
    Array.from({ length: rating }).map((_, index) => (
      <Star
        key={index}
        className="size-4 fill-secondary text-secondary sm:size-5"
      />
    ));

  const renderPerson = (
    person: TestimonialClient,
    isLast = false,
  ) => (
    <div
      className={`
        grid
        min-w-0
        grid-cols-1

        sm:grid-cols-[190px_minmax(0,1fr)]

        lg:grid-cols-[220px_minmax(0,1fr)]

        xl:grid-cols-[280px_minmax(0,1fr)]

        ${
          !isLast
            ? "border-b border-primary/10 xl:border-b-0 xl:border-r"
            : ""
        }
      `}
    >
      {/* =====================================================
          IMAGE
      ===================================================== */}
      <div
        className="
          relative
          min-w-0
          overflow-hidden

          aspect-[16/10]

          sm:aspect-auto
          sm:min-h-[390px]

          lg:min-h-[400px]

          xl:min-h-[440px]
        "
      >
        {person.image ? (
        <Image
          src={person.image}
          alt={person.name}
          fill
          sizes="
            (max-width: 639px) 100vw,
            (max-width: 1279px) 190px,
            280px
          "
          className="
            object-cover
            object-center
            transition-transform
            duration-700
            group-hover:scale-[1.04]
          "
        />
        ) : (
          <div className="relative flex size-full min-h-[inherit] items-center justify-center overflow-hidden bg-gradient-to-br from-[color:var(--ai-blue)]/10 via-background to-[color:var(--ai-violet)]/12 py-12 sm:absolute sm:inset-0">
            {/* Concentric rings */}
            <span aria-hidden className="absolute size-56 rounded-full border border-secondary/10" />
            <span aria-hidden className="absolute size-40 rounded-full border border-secondary/15" />
            <span className="relative flex size-24 items-center justify-center rounded-full bg-background text-3xl font-bold tracking-tight text-secondary shadow-[0_20px_50px_-20px] shadow-secondary/40 ring-1 ring-secondary/15 sm:size-28 sm:text-4xl">
              {person.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
            </span>
          </div>
        )}

        {/* Image overlay (photos only) */}
        {person.image && (
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/35
              via-black/5
              to-transparent
            "
          />
        )}

        {/* Hover overlay */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-secondary/10
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div
        className="
          flex
          min-w-0
          flex-col

          p-5

          min-[375px]:p-6

          sm:p-6

          md:p-7

          lg:p-7

          xl:p-8
        "
      >
        {/* =================================================
            TOP META
        ================================================= */}
        <div
          className="
            flex
            min-w-0
            flex-wrap
            items-center
            justify-between
            gap-2.5
          "
        >
          {/* Company */}
          {person.company && (<div
            className="
              inline-flex
              min-w-0
              max-w-full
              items-center
              gap-1.5

              rounded-full
              border
              border-primary/10
              bg-secondary/10

              px-2.5
              py-1.5

              sm:px-3
              sm:py-2
            "
          >
            <Building2 className="size-3.5 shrink-0 text-secondary" />

            <span
              className="
                truncate
                text-[10px]
                font-medium
                text-secondary

                sm:text-xs
              "
            >
              {person.company}
            </span>
          </div>)}

          {/* Country */}
          <div
            className="
              inline-flex
              min-w-0
              max-w-full
              items-center
              gap-1.5

              rounded-full
              border
              border-primary/10
              bg-secondary/10

              px-2.5
              py-1.5

              sm:px-3
              sm:py-2
            "
          >
            <Globe className="size-3.5 shrink-0 text-secondary" />

            <span
              className="
                truncate
                text-[10px]
                font-medium
                text-secondary

                sm:text-xs
              "
            >
              {person.designation}, {person.country}
            </span>
          </div>
        </div>

        {/* =================================================
            RATING
        ================================================= */}
        <div className="mt-5 flex items-center gap-1 sm:mt-6">
          {renderStars(person.rating)}
          <span className="sr-only">{person.rating} out of 5 stars</span>
        </div>

        {/* =================================================
            QUOTE ICON
        ================================================= */}
        <div
          className="
            mt-5
            flex
            size-9
            shrink-0
            items-center
            justify-center

            rounded-xl
            bg-secondary/10
            text-secondary

            sm:mt-6
            sm:size-10
            sm:rounded-2xl
          "
        >
          <Quote className="size-5 sm:size-6" />
        </div>

        {/* =================================================
            REVIEW
        ================================================= */}
        <p
          className="
            mt-4
            min-w-0

            text-[13px]
            leading-[1.7]
            text-muted-foreground

            sm:text-sm
            sm:leading-6

            lg:text-[14px]
          "
        >
          {person.review}
        </p>

        {/* =================================================
            BOTTOM
        ================================================= */}
        <div className="mt-7 pt-5 sm:mt-auto sm:pt-8">
          <div
            className="
              border-t
              border-primary/10
              pt-5

              sm:pt-6
            "
          >
            <div
              className="
                flex
                min-w-0
                flex-col
                gap-5

                sm:gap-6
              "
            >
              {/* Client information */}
              <div className="min-w-0">
                <h3
                  className="
                    break-words
                    text-xl
                    font-bold
                    tracking-tight
                    text-foreground

                    sm:text-2xl
                  "
                >
                  {person.name}
                </h3>

                <p
                  className="
                    mt-1.5
                    flex
                    flex-wrap
                    items-center
                    gap-x-2
                    gap-y-1

                    text-sm
                    leading-6
                    text-muted-foreground

                    sm:mt-2
                    sm:text-base
                  "
                >
                  <span>{person.designation}, {person.country}</span>

                  {person.company && (
                    <>
                      <span className="text-primary/40">•</span>
                      <span className="font-semibold text-secondary">{person.company}</span>
                    </>
                  )}
                </p>
              </div>

              {/* CTA */}
              {person.projectUrl !== "#" && (<Link
                href={person.projectUrl}
                className="
                  group/button
                  inline-flex
                  w-fit
                  max-w-full
                  shrink-0
                  items-center
                  gap-2.5

                  rounded-full
                  bg-secondary

                  px-4
                  py-2

                  text-sm
                  font-semibold
                  text-secondary-foreground

                  shadow-lg
                  shadow-secondary/20

                  transition-all
                  duration-300

                  hover:scale-[1.02]
                  hover:shadow-secondary/40

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-secondary
                  focus-visible:ring-offset-2
                "
              >
                <span>View Project</span>

                <span
                  className="
                    flex
                    size-5
                    shrink-0
                    items-center
                    justify-center

                    rounded-full
                    bg-white/20

                    transition-transform
                    duration-300

                    group-hover/button:rotate-45
                  "
                >
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35 }}
      className="
        group
        w-full
        min-w-0
        overflow-hidden

        rounded-2xl
        border
        border-primary/10

        bg-card
        shadow-sm

        transition-all
        duration-500

        hover:border-secondary/30
        hover:shadow-2xl
        hover:shadow-secondary/10

        sm:rounded-3xl

        xl:rounded-[36px]
      "
    >
      {/* =====================================================
          RESPONSIVE LAYOUT

          Mobile:
          Person 1
          Person 2

          Tablet / 1024 / 1040:
          Person 1
          Person 2

          XL+:
          Person 1 | Person 2
      ===================================================== */}
      <div className="grid w-full min-w-0 grid-cols-1 xl:grid-cols-2">
        {/* Left Testimonial */}
        {renderPerson(left)}

        {/* Right Testimonial */}
        {renderPerson(right, true)}
      </div>
    </motion.article>
  );
}

