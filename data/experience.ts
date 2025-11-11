export type ExperienceItem = {
  company: string;
  role: string;
  start: string; // YYYY-MM
  end: string | 'Present';
  bullets: string[];
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: 'Acme Corp',
    role: 'Senior Software Engineer',
    start: '2023-02',
    end: 'Present',
    bullets: [
      'Led migration to Next.js App Router improving TTI by 35%.',
      'Built accessible component library with shadcn patterns and Tailwind.',
      'Drove a11y score to 98+ across core pages using audits and fixes.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
  },
  {
    company: 'Beta Labs',
    role: 'Full-Stack Engineer',
    start: '2021-01',
    end: '2023-01',
    bullets: [
      'Delivered multi-tenant app with role-based auth and analytics.',
      'Improved CI pipeline, cutting build times by 40%.',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
  },
];


