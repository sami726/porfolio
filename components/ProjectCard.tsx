"use client";
import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type Project } from '@/data/projects';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { softReveal, cardHover } from '@/components/animations/motionVariants';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div variants={softReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-20%' }}>
      <motion.div {...cardHover} className="[transform-style:preserve-3d]">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">{project.title}</CardTitle>
            <CardDescription className="text-sm sm:text-base">{project.summary}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
          </CardContent>
          <CardFooter className="gap-3">
            {project.links?.live ? (
              <Link href={project.links.live} target="_blank" rel="noreferrer noopener">
                <Button>Live</Button>
              </Link>
            ) : null}
            {project.links?.repo ? (
              <Link href={project.links.repo} target="_blank" rel="noreferrer noopener">
                <Button variant="outline">Repo</Button>
              </Link>
            ) : null}
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
}


