import Image from "next/image"
import { FaGithub, FaLinkedin } from "react-icons/fa6"


export const teamMembers = [
  {
    name: "Akash Debnath",
    role: "Founder & Chief Executive Officer",
    image: "/team/img/Team11.png",
    linkedin: "#",
    github: "#",
    bio: "Leading the vision and strategy to deliver innovative technology solutions that empower businesses to grow and succeed.",
  },
  {
    name: "Ahnaf Shariar",
    role: "Project Manager",
    image: "/team/img/Team1.png",
    linkedin: "#",
    github: "#",
    bio: "Connecting business goals, customer needs, and product strategy to shape valuable digital products and improve user experiences.",
  },
  {
    name: "Firoj Hasan",
    role: "Software Engineer",
    image: "/team/img/Team17.png",
    linkedin: "#",
    github: "#",
    bio: "Developing scalable, secure, and high-performance software solutions with a focus on quality, reliability, and user experience.",
  },
{
    name: "Sayef Ahmed Patowary",
    role: "Google Ads Manager",
    image: "/team/img/Team18.png",
    linkedin: "#",
    github: "#",
    bio: "Running Google Ads campaigns backed by accurate conversion tracking, so businesses know exactly which clicks turn into real customers.",
  },
{
    name: "Rafi Fayez",
    role: "Software Engineer",
    image: "/team/img/Team7.png",
    linkedin: "#",
    github: "#",
    bio: "Transforming ideas into practical software products through clean code, modern technologies, and thoughtful problem-solving.",
  },
{
    name: "Ripa Rani",
    role: "WordPress & CMS Developer",
    image: "/team/img/Team6.png",
    linkedin: "#",
    github: "#",
    bio: "Crafting polished digital experiences with responsive layouts, efficient content management, and attention to detail.",
  },

  {
    name: "Nomita Rani",
    role: "WordPress & CMS Developer",
    image: "/team/img/Team8.png",
    linkedin: "#",
    github: "#",
    bio: "Creating user-friendly websites and flexible CMS solutions that combine modern design with maintainable functionality.",
  },
  
  
   {
    name: "Sonia Khatun",
    role: "Marketing Executive",
    image: "/team/img/Team3.png",
    linkedin: "#",
    github: "#",
    bio: "Supporting brand growth through creative campaigns, audience engagement, and consistent communication across digital channels.",
  },
  {
    name: "Nironjon Roy",
    role: "WordPress & CMS Developer",
    image: "/team/img/Team9.png",
    linkedin: "#",
    github: "#",
    bio: "Building professional, responsive, and easy-to-manage digital experiences using modern WordPress and CMS technologies.",
  },
  {
    name: "Shiuli Saren",
    role: "Marketing Executive",
    image: "/team/img/Team5.png",
    linkedin: "#",
    github: "#",
    bio: "Driving brand awareness and audience engagement through strategic marketing, market insights, and customer-focused communication.",
  },
  {
    name: "Sohan",
    role: "Video Editor",
    image: "/team/img/Team4.png",
    linkedin: "#",
    github: "#",
    bio: "Turning creative concepts into compelling visual stories through professional editing, engaging content, and polished storytelling.",
  },
  
 

];


export function OurTeam() {
  return (
    <section className="w-full bg-background py-16 sm:py-20 lg:py-14 xl:py-16 lap:py-20 desk:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-14 lg:mb-9 xl:mb-12 lap:mb-16 desk:mb-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm lg:text-xs xl:mb-4 xl:text-sm">
            Our Team
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-3xl xl:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
            Meet the people behind our product
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7 lg:mt-4 lg:text-sm lg:leading-6 xl:mt-5 xl:text-[15px] lap:text-base desk:text-lg xl:leading-7">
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

              {/* Team Image */}
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl bg-muted/50">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  fill
                  sizes="(min-width: 1280px) 384px, (min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.01]"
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