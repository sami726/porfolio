"use client";

import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Section({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      initial={reduced ? undefined : { opacity: 0, y: 12 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20%' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn('py-12 sm:py-16', className)}
      {...props}
    />
  );
}


