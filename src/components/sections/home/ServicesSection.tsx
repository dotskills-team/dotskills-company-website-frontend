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
// import { services } from "../services/services.data";
// import ServiceCard from "../services/ServiceCard";

// import ServiceCard from "./ServiceCard";
// import { services } from "./services.data";

export default function ServicesSection() {
  const plugin = useRef(
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >


          <h2 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl ">
            Services at
            <span className="mt-2 px-2 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              a glance.
            </span>
          </h2>


        </motion.div>

        {/* Slider */}
        <div className="relative">
          {/* Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />

          <Carousel
            plugins={[plugin.current]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full px-2 md:px-4"
          >
              {/* Navigation */}
            <div className="mb-8 flex items-center justify-end gap-4">
              <CarouselPrevious
                className="
                  static
                  translate-y-0
                  h-12
                  w-12
                  rounded-full
                  border-primary/10
                  bg-background
                  text-foreground
                  shadow-md
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary
                  hover:text-secondary-foreground
                  hover:shadow-secondary/20
                "
              />

              <CarouselNext
                className="
                  static
                  translate-y-0
                  h-12
                  w-12
                  rounded-full
                  border-primary/10
                  bg-background
                  text-foreground
                  shadow-md
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary
                  hover:text-secondary-foreground
                  hover:shadow-secondary/20
                "
              />
            </div>
            <CarouselContent className="-ml-4 cursor-grab active:cursor-grabbing">
              {services.map((service, index) => (
                <CarouselItem
                  key={index}
                  className="
        pl-4
        basis-full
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