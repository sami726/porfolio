export type SkillCategory = 'languages' | 'frameworks' | 'tooling';

export const skills: Record<SkillCategory, string[]> = {
  languages: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS', 'Go', 'Rust'],
  frameworks: ['Next.js', 'React', 'Node.js', 'Express', 'tRPC', 'GraphQL', 'Prisma', 'Tailwind CSS'],
  tooling: ['Git', 'Vitest', 'Playwright', 'CI/CD', 'Vercel', 'Docker', 'ESLint', 'Prettier'],
};


