
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Globe,
  Quote,
  Star,
} from "lucide-react";

import type {
  TestimonialGroup,
  TestimonialClient,
} from "./testimonials.data";

interface TestimonialCardProps {
  testimonial: TestimonialGroup;
}

export default function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  const left = testimonial.clients[0];
  const right = testimonial.clients[1];


  const renderStars = (rating: number) =>
    Array.from({ length: rating }).map((_, index) => (
      <Star
        key={index}
        className="size-5 fill-secondary text-secondary"
      />
    ));

  const renderPerson = (
    person: TestimonialClient,
    isLast = false
  ) => (
    <div
      className={`
        grid
        lg:grid-cols-[300px_1fr]
        ${!isLast
          ? "border-b lg:border-b-0 lg:border-r border-primary/10"
          : ""
        }
      `}
    >
      {/* ================= IMAGE ================= */}

      <div className="relative h-[140px] overflow-hidden lg:h-full">

        <Image
          src={person.image}
          alt={person.name}
          fill
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/30
            via-black/10
            to-transparent
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-secondary/10
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        />

      </div>

      {/* ================= CONTENT ================= */}

      <div className="flex flex-col p-8 lg:p-4">

        {/* Top */}

        <div className="flex items-center justify-between gap-4">

       
            <div className=" 
              flex
              items-center
              gap-2

              rounded-full

              border
              border-primary/10

              bg-secondary/10

              px-3
              py-2
            ">
              <Building2 className="h-3.5 w-3.5 text-secondary" />
              <span className="text-xs font-medium text-secondary">
                {person.company}
              </span>
            </div>
         
          {/* {person.companyLogo ? (
            <Image
              src={person.companyLogo}
              alt={person.company}
              width={30}
              height={14}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <div className="flex h-8 items-center gap-1 rounded-md bg-muted px-2">
              <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {person.company}
              </span>
            </div>
          )} */}

          <div
            className="
              flex
              items-center
              gap-2

              rounded-full

              border
              border-primary/10

              bg-secondary/10

              px-3
              py-2
            "
          >
            {/* <Image
              src={person.countryFlag}
              alt={person.country}
              width={12}
              height={12}
              className="rounded-full"
            /> */}

           
              <Globe className="h-3.5 w-3.5 text-secondary shrink-0" />
              <span className="text-xs font-medium text-secondary">
                {person.country}
              </span>
            

          

          </div>

        </div>

        {/* Rating */}

        <div className="mt-8 flex gap-1">
          {renderStars(person.rating)}
        </div>

        {/* Quote */}

        <div
          className="
            mt-8

            flex
            h-10
            w-10

            items-center
            justify-center

            rounded-2xl

            bg-secondary/10

            text-secondary
          "
        >
          <Quote className="size-7" />
        </div>
        {/* Review */}

        <p
          className="
            mt-4
            text-[14px]
            leading-6
            text-muted-foreground
          "
        >
          {person.review}
        </p>

        {/* Bottom */}

        <div className="mt-auto pt-4">

          <div className="border-t border-primary/10 pt-8">

            <div className="flex flex-col gap-6">

              {/* Client */}

              <div>

                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {person.name}
                </h3>

                <p className="mt-2 text-base text-muted-foreground">

                  {person.designation}

                  <span className="mx-2 text-primary/40">
                    •
                  </span>

                  <span className="font-semibold text-secondary">
                    {person.company}
                  </span>

                </p>

              </div>

              {/* CTA */}

              <Link
                href={person.projectUrl}
                className="
                  group/button

                  inline-flex
                  w-fit
                  items-center
                  gap-3

                  rounded-full

                  bg-secondary

                  px-4
                  py-2

                  font-semibold

                  text-secondary-foreground

                  shadow-lg
                  shadow-secondary/20

                  transition-all
                  duration-300

                  hover:scale-105
                  hover:shadow-secondary/40
                "
              >
                View Project

                <span
                  className="
                    flex
                    h-4
                    w-4
                    items-center
                    justify-center

                    rounded-full

                    bg-white/20

                    transition-transform
                    duration-300

                    group-hover/button:rotate-45
                  "
                >
                  <ArrowUpRight className="size-4" />
                </span>

              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="
        group
        overflow-hidden
        rounded-[36px]
        border
        border-primary/10
        bg-card
        shadow-sm
        transition-all
        duration-500
        hover:border-secondary/30
        hover:shadow-2xl
        hover:shadow-secondary/10
      "
    >
      <div className="grid lg:grid-cols-2">

        {/* Left Testimonial */}
        {renderPerson(left)}

        {/* Right Testimonial */}
        {renderPerson(right, true)}

      </div>
    </motion.article>
  );
}