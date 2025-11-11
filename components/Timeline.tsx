"use client";
import * as React from 'react';
import { type ExperienceItem } from '@/data/experience';
import { motion } from 'framer-motion';
import { softReveal, staggerContainer } from '@/components/animations/motionVariants';

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <motion.ol variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-15%' }} className="relative border-s border-slate-800">
      {items.map((item, idx) => (
        <motion.li key={idx} variants={softReveal} className="mb-10 ms-6">
          <span className="absolute -start-3 flex h-6 w-6 items-center justify-center rounded-full dark:bg-white/20 bg-slate-300 dark:text-white text-black">
            <span className="sr-only">Timeline marker</span>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-semibold">
              {item.role} • {item.company}
            </h3>
            <span className="text-base text-slate-600 dark:text-slate-300">
              {item.start} – {item.end}
            </span>
          </div>
          <ul className="mt-2 list-disc space-y-1 ps-5 text-base text-slate-600 dark:text-slate-300">
            {item.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-300">
            {item.tech.map((t) => (
              <span key={t} className="rounded-md border border-slate-700 px-2 py-0.5">
                {t}
              </span>
            ))}
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}


