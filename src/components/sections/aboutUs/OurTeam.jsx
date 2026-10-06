import Image from "next/image"
import { FaGithub, FaLinkedin } from "react-icons/fa6"

const teamMembers = [
  {
    name: "Firoj Hossain",
    role: "Founder & CEO",
    image: "/team/Team1.webp",
    linkedin: "#",
    github: "#",
    bio: "Building practical technology solutions for modern businesses.",
  },
  {
    name: "John Doe",
    role: "Chief Technology Officer",
    image: "/team/Team2.webp",
    linkedin: "#",
    github: "#",
    bio: "Focused on scalable, secure, and reliable technology.",
  },
  {
    name: "Alex Rahman",
    role: "Software Engineer",
    image: "/team/Team3.webp",
    linkedin: "#",
    github: "#",
    bio: "Passionate about clean code and building great products.",
  },
  {
    name: "Alex Rahman",
    role: "Software Engineer",
    image: "/team/Team4.webp",
    linkedin: "#",
    github: "#",
    bio: "Creating efficient and maintainable software solutions.",
  },
  {
    name: "Alex Rahman",
    role: "Software Engineer",
    image: "/team/Team5.webp",
    linkedin: "#",
    github: "#",
    bio: "Working with modern technologies to build impactful products.",
  },
  {
    name: "Alex Rahman",
    role: "Software Engineer",
    image: "/team/Team6.webp",
    linkedin: "#",
    github: "#",
    bio: "Always learning, collaborating, and solving complex problems.",
  },
]

export function OurTeam() {
  return (
    <section className="w-full bg-background py-16 sm:py-20 lg:py-20 xl:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-14 lg:mb-14 xl:mb-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm lg:text-xs xl:mb-4 xl:text-sm">
            Our Team
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-3xl xl:text-5xl">
            Meet the people behind our product
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7 lg:mt-4 lg:text-sm lg:leading-6 xl:mt-5 xl:text-lg xl:leading-7">
            A dedicated team working together to build simple, reliable,
            and powerful solutions for modern businesses.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10 xl:gap-x-10 xl:gap-y-16">
          {teamMembers.map((member) => (
            <article
              key={`${member.name}-${member.image}`}
              className="group mx-auto w-full max-w-md lg:max-w-[17rem] xl:max-w-sm"
            >
              {/* Team Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted lg:aspect-[16/11] xl:aspect-[4/3]">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  fill
                  sizes="(min-width: 1280px) 384px, (min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Member Content */}
              <div className="px-3 pt-5 lg:px-2 lg:pt-4 xl:px-3 xl:pt-6">
                <h3 className="text-lg font-semibold tracking-tight text-foreground lg:text-base xl:text-xl">
                  {member.name}
                </h3>

                <p className="mt-1 text-sm font-semibold text-primary lg:text-xs xl:mt-1.5 xl:text-sm">
                  {member.role}
                </p>

                <p className="mt-2.5 max-w-sm text-sm leading-6 text-muted-foreground lg:mt-2 lg:text-[13px] lg:leading-5 xl:mt-3 xl:text-sm xl:leading-6">
                  {member.bio}
                </p>

                {/* Social Links */}
                
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}