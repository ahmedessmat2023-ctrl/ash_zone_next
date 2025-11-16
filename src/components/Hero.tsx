'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import type { HeroData } from "../types/content";

interface HeroProps {
  data: HeroData;
}

export default function Hero({ data }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="border-b border-ash-line px-6 py-16 md:px-16 lg:py-24">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.p
          variants={itemVariants}
          className="text-[0.65rem] uppercase tracking-[0.5em] text-accent/70"
        >
          {data.eyebrow}
        </motion.p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr,0.85fr]">
          <div className="space-y-6">
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-semibold leading-tight text-accent md:text-6xl lg:text-7xl"
            >
              {data.title}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-2xl text-accent/80"
            >
              {data.subtitle}
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-lg text-accent/70"
            >
              {data.description}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                href="#process"
                className="inline-flex items-center justify-center rounded-full border border-neon bg-neon px-6 py-3 text-sm font-semibold uppercase tracking-widest text-charcoal transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:focus-ring"
              >
                {data.ctaPrimary}
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center justify-center rounded-full border border-ash-line px-6 py-3 text-sm font-semibold uppercase tracking-widest text-accent transition hover:border-neon hover:text-neon hover:shadow-lg focus-visible:focus-ring"
              >
                {data.ctaSecondary}
              </Link>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="rounded-[32px] border border-ash-line bg-graphite/40 p-8 shadow-card backdrop-blur"
          >
            <p className="text-sm uppercase tracking-[0.4em] text-accent/60">
              Field metrics
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-6">
              {data.stats.map((stat, index) => (
                <motion.li
                  key={stat.label}
                  variants={statVariants}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="space-y-1 rounded-2xl border border-ash-line/60 p-4 transition hover:border-neon/50 hover:bg-graphite/60"
                >
                  <p className="text-3xl font-semibold text-neon">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.4em] text-accent/60">
                    {stat.label}
                  </p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
