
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
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-secondary/5 blur-[110px]" />

        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-[100px]" />

        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-secondary/5 blur-[100px]" />
      </div>

      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Services at
            <span className="ml-2 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              a glance.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            From strategy and design to development and growth, we create
            digital experiences that help businesses move forward with
            confidence.
          </p>
        </motion.div>

        {/* Slider */}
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
                  border-border/70
                  bg-background
                  text-foreground
                  shadow-sm
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary
                  hover:text-secondary-foreground
                  hover:shadow-md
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
                  border-border/70
                  bg-background
                  text-foreground
                  shadow-sm
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary
                  hover:text-secondary-foreground
                  hover:shadow-md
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
                  <ServiceCard service={service} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </Container>
    </section>
  );
}

