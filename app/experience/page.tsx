import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { PageHeader } from '@/components/PageHeader';
import { Timeline } from '@/components/Timeline';
import { experience } from '@/data/experience';

export const metadata = {
  title: 'Experience',
};

export default function ExperiencePage() {
  return (
    <Section>
      <Container>
        <PageHeader title="Experience" subtitle="Where I’ve worked" />
        <Timeline items={experience} />
      </Container>
    </Section>
  );
}


