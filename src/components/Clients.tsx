'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import type { ClientTestimonial } from "../types/content";

interface ClientsProps {
  items: ClientTestimonial[];
}

export default function Clients({ items }: ClientsProps) {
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
      id="clients"
      className="px-6 py-16 md:px-16 lg:py-24"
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
              Partners
            </p>
            <h2 className="text-4xl font-semibold text-accent md:text-5xl">
              Clients who chase momentum
            </h2>
          </div>
          <p className="max-w-xl text-sm text-accent/60">
            Enterprise discipline, basement energy. We embed until the core team
            can ship without us.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((client) => (
            <motion.figure
              key={client.name}
              variants={itemVariants}
              className="group rounded-[30px] border border-ash-line bg-graphite/40 p-8 shadow-card backdrop-blur transition hover:border-neon/50 hover:bg-graphite/60"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-10 w-32">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    sizes="128px"
                    className="object-contain transition group-hover:brightness-110"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-accent/60">
                    {client.name}
                  </p>
                  <p className="text-xs text-accent/50">{client.person}</p>
                </div>
              </div>
              <blockquote className="mt-6 text-lg leading-relaxed text-accent/80">
                "{client.testimonial}"
              </blockquote>
              <figcaption className="mt-4 text-sm text-accent/60">
                {client.person} — {client.role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
