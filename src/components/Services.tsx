'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import type { Service } from "../types/content";

interface ServicesProps {
  items: Service[];
}

export default function Services({ items }: ServicesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      id="services"
      className="border-b border-ash-line/70 bg-graphite/20 px-6 py-16 md:px-16 lg:py-24"
    >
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
              Capabilities
            </p>
            <h2 className="text-4xl font-semibold text-accent md:text-5xl">
              Field services
            </h2>
          </div>
          <p className="max-w-2xl text-sm text-accent/60">
            Each pod carries strategists, industrial designers, producers, and
            growth leads so strategy and deployment never separate.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {items.map((service, index) => (
            <motion.article
              key={service.title}
              variants={itemVariants}
              className="group flex flex-col overflow-hidden rounded-[32px] border border-ash-line bg-charcoal/60 shadow-card transition hover:border-neon/50 hover:shadow-lg"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-6 top-6 rounded-full border border-ash-line/40 bg-charcoal/70 px-4 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-accent">
                  {service.tagline}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-6 p-8">
                <h3 className="text-3xl font-semibold text-neon transition group-hover:text-neon/80">
                  {service.title}
                </h3>
                <p className="text-accent/70">{service.description}</p>
                <ul className="grid gap-3 text-sm text-accent/80 sm:grid-cols-2">
                  {service.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-center gap-2 rounded-full border border-ash-line/40 px-4 py-2 transition hover:border-neon/50 hover:bg-graphite/40"
                    >
                      <span className="text-neon">✷</span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
