'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import type { WorkItem } from "../types/content";

interface WorkProps {
  items: WorkItem[];
}

export default function Work({ items }: WorkProps) {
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
    <section
      id="work"
      className="border-b border-ash-line px-6 py-16 md:px-16 lg:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-accent/60">
              Recent ops
            </p>
            <h2 className="text-4xl font-semibold text-accent md:text-5xl">
              Selected work
            </h2>
          </div>
          <p className="max-w-xl text-sm text-accent/60">
            Prototyped, pressure-tested, and shipped with the same crews who will
            be in the field the night of launch.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {items.map((project, index) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              className="group flex flex-col overflow-hidden rounded-[30px] border border-ash-line bg-graphite/40 shadow-card transition hover:border-neon/50 hover:shadow-lg"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                  priority={index === 0}
                />
                <span className="absolute left-5 top-5 rounded-full border border-ash-line/50 bg-charcoal/70 px-4 py-1 text-xs uppercase tracking-[0.3em] text-accent">
                  {project.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-accent/60">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-accent transition group-hover:text-neon">
                    {project.title}
                  </h3>
                  {project.location && (
                    <p className="mt-1 text-xs text-neon/70">📍 {project.location}</p>
                  )}
                </div>
                <p className="text-accent/70">{project.description}</p>
                <div className="mt-auto flex items-center justify-between border-t border-ash-line/40 pt-4 text-xs uppercase tracking-[0.4em]">
                  <span className="text-neon">{project.results}</span>
                  <span className="text-accent/60">Full case ↗</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
