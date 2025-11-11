"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { staggerContainer } from "@/components/animations/motionVariants";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

export function ProjectsSection() {
  return (
    <Section>
      <Container>
        <SectionHeading id="projects" title="Projects" subtitle="Selected work and experiments" />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-10%" }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}


