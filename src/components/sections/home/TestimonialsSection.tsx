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
    })
  );

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Background Glow */}
      <Container>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/5 blur-[120px]" />

          <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

          <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-secondary/5 blur-[120px]" />
        </div>

        <div className="container mx-auto  px-4">

          {/* Heading */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
           

            <h2
              className="
              mt-6
              text-4xl
              font-black
              tracking-tight
              text-foreground
              sm:text-5xl
              lg:text-6xl
            "
            >
              Trusted by
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text px-3 text-transparent">
                Clients Worldwide
              </span>
            </h2>

         
          </motion.div>

          {/* Carousel */}

          <Carousel
            plugins={[plugin.current]}
            opts={{
              loop: true,
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-6">

              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="
                  pl-6
                  basis-full
                "
                >
                  <TestimonialCard
                    testimonial={testimonial}
                  />
                </CarouselItem>
              ))}

            </CarouselContent>

            {/* Navigation */}

            <div className="mt-12 flex items-center justify-center gap-4">

              <CarouselPrevious
                className="
                static
                h-12
                w-12
                translate-y-0

                rounded-full

                border-primary/10

                bg-background

                text-foreground

                shadow-lg

                transition-all
                duration-300

                hover:border-secondary
                hover:bg-secondary
                hover:text-secondary-foreground
                hover:shadow-secondary/30
              "
              />

              <CarouselNext
                className="
                static
                h-12
                w-12
                translate-y-0

                rounded-full

                border-primary/10

                bg-background

                text-foreground

                shadow-lg

                transition-all
                duration-300

                hover:border-secondary
                hover:bg-secondary
                hover:text-secondary-foreground
                hover:shadow-secondary/30
              "
              />

            </div>

          </Carousel>

        </div>
      </Container>
    </section>
  );
}