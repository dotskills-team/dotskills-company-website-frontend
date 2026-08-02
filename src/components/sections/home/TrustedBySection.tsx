import { Container } from "@/components/shared/container";
import Image from "next/image";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiVercel,
  SiGithub,
  SiTailwindcss,
} from "react-icons/si";

const logos = [
  {
    name: "React",
    icon: SiReact,
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
  },
  {
    name: "Express.js",
    icon: SiExpress,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
  },
  {
    name: "Docker",
    icon: SiDocker,
  },
 
  {
    name: "Vercel",
    icon: SiVercel,
  },
  {
    name: "GitHub",
    icon: SiGithub,
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
  },
];
export default function TrustedBySection() {
  return (
    <section className="overflow-hidden py-20 lg:py-28">
      <Container>
        <div className="container mx-auto max-w-7xl px-4">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mt-6 text-3xl font-black tracking-tight text-foreground sm:text-xl lg:text-2xl xl:text-3xl">
              TRUSTED BY
            </h2>
          </div>

          {/* Logo Slider */}
          <div className="group relative mt-16">
            {/* Left Fade */}
            <div className="absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-background to-transparent" />

            {/* Right Fade */}
            <div className="absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-background to-transparent" />

            {/* <div className="flex w-max animate-marquee gap-8 group-hover:[animation-play-state:paused] lg:gap-10">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="
                  group/logo
                  flex
                  h-24
                  w-52
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-primary/10
                  bg-background
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-secondary/40
                  hover:shadow-xl
                  hover:shadow-secondary/10
                "
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={150}
                  height={60}
                  className="
                    h-10
                    w-auto
                    object-contain
                    grayscale
                    opacity-70
                    transition-all
                    duration-300
                    group-hover/logo:grayscale-0
                    group-hover/logo:opacity-100
                  "
                />
              </div>
            ))}
          </div> */}
            <div className="flex w-max animate-marquee gap-8 group-hover:[animation-play-state:paused] lg:gap-10">
              {[...logos, ...logos].map((logo, index) => {
                const Icon = logo.icon;

                return (
                  <div
                    key={`${logo.name}-${index}`}
                    className="
          group/logo
          flex
          h-24
          w-52
          shrink-0
          items-center
          justify-center
          gap-3
          rounded-2xl
          border
          border-primary/10
          bg-background
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-secondary/40
          hover:shadow-xl
          hover:shadow-secondary/10
        "
                  >
                    <Icon className="size-9 text-muted-foreground transition-colors duration-300 group-hover/logo:text-secondary" />

                    <span className="text-lg font-semibold text-foreground">
                      {logo.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}