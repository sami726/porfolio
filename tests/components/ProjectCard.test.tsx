import { render, screen } from '@testing-library/react';
import { ProjectCard } from '@/components/ProjectCard';

const project = {
  title: 'Test Project',
  slug: 'test-project',
  summary: 'A test project',
  tags: ['Next.js', 'TypeScript'],
  links: { live: 'https://example.com', repo: 'https://github.com/example' },
};

describe('ProjectCard', () => {
  it('renders title', () => {
    render(<ProjectCard project={project as any} />);
    expect(screen.getByText('Test Project')).toBeInTheDocument();
  });
});


