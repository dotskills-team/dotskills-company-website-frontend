"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import { testimonials } from "../testimonials/testimonials.data";
import TestimonialCard from "../testimonials/TestimonialCard";
import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";
import { CtaStrip } from "./HomeCtas";

const pad = (n: number) => String(n).padStart(2, "0");

const NAV_BTN =
  "static m-0 size-9 translate-y-0 rounded-full border-border bg-background text-foreground shadow-sm transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:size-10 lg:size-11";

export default function TestimonialsSection() {
  const rise = useRise();

  const plugin = useRef<ReturnType<typeof Autoplay> | null>(null);
  if (!plugin.current) {
    plugin.current = Autoplay({
      delay: 5500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      playOnInit:
        typeof window === "undefined"
          ? true
          : !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }

  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(testimonials.length);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      setCount(api.scrollSnapList().length);
      setSelected(api.selectedScrollSnap());
    };
    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-20 md:py-24 lg:py-28">
      <AiBackground />

      <Container>
        {/* HEADER */}
        <motion.div
          {...rise()}
          className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-12 lg:mb-14"
        >
          <Eyebrow>Client Stories</Eyebrow>

          <h2 className="mx-auto mt-5 max-w-[900px] text-[clamp(2rem,5vw,4rem)] font-black leading-[1.05] tracking-[-0.045em] text-foreground">
            What Our <span className="ai-text-gradient">Clients Say</span>
          </h2>

          <div className="ai-hairline mx-auto mt-6 w-24 sm:w-32" />
        </motion.div>

        {/* CAROUSEL */}
        <motion.div {...rise(0.1, 22)} className="w-full min-w-0">
          <Carousel
            setApi={setApi}
            plugins={[plugin.current]}
            opts={{ loop: true, align: "start" }}
            className="w-full min-w-0"
          >
            <CarouselContent className="-ml-3 py-4 min-[375px]:-ml-4 sm:-ml-5 lg:-ml-6">
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="min-w-0 basis-full pl-3 min-[375px]:pl-4 sm:pl-5 lg:pl-6"
                >
                  <div className="h-full min-w-0">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* controls: counter · dots · arrows */}
            <div className="mt-4 flex items-center justify-between gap-4 sm:mt-6">
              <p className="shrink-0 font-mono text-sm tabular-nums" aria-live="polite">
                <span className="font-bold text-foreground">{pad(selected + 1)}</span>
                <span className="text-muted-foreground"> / {pad(count)}</span>
              </p>

              <div className="flex min-w-0 flex-wrap items-center justify-center gap-2">
                {Array.from({ length: count }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === selected}
                    onClick={() => api?.scrollTo(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === selected
                        ? "w-8 bg-gradient-to-r from-[color:var(--ai-blue)] to-[color:var(--ai-violet)]"
                        : "w-1.5 bg-border hover:bg-secondary/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <CarouselPrevious className={NAV_BTN} />
                <CarouselNext className={NAV_BTN} />
              </div>
            </div>
          </Carousel>
        </motion.div>

        <CtaStrip text="Join the businesses growing with DotSkills." action="consult" />

        {/* BOTTOM META */}
        <motion.div
          {...rise(0.15, 10)}
          className="mt-8 flex w-full flex-col items-center justify-between gap-3 border-t border-border pt-5 sm:mt-10 sm:flex-row sm:gap-5 sm:pt-6 lg:mt-12"
        >
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[color:var(--ai-blue)]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Trusted partnerships
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Experience / 001
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
