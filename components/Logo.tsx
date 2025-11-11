import * as React from 'react';

export function Logo({ size = 24 }: { size?: number }) {
  const s = size;
  return (
    <div
      aria-label="Samuil Tsegaye logo"
      className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background shadow-soft"
      style={{ width: s, height: s }}
    >
      <span className="text-xs font-bold">SE</span>
    </div>
  );
}


