'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import type { GalleryImage } from "../types/content";

interface GalleryProps {
  items: GalleryImage[];
}

export default function Gallery({ items }: GalleryProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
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
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-accent/60">
              Fieldproof
            </p>
            <h2 className="text-4xl font-semibold text-accent md:text-5xl">
              Scenes from the zone
            </h2>
          </div>
          <p className="max-w-xl text-sm text-accent/60">
            Ops shots, rig breakdowns, and the scrappy moments that never make it
            into case studies.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((photo, index) => (
            <motion.figure
              key={`${photo.src}-${index}`}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-[28px]"
            >
              <Image
                src={photo.src}
                alt={`${photo.label} — ${photo.location}`}
                width={600}
                height={700}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent px-5 py-4 text-xs uppercase tracking-[0.3em] text-accent">
                <span>{photo.label}</span>
                <span className="text-neon">{photo.location}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
