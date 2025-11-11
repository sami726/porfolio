import * as React from 'react';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { profile } from '@/data/profile';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-12" role="contentinfo">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-slate-300">© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Social links" className="flex items-center gap-4">
          {profile.socials.map((s) => {
            const Icon = s.label === 'GitHub' ? Github : s.label === 'LinkedIn' ? Linkedin : s.label === 'Twitter' ? Twitter : null;
            return (
              <Link key={s.label} href={s.href} aria-label={s.label} className="inline-flex items-center justify-center text-sm dark:text-white text-black hover:opacity-90">
                {Icon ? <Icon className="h-5 w-5" aria-hidden /> : <span className="font-medium">{s.label}</span>}
              </Link>
            );
          })}
        </nav>
      </Container>
    </footer>
  );
}


