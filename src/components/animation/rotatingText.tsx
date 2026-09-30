"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const words = [
    "Digital solutions",
    "Web applications",
    "SaaS platforms",
    "ERP systems",
    "AI solutions",
    "Mobile apps",
    "Cloud software",

];




export default function RotatingText() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
      <div className="relative inline-block min-h-[1.1em] min-w-[18ch] overflow-hidden">
            {words.map((word, i) => (
                <motion.span
                    key={word}
                    animate={{
                        y: i === index ? 0 : i < index ? -60 : 60,
                        opacity: i === index ? 1 : 0,
                    }}
                    transition={{
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 block bg-gradient-to-r from-secondary via-secondary to-primary bg-clip-text text-transparent"
                >
                    {word}
                </motion.span>
            ))}
        </div>
    );
}