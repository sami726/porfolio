"use client";
import * as React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { fadeInUp, fadeIn, staggerContainer } from '@/components/animations/motionVariants';

export function PageHeader({ title, subtitle, className, glitch }: { title: string; subtitle?: string; className?: string; glitch?: boolean }) {
  return (
    <motion.header variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }} className={cn('mb-8', className)}>
      <motion.h1 variants={fadeInUp} className={cn('text-4xl font-bold tracking-tight sm:text-5xl', glitch && 'glitch')} data-text={glitch ? title : undefined}>
        {title}
      </motion.h1>
      {subtitle ? (
        <motion.p variants={fadeIn} className="mt-2 text-slate-600 dark:text-slate-300 text-lg">
          {subtitle}
        </motion.p>
      ) : null}
    </motion.header>
  );
}


