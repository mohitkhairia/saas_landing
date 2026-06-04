"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeader } from "./Services";

const QUOTES = [
  {
    quote:
      "Ashara Technowave moved like an internal team. They shipped our agent platform in eight weeks and stayed to scale it. Best engineering hire we've made.",
    name: "Mohit Khairia",
    role: "Principal Engineer & AI Lead, Ashara Technowave",
    accent: "from-slate-700 to-slate-900",
  },
  {
    quote:
      "From frontend to backend, Arun and Hemant handled every layer of our stack with confidence. Clean architecture, zero surprises in production.",
    name: "Arun Upadhayay",
    role: "Staff Frontend Engineer, Ashara Technowave",
    accent: "from-gray-700 to-gray-900",
  },
  {
    quote:
      "Priyanshi's data insights transformed how we made product decisions. Having analytics-driven engineering is a game changer.",
    name: "Priyanshi Singh",
    role: "Data Analyst, Ashara Technowave",
    accent: "from-zinc-700 to-zinc-900",
  },
  {
    quote:
      "From iOS to Android, Sujal shipped pixel-perfect mobile experiences on every platform we needed. Reliable and fast.",
    name: "Sujal Goel",
    role: "Mobile Engineer, Ashara Technowave",
    accent: "from-neutral-700 to-neutral-900",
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
              <div className="flex gap-0.5 text-slate-700">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-slate-700" />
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
