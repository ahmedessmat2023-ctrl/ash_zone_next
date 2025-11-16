'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormState({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  return (
    <section className="border-b border-ash-line px-6 py-16 md:px-16 lg:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
        className="mx-auto max-w-2xl"
      >
        <motion.div variants={itemVariants} className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-accent/60">
            Get in touch
          </p>
          <h2 className="mt-4 text-4xl font-semibold text-accent md:text-5xl">
            Let's create something unforgettable
          </h2>
          <p className="mt-4 text-lg text-accent/70">
            Tell us about your vision and we'll bring it to life.
          </p>
        </motion.div>

        <motion.form
          variants={itemVariants}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              variants={itemVariants}
              className="flex flex-col"
            >
              <label htmlFor="name" className="mb-2 text-sm uppercase tracking-[0.3em] text-accent/80">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="rounded-lg border border-ash-line bg-charcoal/40 px-4 py-3 text-accent placeholder-accent/40 transition focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon/30"
                placeholder="Your name"
              />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col"
            >
              <label htmlFor="email" className="mb-2 text-sm uppercase tracking-[0.3em] text-accent/80">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="rounded-lg border border-ash-line bg-charcoal/40 px-4 py-3 text-accent placeholder-accent/40 transition focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon/30"
                placeholder="your@email.com"
              />
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col"
          >
            <label htmlFor="company" className="mb-2 text-sm uppercase tracking-[0.3em] text-accent/80">
              Company
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formState.company}
              onChange={handleChange}
              className="rounded-lg border border-ash-line bg-charcoal/40 px-4 py-3 text-accent placeholder-accent/40 transition focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon/30"
              placeholder="Your company"
            />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col"
          >
            <label htmlFor="message" className="mb-2 text-sm uppercase tracking-[0.3em] text-accent/80">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              required
              rows={5}
              className="rounded-lg border border-ash-line bg-charcoal/40 px-4 py-3 text-accent placeholder-accent/40 transition focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon/30"
              placeholder="Tell us about your project..."
            />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex items-center justify-between pt-4"
          >
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-full border border-neon bg-neon px-8 py-3 text-sm font-semibold uppercase tracking-widest text-charcoal transition hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>

            {submitStatus === 'success' && (
              <motion.p
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="text-sm text-neon"
              >
                ✓ Message sent successfully
              </motion.p>
            )}

            {submitStatus === 'error' && (
              <motion.p
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="text-sm text-red-400"
              >
                ✗ Something went wrong
              </motion.p>
            )}
          </motion.div>
        </motion.form>
      </motion.div>
    </section>
  );
}
