"use client";

import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificates } from "@/data/certificates";
import { CertificateCard } from "@/components/CertificateCard";
import { motion } from "framer-motion";
import { staggerContainer } from "@/components/animations/motionVariants";

export function CertificatesSection() {
  return (
    <Section>
      <Container>
        <SectionHeading title="Certificates" subtitle="Verified credentials" />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-10%" }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <CertificateCard key={`${c.title}-${i}`} cert={c} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}


