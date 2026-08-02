"use client";

import { motion } from "framer-motion";
import { featuredProjects } from "../projects/projects.data";
import ProjectCard from "../projects/ProjectCard";
import { Container } from "@/components/shared/container";



export default function FeaturedProjectsSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-secondary/5 blur-3xl" />

        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" />
      </div>

     <Container>
       <div className="container  px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          

          <h2 className="mt-6 text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Featured

            <span className="ml-3 bg-gradient-to-r from-secondary via-secondary to-primary bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

        
        </motion.div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
     </Container>
    </section>
  );
}