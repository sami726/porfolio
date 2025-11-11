'use client';

import * as React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Switch } from '@/components/ui/switch';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const isDark = (theme ?? resolvedTheme) === 'dark';
  if (!mounted) {
    // Avoid hydration mismatch by rendering a placeholder until mounted
    return <div className="h-6 w-10 rounded-full bg-muted/50" aria-hidden />;
  }
  return (
    <label className="inline-flex items-center gap-2" aria-label="Toggle dark mode">
      <Sun className="h-4 w-4" aria-hidden />
      <Switch
        checked={isDark}
        onCheckedChange={(v) => setTheme(v ? 'dark' : 'light')}
        aria-label="Theme switch"
      />
      <Moon className="h-4 w-4" aria-hidden />
    </label>
  );
}


