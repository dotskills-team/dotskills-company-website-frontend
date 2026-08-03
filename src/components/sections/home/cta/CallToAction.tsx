"use client";

import { Container } from "@/components/shared/container";
import BookingSidebar from "./BookingSidebar";
import Calendar from "./Calendar";
import TimeSlots from "./TimeSlots";
import { motion } from "framer-motion";

export default function CallToAction() {
    return (
        <section className=" py-24">
            <Container>
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/5 blur-[120px]" />

                    <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

                    <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-secondary/5 blur-[120px]" />
                </div>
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
                        Want to Achieve Your Goals?

                        <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text px-3 text-transparent">
                            Book Your Call Now!

                        </span>
                    </h2>


                </motion.div>
            
            <div className="mx-auto max-w-7xl px-6">



                <div className="overflow-hidden rounded-3xl border border-border ">
                    <div className="grid min-h-[600px] lg:grid-cols-[300px_1fr_300px]">
                        <BookingSidebar />

                        {/* Calendar */}
                        <div className="border-r border-border p-4 lg:p-5">
                            <h2 className="mb-4 text-lg font-bold text-foreground">
                                Select a Date & Time
                            </h2>

                            <Calendar />
                        </div>

                        {/* Time Slots */}
                        <div className="p-4 lg:p-5">
                            <h2 className="mb-4 text-lg font-bold text-foreground">
                                Saturday, August 29
                            </h2>

                            <div className="custom-scrollbar h-[450px] overflow-y-auto pr-2 lg:h-[520px]">
                                <TimeSlots />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
</Container>
        </section>
    );
}