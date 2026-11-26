"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"

const values = [
  {
    id: "01",
    title: "Focus on consistency",
    description:
      "We believe consistency creates meaningful progress. Every detail is carefully considered to deliver reliable and lasting results.",
    image: "/about/values-1.webp",
  },
  {
    id: "02",
    title: "Blazing the trail",
    description:
      "We challenge conventional thinking and explore new possibilities to create better solutions for our customers and our team.",
    image: "/about/values-2.webp",
  },
  {
    id: "03",
    title: "Taking proactive approach",
    description:
      "We let imagination go wild to delve into every path while our supervision methodology stays clear and comprehensible.",
    image: "/about/values-3.webp",
  },
 
]

export default function WhatWeValue() {
  const [activeIndex, setActiveIndex] = useState(2)

  return (
    <section className="w-full bg-[#f1f2f7] py-20 md:py-24 lg:py-16 lap:py-20 desk:py-28">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_550px] lg:gap-10 lap:gap-12 desk:gap-16">
          
          {/* LEFT CONTENT */}
          <div>
            <h2 className="mb-14 text-4xl font-semibold tracking-[-0.03em] text-black md:text-[42px]">
              What we value
            </h2>

            <div className="w-full">
              {values.map((value, index) => {
                const isActive = activeIndex === index

                return (
                  <div
                    key={value.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    className="group cursor-pointer border-b border-[#d5d7dc]"
                  >
                    {/* TITLE ROW */}
                    <div
                      className={`
                        flex min-h-[84px] items-center gap-5
                        transition-all duration-300
                      `}
                    >
                      {/* NUMBER */}
                      <span
                        className={`
                          w-[32px] shrink-0 text-[22px] font-medium
                          tracking-[-0.02em]
                          transition-colors duration-300
                          ${
                            isActive
                              ? "text-black"
                              : "text-[#b9bdc7]"
                          }
                        `}
                      >
                        {value.id}
                      </span>

                      {/* TITLE */}
                      <span
                        className={`
                          flex-1 text-[21px] font-medium
                          tracking-[-0.02em]
                          transition-all duration-300
                          md:text-[22px]
                          ${
                            isActive
                              ? "text-black"
                              : "text-[#111]"
                          }
                        `}
                      >
                        {value.title}
                      </span>

                      {/* ARROW */}
                      <div
                        className={`
                          flex h-9 w-9 shrink-0 items-center justify-center
                          transition-all duration-300
                          ${
                            isActive
                              ? "translate-x-0 opacity-100"
                              : "translate-x-[-8px] opacity-0"
                          }
                        `}
                      >
                        <ArrowUpRight
                          strokeWidth={1.8}
                          className="h-7 w-7 text-black"
                        />
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div
                      className={`
                        grid transition-all duration-500 ease-in-out
                        ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }
                      `}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-8 pl-[52px] pr-8 text-[15px] leading-7 text-[#667085] md:text-[16px]">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative overflow-hidden rounded-[22px]">
            <div className="relative aspect-[0.93] w-full">
              {values.map((value, index) => (
                <Image
                  key={value.id}
                  src={value.image}
                  alt={value.title}
                  fill
                  priority={index === activeIndex}
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className={`
                    object-cover
                    transition-all duration-700 ease-in-out
                    ${
                      activeIndex === index
                        ? "scale-100 opacity-100"
                        : "scale-[1.03] opacity-0"
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}