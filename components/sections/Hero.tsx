"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeInUp, fadeIn, staggerContainer } from "@/components/animations/motionVariants";

export function Hero() {
  return (
    <section className="relative flex min-h-[80svh] items-center">
      <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20%" }} className="mx-auto flex w-full max-w-[1100px] flex-col-reverse items-center gap-10 px-6 md:flex-row md:items-center">
        <motion.div variants={fadeInUp} className="flex-1 text-center md:text-left">
          <h1 className="font-heading text-balance text-5xl font-extrabold tracking-tight dark:text-white text-slate-900 sm:text-6xl md:text-6xl">
            <span className="bg-gradient-to-r from-teal-400 to-violet-500 bg-clip-text text-transparent">Samuil</span> Tsegaye
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-lg dark:text-neutral-300 text-slate-900 sm:text-xl">
            Cybersecurity Analyst & Vibe Coder
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#projects">
              <Button size="lg" className="px-7">Get Started</Button>
            </Link>
            <Link href="/resume/samuil-tsegaye.pdf" target="_blank" rel="noreferrer noopener">
              <Button variant="outline" size="lg" className="px-7">View Resume</Button>
            </Link>
          </div>
        </motion.div>
        <motion.div variants={fadeIn} className="flex-1 flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-teal-400/30 via-violet-400/30 to-transparent blur-2xl" aria-hidden />
            <Image
              src="/images/profile.jpg"
              alt="Samuil Tsegaye"
              width={320}
              height={320}
              unoptimized
              priority
              sizes="(max-width: 768px) 256px, (max-width: 1024px) 288px, 320px"
              className="h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-full object-cover ring-1 ring-slate-700/30 shadow-soft"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}


