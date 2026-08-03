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


import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BlogHeader from "./BlogHeader";
import { blogs } from "./blog.data";
import BlogCard from "./BlogCard";
import { Container } from "@/components/shared/container";

export default function BlogSection() {
    const plugin = useRef(
        Autoplay({
            delay: 4000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
        })
    );

    return (
        <section className="relative overflow-hidden py-20 lg:py-28">
            {/* ================================================= */}
            {/* Background Glow */}
            {/* ================================================= */}

            <div className="absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/5 blur-3xl" />

                <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

                <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" />
            </div>

            <Container>
                {/* ================================================= */}
                {/* Header */}
                <BlogHeader />
                {/* ================================================= */}



                {/* ================================================= */}
                {/* Slider */}
                {/* ================================================= */}

                <div className="relative">
                    {/* Fade */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20  to-transparent" />
                    {/* <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20  to-transparent" /> */}

                    <Carousel
                        plugins={[plugin.current]}
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        className="w-full px-2 md:px-4"
                    >
                        {/* Header + Navigation */}
                        <div className="mb-10 flex items-end justify-end">


                            <div className="hidden lg:flex items-center gap-4">
                                <CarouselPrevious
                                    className="
                                static
                                translate-y-0
                                h-12
                                w-12
                                rounded-full
                                border-primary/10
                                bg-background
                                shadow-md
                                transition-all
                                duration-300
                                hover:border-secondary
                                hover:bg-secondary
                                hover:text-secondary-foreground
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
                                    shadow-md
                                    transition-all
                                    duration-300
                                    hover:border-secondary
                                    hover:bg-secondary
                                    hover:text-secondary-foreground
                                "
                                />
                            </div>
                        </div>

                        {/* Cards */}
                        <CarouselContent className="-ml-4 cursor-grab active:cursor-grabbing">
                            {blogs.map((blog) => (
                                <CarouselItem
                                    key={blog.id}
                                    className="
            pl-4
            basis-full
            md:basis-1/2
            xl:basis-1/3
          "
                                >
                                    <BlogCard blog={blog} />
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                        {/* Bottom */}
                        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-[2px] w-16 rounded-full bg-secondary" />

                                <p className="text-sm text-muted-foreground">
                                    Discover expert insights, development tips and technology trends.
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                {/* Mobile Navigation */}


                            </div>
                        </div>

                    </Carousel>
                </div>
            </Container>
        </section>
    );
}