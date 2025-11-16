'use client';

import { motion } from "framer-motion";
import type { ProcessStage } from "../types/content";

interface ProcessProps {
  items: ProcessStage[];
}

export default function Process({ items }: ProcessProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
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
    <section
      id="process"
      className="border-y border-ash-line px-6 py-16 md:px-16 lg:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-accent/60">
              Method
            </p>
            <h2 className="text-4xl font-semibold text-accent md:text-5xl">
              Field-tested process
            </h2>
          </div>
          <p className="max-w-2xl text-sm text-accent/60">
            Insight teams, industrial designers, and growth analysts share one
            table. Every phase has deliverables inside 10 days.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((stage) => (
            <motion.article
              key={stage.phase}
              variants={itemVariants}
              className="group rounded-[28px] border border-ash-line bg-graphite/30 p-6 shadow-card backdrop-blur transition hover:border-neon/50 hover:bg-graphite/50"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-accent/50">
                Phase {stage.phase}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-accent transition group-hover:text-neon">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm text-accent/70">{stage.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-accent/70">
                {stage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-full border border-ash-line/40 px-4 py-2 transition hover:border-neon/50 hover:bg-graphite/40"
                  >
                    <span className="text-neon">●</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
