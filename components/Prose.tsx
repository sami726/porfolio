import * as React from 'react';
import { cn } from '@/lib/utils';

export function Prose({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'prose prose-neutral dark:prose-invert max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold',
        className
      )}
      {...props}
    />
  );
}


