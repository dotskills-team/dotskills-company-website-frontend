"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { services } from "../services/services.data";
import ServiceCard from "../services/ServiceCard";
import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow, useRise } from "@/components/shared/ai-ui";
import { CtaStrip } from "./HomeCtas";

const pad = (n: number) => String(n).padStart(2, "0");

const NAV_BTN =
  "static translate-y-0 size-10 rounded-full border border-secondary/20 bg-background text-foreground shadow-md shadow-secondary/5 transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-lg hover:shadow-secondary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-40 sm:size-11 lg:size-12";

export default function ServicesSection() {
  const rise = useRise();

  const plugin = useRef<ReturnType<typeof Autoplay> | null>(null);
  if (!plugin.current) {
    plugin.current = Autoplay({
      delay: 3800,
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
  const [count, setCount] = useState(services.length);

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

  const progress = count > 0 ? ((selected + 1) / count) * 100 : 0;

  return (
    <section
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24"
    >
      <AiBackground />

      <Container className="relative">
        {/* HEADER */}
        <motion.div
          {...rise()}
          className="mb-10 grid gap-6 sm:mb-12 lg:mb-9 lap:mb-11 desk:mb-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-9 lap:gap-11 desk:gap-14"
        >
          <div>
            <Eyebrow>Our Services</Eyebrow>
            <h2
              id="services-heading"
              className="mt-5 text-[2rem] font-black leading-[1.05] tracking-[-0.035em] text-foreground sm:text-4xl md:text-5xl lg:text-[2.4rem] xl:text-[2.6rem] lap:text-[3.1rem] desk:text-6xl"
            >
              Custom Software and Web Development{" "}
              <span className="ai-text-gradient">Services in Bangladesh</span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:pb-1.5">
            One team for planning, design, development and growth. Pick the
            service you need, or let us combine them.
          </p>
        </motion.div>

        {/* CAROUSEL */}
        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          opts={{ align: "start", loop: true }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 cursor-grab py-5 active:cursor-grabbing">
            {services.map((service, index) => (
              <CarouselItem
                key={index}
                className="basis-[88%] pl-4 min-[520px]:basis-[70%] sm:basis-1/2 xl:basis-1/3"
              >
                <motion.div {...rise((index % 3) * 0.08, 24)} className="h-full">
                  <ServiceCard service={service} />
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-4 flex items-center gap-4 sm:mt-6 sm:gap-6">
            <p className="shrink-0 font-mono text-sm tabular-nums" aria-live="polite">
              <span className="font-bold text-foreground">{pad(selected + 1)}</span>
              <span className="text-muted-foreground"> / {pad(count)}</span>
            </p>

            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-border" role="presentation">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[color:var(--ai-blue)] to-[color:var(--ai-violet)] transition-[width] duration-500 ease-out motion-reduce:transition-none"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <CarouselPrevious className={NAV_BTN} />
              <CarouselNext className={NAV_BTN} />
            </div>
          </div>
        </Carousel>

        <div className="mt-8 flex justify-end">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary sm:text-base"
          >
            See all services
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <CtaStrip
          text="Not sure which solution fits? Tell us your goal and we will recommend the right approach in a free 30-minute call."
          action="consult"
        />
      </Container>
    </section>
  );
}
