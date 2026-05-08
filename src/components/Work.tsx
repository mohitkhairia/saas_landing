"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./Services";

const PROJECTS = [
  {
    title: "Lumen — Agent platform",
    sector: "B2B SaaS · AI",
    summary:
      "An agent runtime with tool-use, evals and an observability layer. 8-week MVP, 6-month build-out.",
    accent: "from-violet-500 via-fuchsia-500 to-pink-500",
    metric: "8 weeks → MVP",
  },
  {
    title: "Halcyon — Trading desk",
    sector: "Fintech · Web + Desktop",
    summary:
      "Real-time pricing, risk and order entry across web and Tauri desktop. Sub-50ms render budget.",
    accent: "from-sky-500 via-indigo-500 to-violet-500",
    metric: "47ms p99 render",
  },
  {
    title: "Northbound — Logistics",
    sector: "Supply chain · Mobile",
    summary:
      "Driver app, dispatcher console and the Kafka-backed pipeline that ties them together.",
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    metric: "120k drivers · live",
  },
  {
    title: "Field — Knowledge agent",
    sector: "Enterprise · RAG",
    summary:
      "Retrieval pipeline with hybrid search, reranking and human-in-the-loop evals on 12M docs.",
    accent: "from-amber-500 via-orange-500 to-rose-500",
    metric: "12M docs indexed",
  },
];

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="work" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected work"
          title={
            <>
              Built quietly.{" "}
              <span className="text-gradient">Running loudly.</span>
            </>
          }
          description="A handful of projects we can talk about. The ones we can't are usually the most interesting."
        />

        <motion.div
          ref={ref}
          style={{ y }}
          className="mt-14 grid md:grid-cols-2 gap-5"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} {...p} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  title,
  sector,
  summary,
  accent,
  metric,
  index,
}: (typeof PROJECTS)[number] & { index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
      className="group relative card-lift rounded-3xl border border-border bg-white overflow-hidden"
    >
      <div className={`relative h-56 bg-gradient-to-br ${accent}`}>
        <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] opacity-80">
              {sector}
            </p>
            <p className="font-display text-2xl font-semibold mt-1">{title}</p>
          </div>
          <span className="rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium border border-white/20">
            {metric}
          </span>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-foreground/70 leading-relaxed">{summary}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-foreground/50">Case study available on request</span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:gap-2 transition-all">
            Read more
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
