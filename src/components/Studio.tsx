'use client';

import { motion } from "framer-motion";
import type { StudioData } from "../types/content";

interface StudioProps {
  data: StudioData;
}

export default function Studio({ data }: StudioProps) {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="studio" className="px-6 py-16 md:px-16 lg:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid gap-10 lg:grid-cols-[1fr,0.9fr]"
      >
        <div>
          <motion.p
            variants={itemVariants}
            className="text-xs uppercase tracking-[0.5em] text-accent/60"
          >
            Studio
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="mt-3 text-4xl font-semibold text-accent md:text-5xl"
          >
            {data.headline}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mt-4 text-lg text-accent/70"
          >
            {data.body}
          </motion.p>

          <ul className="mt-10 space-y-6">
            {data.principles.map((principle) => (
              <motion.li
                key={principle.title}
                variants={itemVariants}
                className="group rounded-3xl border border-ash-line/60 p-6 transition hover:border-neon/50 hover:bg-graphite/30"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-neon transition group-hover:text-neon/80">
                  {principle.title}
                </p>
                <p className="mt-2 text-accent/70">{principle.description}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          variants={itemVariants}
          className="rounded-[32px] border border-ash-line/70 bg-graphite/30 p-8 shadow-card backdrop-blur transition hover:border-neon/50"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-accent/60">
            Field stats
          </p>
          <div className="mt-8 space-y-6">
            {data.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-baseline justify-between border-b border-ash-line/40 pb-4 last:border-b-0 last:pb-0"
              >
                <p className="text-4xl font-semibold text-neon">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.4em] text-accent/60">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-sm text-accent/60">
            We publish retros after every deployment so partners can reuse the
            learnings beyond the engagement.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
