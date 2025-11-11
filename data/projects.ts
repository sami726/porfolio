export type Project = {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  links?: { live?: string; repo?: string };
  images?: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Motion Portfolio',
    slug: 'motion-portfolio',
    summary: 'A performant portfolio with framer-motion animations and a11y-first design.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
    links: { live: 'https://example.com', repo: 'https://github.com/your-handle/example' },
    images: ['/images/projects/motion-portfolio-1.png'],
    featured: true,
  },
  {
    title: 'Design System',
    slug: 'design-system',
    summary: 'Shadcn-style UI kit with tokens, theming, and docs.',
    tags: ['React', 'Tailwind', 'Storybook'],
    links: { repo: 'https://github.com/your-handle/design-system' },
    featured: true,
  },
  {
    title: 'API Starter',
    slug: 'api-starter',
    summary: 'Node + tRPC + Prisma starter with best practices and testing.',
    tags: ['Node.js', 'tRPC', 'Prisma', 'Vitest'],
    links: { repo: 'https://github.com/your-handle/api-starter' },
    featured: true,
  },
  {
    title: 'Open Source Contribution',
    slug: 'oss-contribution',
    summary: 'Contributed performance improvements and docs to a popular OSS project.',
    tags: ['Open Source', 'Performance'],
  },
];


