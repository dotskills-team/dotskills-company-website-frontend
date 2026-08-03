"use client";

import { Container } from "@/components/shared/container";
import StepCard from "./StepCard";
import { processSteps } from "./process.data";
import { motion } from "framer-motion";

export default function ProcessTimeline() {
    return (
        <section className="py-15 lg:py-18">

            <Container>

                {/* ================= HEADER ================= */}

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
             How We
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text px-3 text-transparent">
                 Build Your Project
              </span>
            </h2>

         
          </motion.div>

                {/* ================================================= */}
                {/* Desktop */}
                <div className="hidden lg:block">
                    <div className="space-y-28">
                        {/* ================= TOP ROW ================= */}

                        <div className="relative">
                            <div className="grid grid-cols-3 gap-x-10">
                                {processSteps.slice(0, 3).map((step) => (
                                    <div
                                        key={step.id}
                                        className="flex flex-col items-center"
                                    >
                                        <StepCard
                                            number={step.id}
                                            title={step.title}
                                            description={step.description}
                                        />

                                        {/* Vertical Line */}
                                        <div className="h-8 w-[3px] bg-secondary" />

                                        {/* Number */}
                                        <div className="z-20 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white shadow-lg">
                                            {step.id}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Horizontal Line */}
                            <div className="absolute left-[16.6%] right-[16.6%] bottom-2 h-[3px] bg-secondary" />

                            {/* Right Vertical Connector */}
                            <div
                                className="
                                    absolute
                                    bottom-[-112px]
                                    right-[calc(16.6%-14px)]
                                    h-28
                                    w-[3px]
                                    -translate-x-1/2
                                    bg-secondary
                                "
                            />
                        </div>

                        {/* ================= BOTTOM ROW ================= */}

                        <div className="relative">
                            <div className="grid grid-cols-3 gap-x-10">
                                {[...processSteps.slice(3, 6)].reverse().map((step) => (
                                    <div
                                        key={step.id}
                                        className="flex flex-col items-center"
                                    >
                                        <StepCard
                                            number={step.id}
                                            title={step.title}
                                            description={step.description}
                                        />

                                        {/* Vertical Line */}
                                        <div className="h-8 w-[3px] bg-secondary" />

                                        {/* Number */}
                                        <div className="z-20 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white shadow-lg">
                                            {step.id}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Horizontal Line */}
                            <div className="absolute left-[16.6%] right-[16.6%] bottom-5 h-[3px] bg-secondary" />
                        </div>
                    </div>
                </div>
                {/* ================================================= */}



                {/* ================================================= */}
                {/* Tablet */}
                {/* ================================================= */}

                <div className="hidden md:block lg:hidden">

                    {/* PART 5 */}
                    <div className="grid grid-cols-2 gap-8">

                        {processSteps.map((step, index) => (

                            <div
                                key={step.id}
                                className="flex flex-col items-center"
                            >

                                <StepCard
                                    number={step.id}
                                    title={step.title}
                                    description={step.description}
                                />

                                {index !== processSteps.length - 1 && (

                                    <>
                                        {/* Vertical */}
                                        <div className="h-8 w-[3px] bg-secondary" />

                                        {/* Number */}
                                        <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white shadow-lg">
                                            {step.id}
                                        </div>

                                        {/* Connector */}
                                        <div className="h-8 w-[3px] bg-secondary" />
                                    </>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

                {/* ================================================= */}
                {/* Mobile */}
                {/* ================================================= */}

                <div className="md:hidden">

                    {/* PART 6 */}
                    <div className="space-y-8">

                        {processSteps.map((step, index) => (

                            <div
                                key={step.id}
                                className="flex flex-col items-center"
                            >

                                <StepCard
                                    number={step.id}
                                    title={step.title}
                                    description={step.description}
                                />

                                {index !== processSteps.length - 1 && (

                                    <>
                                        {/* Vertical */}
                                        <div className="h-6 w-[3px] bg-secondary" />

                                        {/* Number */}
                                        <div className="z-10 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white shadow-lg">
                                            {step.id}
                                        </div>

                                        {/* Vertical */}
                                        <div className="h-6 w-[3px] bg-secondary" />
                                    </>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </Container>

        </section>
    );
}