
"use client";

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { services } from "../services/services.data";
import ServiceCard from "../services/ServiceCard";
import { Container } from "@/components/shared/container";

export default function ServicesSection() {
  const plugin = useRef(
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* ================= BACKGROUND ================= */}
      
      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Main blue gradient */}
        <div
          className="
      absolute inset-0
      bg-gradient-to-b
      from-secondary/[0.10]
      via-secondary/[0.035]
      to-background
    "
        />

        {/* Blue grid */}
        <div
          className="
      absolute inset-0
      opacity-[0.045]
      text-secondary
      [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
      [background-size:52px_52px]
    "
        />

        {/* Large top blue glow */}
        <div
          className="
      absolute
      left-1/2
      top-[-220px]
      h-[600px]
      w-[600px]
      -translate-x-1/2
      rounded-full
      bg-secondary/15
      blur-[130px]
    "
        />

        {/* Left blue glow */}
        <div
          className="
      absolute
      -left-40
      top-1/3
      h-[450px]
      w-[450px]
      rounded-full
      bg-secondary/10
      blur-[120px]
    "
        />

        {/* Right blue glow */}
        <div
          className="
      absolute
      -right-40
      bottom-0
      h-[450px]
      w-[450px]
      rounded-full
      bg-secondary/12
      blur-[120px]
    "
        />

        {/* Decorative blue dots */}
        <div className="absolute left-[8%] top-24 h-2 w-2 rounded-full bg-secondary/50" />

        <div className="absolute right-[12%] top-40 h-3 w-3 rounded-full bg-secondary/40" />

        <div className="absolute bottom-24 left-[15%] h-2 w-2 rounded-full bg-secondary/40" />
      </div>


      <Container>
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-4xl text-center sm:mb-14 lg:mb-16"
        >
          {/* Eyebrow */}
          <div className="mb-5 flex justify-center">
            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-secondary/20
                bg-secondary/5
                px-4
                py-1.5
                text-xs
                font-semibold
                text-secondary
                shadow-sm
              "
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary/50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>

              What We Do
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-black tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Everything you need to{" "}
            <span
              className="
                bg-gradient-to-r
                from-secondary
                via-blue-500
                to-primary
                bg-clip-text
                text-transparent
              "
            >
              grow digitally.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            From strategy and design to development and growth, we create
            digital experiences that help businesses move forward with
            confidence.
          </p>
        </motion.div>

        {/* ================= CAROUSEL ================= */}
        <div className="relative">
          <Carousel
            plugins={[plugin.current]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            {/* Navigation */}
            <div className="mb-7 flex items-center justify-end gap-2.5 sm:mb-8 sm:gap-3">
              <CarouselPrevious
                className="
                  static
                  translate-y-0
                  h-10
                  w-10
                  rounded-full
                  border
                  border-secondary/15
                  bg-background/80
                  text-foreground
                  shadow-lg
                  shadow-secondary/5
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary
                  hover:text-secondary-foreground
                  hover:shadow-xl
                  hover:shadow-secondary/20
                  sm:h-11
                  sm:w-11
                  lg:h-12
                  lg:w-12
                "
              />

              <CarouselNext
                className="
                  static
                  translate-y-0
                  h-10
                  w-10
                  rounded-full
                  border
                  border-secondary/15
                  bg-background/80
                  text-foreground
                  shadow-lg
                  shadow-secondary/5
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary
                  hover:text-secondary-foreground
                  hover:shadow-xl
                  hover:shadow-secondary/20
                  sm:h-11
                  sm:w-11
                  lg:h-12
                  lg:w-12
                "
              />
            </div>

            {/* Cards */}
            <CarouselContent className="-ml-4 cursor-grab active:cursor-grabbing">
              {services.map((service, index) => (
                <CarouselItem
                  key={index}
                  className="
                    basis-full
                    pl-4
                    sm:basis-1/2
                    xl:basis-1/3
                  "
                >
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="h-full"
                  >
                    <ServiceCard service={service} />
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* ================= BOTTOM ACCENT ================= */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-14 h-px max-w-5xl bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
        />
      </Container>
    </section>
  );
}

