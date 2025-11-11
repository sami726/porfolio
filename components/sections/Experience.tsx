"use client";

import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Section>
      <Container>
        <SectionHeading title="Experience" subtitle="Where I've worked" />
        <Timeline items={experience} />
      </Container>
    </Section>
  );
}


