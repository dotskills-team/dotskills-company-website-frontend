"use client";

import { motion } from "framer-motion";

export default function BlogHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-center"
    >
      {/* Left */}

      <div className="max-w-3xl">
       

        <h2 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Insights That

          <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text px-2 text-transparent">
            Inspire Growth.
          </span>
        </h2>

       
      </div>

      {/* Right */}

      
    </motion.div>
  );
}