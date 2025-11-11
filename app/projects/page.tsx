"use client";
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { PageHeader } from '@/components/PageHeader';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/ProjectCard';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/components/animations/motionVariants';

export default function ProjectsPage() {
  return (
    <Section>
      <Container>
        <PageHeader title="Projects" subtitle="Things I’ve built and shipped" />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10%' }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}


