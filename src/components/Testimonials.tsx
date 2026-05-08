"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeader } from "./Services";

const QUOTES = [
  {
    quote:
      "Northwave moved like an internal team. They shipped our agent platform in eight weeks and stayed to scale it. Best engineering hire we've made.",
    name: "Anika Rao",
    role: "CTO, Lumen",
    accent: "from-violet-500 to-pink-500",
  },
  {
    quote:
      "We replaced two vendors with one Northwave squad. Calm, written-down work and fewer surprises in production.",
    name: "Marcus Chen",
    role: "VP Engineering, Halcyon",
    accent: "from-sky-500 to-indigo-500",
  },
  {
    quote:
      "Our RAG eval scores went from acceptable to genuinely useful. They take retrieval seriously, which is rare.",
    name: "Priya N.",
    role: "Head of AI, Field",
    accent: "from-emerald-500 to-cyan-500",
  },
  {
    quote:
      "From iOS to a Tauri desktop client, they shipped pixel-tight UI on every platform we asked for.",
    name: "Lukas B.",
    role: "Product Lead, Northbound",
    accent: "from-amber-500 to-rose-500",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32 bg-surface-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What teams say"
          title={
            <>
              The kind of <span className="text-gradient">references</span> we&apos;re proud of.
            </>
          }
        />

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {QUOTES.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="card-lift relative rounded-3xl border border-border bg-white p-7"
            >
              <Quote className="absolute -top-3 -left-3 size-10 text-accent/20" />
              <div className="flex gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-amber-500" />
                ))}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed text-foreground/85">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={`size-10 rounded-full bg-gradient-to-br ${q.accent} grid place-items-center text-white text-sm font-semibold`}
                >
                  {q.name
                    .split(" ")
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <p className="font-semibold text-sm">{q.name}</p>
                  <p className="text-xs text-foreground/60">{q.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
