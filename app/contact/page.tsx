"use client";
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { PageHeader } from '@/components/PageHeader';
import { ContactForm } from '@/components/ContactForm';
import { profile } from '@/data/profile';
import { motion } from 'framer-motion';
import { softReveal } from '@/components/animations/motionVariants';

// Metadata moved to layout (client pages cannot export metadata)

export default function ContactPage() {
  return (
    <Section>
      <Container>
        <PageHeader title="Contact" subtitle={`Email me at ${profile.email} or use the form`} />
        <motion.div variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-15%' }} className="max-w-xl">
          <ContactForm />
        </motion.div>
      </Container>
    </Section>
  );
}


