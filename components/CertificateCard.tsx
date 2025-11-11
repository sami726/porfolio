"use client";

import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { softReveal, tiltHover } from '@/components/animations/motionVariants';
import type { Certificate } from '@/data/certificates';

export function CertificateCard({ cert }: { cert: Certificate }) {
  return (
    <motion.div variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
      <motion.div {...tiltHover} className="group [transform-style:preserve-3d]">
        <Card className="shadow-soft transition-shadow duration-300 group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.45)] group-hover:ring-1 ring-cyan-400/25">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">{cert.title}</CardTitle>
            <CardDescription>
              {cert.issuer} • {cert.date}
            </CardDescription>
          </CardHeader>
          {cert.tags?.length ? (
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {cert.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          ) : null}
          <CardFooter>
            {cert.credentialUrl ? (
              <Link href={cert.credentialUrl} target="_blank" rel="noreferrer noopener">
                <Button size="sm">View Credential</Button>
              </Link>
            ) : null}
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
}


