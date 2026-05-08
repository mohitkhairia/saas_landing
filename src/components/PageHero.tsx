"use client";

import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-20 -left-20 size-[420px] rounded-full bg-violet-300/30 blur-3xl animate-blob" />
        <div className="absolute -top-10 -right-20 size-[380px] rounded-full bg-pink-300/30 blur-3xl animate-blob [animation-delay:-5s]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/70 backdrop-blur px-3 py-1 text-xs font-medium text-foreground/70"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-5 mx-auto max-w-3xl font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight font-semibold"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-foreground/70"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
