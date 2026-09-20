
"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { testimonials } from "../testimonials/testimonials.data";
import TestimonialCard from "../testimonials/TestimonialCard";
import { Container } from "@/components/shared/container";

export default function TestimonialsSection() {
  const plugin = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Center Glow */}
        <div
          className="
            absolute
            left-1/2
            top-0
            h-[280px]
            w-[280px]
            -translate-x-1/2
            rounded-full
            bg-secondary/5
            blur-[80px]

            sm:h-[360px]
            sm:w-[360px]
            sm:blur-[95px]

            md:h-[420px]
            md:w-[420px]

            lg:h-[480px]
            lg:w-[480px]
            lg:blur-[110px]

            xl:h-[520px]
            xl:w-[520px]
            xl:blur-[120px]
          "
        />

        {/* Left Glow */}
        <div
          className="
            absolute
            -bottom-24
            -left-32
            h-56
            w-56
            rounded-full
            bg-primary/5
            blur-[80px]

            sm:h-64
            sm:w-64

            md:h-72
            md:w-72

            lg:-left-28
            lg:h-80
            lg:w-80
            lg:blur-[110px]
          "
        />

        {/* Right Glow */}
        <div
          className="
            absolute
            -right-32
            top-1/3
            h-56
            w-56
            rounded-full
            bg-secondary/5
            blur-[80px]

            sm:h-64
            sm:w-64

            md:h-72
            md:w-72

            lg:-right-28
            lg:h-80
            lg:w-80
            lg:blur-[110px]
          "
        />

        {/* Subtle Grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.018]
            [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
            [background-size:56px_56px]

            sm:[background-size:64px_64px]
          "
        />
      </div>

      <Container>
        {/* =======================================================
            HEADER
        ======================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="
            mx-auto
            mb-10
            w-full
            max-w-3xl
            text-center

            sm:mb-12

            md:mb-14

            lg:mb-16
          "
        >
          {/* Eyebrow */}
          <div className="mb-4 flex items-center justify-center gap-2.5 sm:mb-5 sm:gap-3">
            <span className="h-px w-6 shrink-0 bg-secondary sm:w-10 lg:w-12" />

            <span
              className="
                whitespace-nowrap
                text-[9px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-secondary

                sm:text-[10px]
                sm:tracking-[0.24em]

                lg:text-[11px]
                lg:tracking-[0.28em]
              "
            >
              Client Stories
            </span>

            <span className="h-px w-6 shrink-0 bg-secondary sm:w-10 lg:w-12" />
          </div>

          {/* Heading */}
          <h2
            className="
              mx-auto
              max-w-[900px]
              text-[clamp(2rem,5vw,4.25rem)]
              font-black
              leading-[1.05]
              tracking-[-0.045em]
              text-foreground
            "
          >
            Trusted by{" "}
            <span
              className="
                bg-gradient-to-r
                from-secondary
                to-primary
                bg-clip-text
                text-transparent
              "
            >
              Clients Worldwide
            </span>
          </h2>

          {/* Divider */}
          <div className="mx-auto mt-5 h-px w-12 bg-border sm:mt-6 sm:w-16 lg:w-20" />
        </motion.div>

        {/* =======================================================
            CAROUSEL
        ======================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
            ease: "easeOut",
          }}
          className="w-full min-w-0"
        >
          <Carousel
            plugins={[plugin.current]}
            opts={{
              loop: true,
              align: "start",
            }}
            className="w-full min-w-0"
          >
            {/* =================================================
                CAROUSEL TOOLBAR
            ================================================= */}
            <div
              className="
                mb-5
                flex
                w-full
                min-w-0
                items-center
                justify-between
                gap-4

                sm:mb-6

                md:mb-7

                lg:mb-8
              "
            >
              {/* Label */}
              <div className="flex min-w-0 items-center gap-2">
                <span className="size-1.5 shrink-0 rounded-full bg-secondary" />

                <span
                  className="
                    truncate
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-[0.16em]
                    text-muted-foreground

                    min-[375px]:text-[9px]

                    sm:text-[10px]
                    sm:tracking-[0.2em]

                    lg:tracking-[0.24em]
                  "
                >
                  What our clients say
                </span>
              </div>

              {/* Navigation */}
              <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:gap-3">
                <CarouselPrevious
                  className="
                    static
                    m-0
                    size-9
                    translate-y-0
                    rounded-full
                    border-border
                    bg-background
                    text-foreground
                    shadow-sm
                    transition-all
                    duration-300

                    hover:-translate-x-0.5
                    hover:border-secondary
                    hover:bg-secondary
                    hover:text-secondary-foreground
                    hover:shadow-md

                    sm:size-10

                    lg:size-11

                    xl:size-12
                  "
                />

                <CarouselNext
                  className="
                    static
                    m-0
                    size-9
                    translate-y-0
                    rounded-full
                    border-border
                    bg-background
                    text-foreground
                    shadow-sm
                    transition-all
                    duration-300

                    hover:translate-x-0.5
                    hover:border-secondary
                    hover:bg-secondary
                    hover:text-secondary-foreground
                    hover:shadow-md

                    sm:size-10

                    lg:size-11

                    xl:size-12
                  "
                />
              </div>
            </div>

            {/* =================================================
                CAROUSEL CONTENT
            ================================================= */}
            <CarouselContent
              className="
                -ml-3

                min-[375px]:-ml-4

                sm:-ml-5

                lg:-ml-6
              "
            >
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="
                    min-w-0
                    basis-full
                    pl-3

                    min-[375px]:pl-4

                    sm:pl-5

                    lg:pl-6
                  "
                >
                  <div className="h-full min-w-0">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </motion.div>

        {/* =======================================================
            BOTTOM META
        ======================================================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="
            mt-8
            flex
            w-full
            flex-col
            items-center
            justify-between
            gap-3
            border-t
            border-border
            pt-5

            sm:mt-10
            sm:flex-row
            sm:gap-5
            sm:pt-6

            lg:mt-12
            lg:pt-7
          "
        >
          {/* Left */}
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-secondary" />

            <p
              className="
                whitespace-nowrap
                text-[8px]
                font-medium
                uppercase
                tracking-[0.14em]
                text-muted-foreground

                sm:text-[9px]
                sm:tracking-[0.18em]

                lg:text-[10px]
              "
            >
              Trusted partnerships
            </p>
          </div>

          {/* Right */}
          <p
            className="
              whitespace-nowrap
              font-mono
              text-[8px]
              uppercase
              tracking-[0.12em]
              text-muted-foreground

              sm:text-[9px]
              sm:tracking-[0.16em]

              lg:text-[10px]
            "
          >
            Experience / 001
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

