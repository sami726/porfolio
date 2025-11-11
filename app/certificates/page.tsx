"use client";

import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { PageHeader } from '@/components/PageHeader';
import { certificates } from '@/data/certificates';
import { CertificateCard } from '@/components/CertificateCard';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/components/animations/motionVariants';

export default function CertificatesPage() {
  return (
    <Section>
      <Container>
        <PageHeader title="Certificates" subtitle="Verified credentials and achievements" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10%' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map((c, i) => (
            <CertificateCard key={`${c.title}-${i}`} cert={c} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}


