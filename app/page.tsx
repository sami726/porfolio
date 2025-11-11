"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { Hero } from '@/components/sections/Hero';
import { ProjectsSection } from '@/components/sections/Projects';
import { CertificatesSection } from '@/components/sections/Certificates';
import { ExperienceSection } from '@/components/sections/Experience';

export default function HomePage() {
  // Parallax-style subtle zoom as the user scrolls
  const { scrollYProgress } = useScroll();
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <main className="relative min-h-[100svh] overflow-hidden">
      {/* Background media with gradient overlays */}
      <motion.div
        className="absolute inset-0 -z-10 hero-bg"
        style={{ scale: backgroundScale }}
        whileHover={{ scale: 1.01 }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.8 }}
        aria-hidden
      >
        {/* Background image from public folder via helper class */}
        {/* Overlay only in dark mode */}
        <div className="absolute inset-0 bg-transparent dark:bg-gradient-to-b dark:from-black/20 dark:via-black/25 dark:to-black/35" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <ProjectsSection />
        <CertificatesSection />
        <ExperienceSection />
      </div>
    </main>
  );
}
