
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
    <section className="w-full bg-background py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16 lg:mb-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Our Team
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Meet the people behind our product
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            A dedicated team working together to build simple, reliable,
            and powerful solutions for modern businesses.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {teamMembers.map((member) => (
            <article
              key={`${member.name}-${member.image}`}
              className="group mx-auto w-full max-w-md "
            >
              {/* Team Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  fill
               
                  
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Member Content */}
              <div className="px-3 pt-6">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {member.name}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-primary">
                  {member.role}
                </p>

                <p className=" mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                  {member.bio}
                </p>

                {/* Social Links */}
                {/* {(member.linkedin || member.github) && (
                  <div className="mt-5 flex  justify-center gap-2.5">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="
                          flex size-9 items-center justify-center
                          border border-border
                          text-muted-foreground
                          transition-all duration-200
                          hover:border-primary
                          hover:bg-primary
                          hover:text-primary-foreground
                        "
                      >
                        <FaLinkedin className="size-4" />
                      </a>
                    )}

                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on GitHub`}
                        className="
                          flex size-9 items-center justify-center
                          border border-border
                          text-muted-foreground
                          transition-all duration-200
                          hover:border-foreground
                          hover:bg-foreground
                          hover:text-background
                        "
                      >
                        <FaGithub className="size-4" />
                      </a>
                    )}
                  </div>
                )} */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

