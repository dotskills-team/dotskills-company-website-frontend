
import { Container } from "@/components/shared/container";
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
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "text-slate-900",
    bg: "bg-slate-900/5",
    border: "border-slate-900/10",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "text-blue-600",
    bg: "bg-blue-600/10",
    border: "border-blue-600/20",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "text-green-600",
    bg: "bg-green-600/10",
    border: "border-green-600/20",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    color: "text-slate-700",
    bg: "bg-slate-700/5",
    border: "border-slate-700/10",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "text-sky-500",
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "text-slate-900",
    bg: "bg-slate-900/5",
    border: "border-slate-900/10",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "text-slate-800",
    bg: "bg-slate-800/5",
    border: "border-slate-800/10",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
];

export default function TrustedBySection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 " />

        <div
          className="
            absolute inset-0
            opacity-[0.025]
            text-secondary
            
          "
        />

        <div className="absolute left-1/2 top-[-250px] h-[500px] w-[500px] -translate-x-1/2 rounded-full " />
      </div>

      <Container>
        <div className="mx-auto max-w-7xl px-4">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              Our Technology Stack
            </div>

            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Built with{" "}
              <span className="bg-gradient-to-r from-secondary via-blue-500 to-primary bg-clip-text text-transparent">
                powerful technologies
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              We use modern, reliable technologies to build fast, scalable,
              secure, and future-ready digital products.
            </p>
          </div>

          {/* Logo Slider */}
          <div className="group relative mt-12 sm:mt-14">
            {/* Left Fade */}
            <div className="absolute inset-y-0 left-0 z-20 w-20 bg-gradient-to-r from-background via-background/80 to-transparent sm:w-28" />

            {/* Right Fade */}
            <div className="absolute inset-y-0 right-0 z-20 w-20 bg-gradient-to-l from-background via-background/80 to-transparent sm:w-28" />

            <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] sm:gap-5 lg:gap-6">
              {[...logos, ...logos].map((logo, index) => {
                const Icon = logo.icon;

                return (
                  <div
                    key={`${logo.name}-${index}`}
                    className="
                      group/logo
                      flex
                      h-24
                      w-48
                      shrink-0
                      items-center
                      justify-center
                      gap-3
                      rounded-2xl
                      border
                      border-border/60
                      bg-background/80
                      px-5
                      shadow-sm
                      backdrop-blur-sm
                      transition-all
                      duration-300
                      hover:-translate-y-1.5
                      hover:border-secondary/30
                      hover:bg-secondary/[0.025]
                      hover:shadow-xl
                      hover:shadow-secondary/10
                    "
                  >
                    {/* Icon */}
                    <div
                      className={`
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        border
                        ${logo.bg}
                        ${logo.border}
                        transition-all
                        duration-300
                        group-hover/logo:scale-110
                      `}
                    >
                      <Icon
                        className={`
                          size-6
                          ${logo.color}
                          transition-transform
                          duration-300
                          group-hover/logo:scale-110
                        `}
                      />
                    </div>

                    {/* Name */}
                    <span className="text-sm font-bold tracking-tight text-foreground sm:text-base">
                      {logo.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="mx-auto mt-12 h-px max-w-4xl bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />
        </div>
      </Container>
    </section>
  );
}

