"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] p-10 sm:p-14 lg:p-20 text-white bg-gradient-to-br from-[#0f172a] via-[#1a1a2e] to-[#1e293b]"
        >
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="absolute -top-40 -right-40 size-[420px] rounded-full bg-slate-500/20 blur-3xl animate-blob" />
          <div className="absolute -bottom-40 -left-40 size-[420px] rounded-full bg-gray-500/15 blur-3xl animate-blob [animation-delay:-6s]" />

          <div className="relative max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-white/70">
              Let&apos;s build the next thing
            </p>
            <h3 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] font-semibold tracking-tight">
              Get a senior team on your roadmap by next week.
            </h3>
            <p className="mt-5 text-white/80 text-base sm:text-lg max-w-xl leading-relaxed">
              Tell us about the project. We&apos;ll come back with two or three
              sharp questions and a proposal that fits your timeline.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="bg-white text-foreground text-sm font-semibold px-5 py-3 rounded-full inline-flex items-center gap-1.5 hover:bg-white/90 transition"
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/#work"
                className="border border-white/30 text-white text-sm font-medium px-5 py-3 rounded-full inline-flex items-center gap-1.5 hover:bg-white/10 transition"
              >
                See our work
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
