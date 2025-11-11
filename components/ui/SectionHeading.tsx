import * as React from 'react';
import { cn } from '@/lib/utils';

export function SectionHeading({ id, title, subtitle, className }: { id?: string; title: string; subtitle?: string; className?: string }) {
  return (
    <header id={id} className={cn('mb-8 text-center md:text-left', className)}>
      <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-2 text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
    </header>
  );
}


