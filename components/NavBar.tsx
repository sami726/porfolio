'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Container } from '@/components/Container';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

type NavLink = { href: string; label: string; target?: string; rel?: string };
const links: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="flex items-center gap-6 text-[15px] sm:text-base">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          target={l.target}
          rel={l.rel}
          onClick={onNavigate}
          className={`
            relative pb-1 transition-colors
            ${pathname === l.href ? 'dark:text-white text-black font-medium' : 'dark:text-slate-300 text-slate-700 hover:text-black dark:hover:text-white'}
            after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px]
            after:scale-x-0 after:origin-left after:bg-gradient-to-r after:from-teal-400 after:to-violet-500 after:transition-transform
            hover:after:scale-x-100
            ${pathname === l.href ? 'after:scale-x-100' : ''}
          `}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

export function NavBar() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="sticky top-0 z-30 border-b dark:border-slate-800 dark:bg-slate-950/80 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-slate-200">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Go to home" className="flex items-center gap-2">
            <Logo />
            <span className="hidden text-sm font-semibold sm:inline dark:text-white text-black">{profile.name}</span>
          </Link>
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <NavLinks />
          <ThemeToggle />
          <Link href="/resume/samuil-tsegaye.pdf" target="_blank" rel="noopener noreferrer" download>
            <Button size="sm" variant="outline">Resume</Button>
          </Link>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-8 flex flex-col items-start gap-4">
                <NavLinks onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </div>
  );
}


