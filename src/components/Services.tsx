"use client";

import { motion } from "framer-motion";
import {
  Globe2,
  Server,
  Sparkles,
  Brain,
  Smartphone,
  MonitorSmartphone,
  Puzzle,
  Wrench,
  Cloud,
} from "lucide-react";

const SERVICES = [
  {
    icon: Globe2,
    title: "Full-stack web apps",
    body:
      "Production-grade Next.js, React, Node, Python and Go services. Type-safe end-to-end, observable, scalable.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "tRPC"],
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    body:
      "Schema-first APIs, event-driven systems, search and data pipelines built to handle real load.",
    tags: ["GraphQL", "gRPC", "Kafka", "Redis"],
    accent: "from-sky-500 to-indigo-500",
  },
  {
    icon: Brain,
    title: "AI agents & multimodal",
    body:
      "Agentic systems with tool use, voice, vision and multimodal reasoning — wired to your data and workflows.",
    tags: ["Claude", "OpenAI", "MCP", "LangGraph"],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    icon: Sparkles,
    title: "RAG pipelines",
    body:
      "Retrieval systems that actually retrieve. Embedding strategy, reranking, evals and continuous improvement.",
    tags: ["pgvector", "Pinecone", "BM25", "Evals"],
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: Brain,
    title: "Training & fine-tuning",
    body:
      "Custom model training, fine-tunes, distillation and inference optimization for your domain.",
    tags: ["LoRA", "PEFT", "vLLM", "Triton"],
    accent: "from-rose-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Mobile development",
    body:
      "Native iOS, Android and React Native apps that feel native and ship through the stores cleanly.",
    tags: ["Swift", "Kotlin", "Expo", "React Native"],
    accent: "from-cyan-500 to-blue-500",
  },
  {
    icon: MonitorSmartphone,
    title: "Desktop applications",
    body:
      "Cross-platform desktop apps with Electron, Tauri or native Swift/C++ for performance-critical work.",
    tags: ["Tauri", "Electron", "Swift", "Rust"],
    accent: "from-fuchsia-500 to-purple-500",
  },
  {
    icon: Puzzle,
    title: "Browser extensions",
    body:
      "Chrome, Firefox and Safari extensions with secure messaging, content scripts and storefront submission.",
    tags: ["MV3", "WebExtensions", "Vite", "Safari"],
    accent: "from-lime-500 to-emerald-500",
  },
  {
    icon: Cloud,
    title: "DevOps & CI/CD",
    body:
      "Cloud, Kubernetes, IaC and CI/CD pipelines that make every push a calm, observable deploy.",
    tags: ["AWS", "GCP", "Terraform", "K8s"],
    accent: "from-indigo-500 to-violet-500",
  },
  {
    icon: Wrench,
    title: "Maintenance & evolution",
    body:
      "Inherit existing codebases, modernize them, add features and run them with SLOs you can trust.",
    tags: ["Audits", "Refactors", "On-call", "SLOs"],
    accent: "from-slate-500 to-zinc-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What we build"
          title={
            <>
              One studio.{" "}
              <span className="text-gradient">Every layer of the stack.</span>
            </>
          }
          description="From the first prototype to the platform you'll run for years — we cover the whole engineering spectrum so you don't have to coordinate five vendors."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  body,
  tags,
  accent,
  index,
}: (typeof SERVICES)[number] & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className="group relative card-lift rounded-3xl border border-border bg-white p-6 overflow-hidden"
    >
      <div
        className={`absolute -top-20 -right-20 size-48 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`}
      />
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]`}
        >
          <Icon className="size-5" />
        </span>
        <h3 className="font-display text-xl font-semibold tracking-tight">
          {title}
        </h3>
      </div>
      <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{body}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center rounded-full bg-surface-2 border border-border px-2.5 py-1 text-[11px] font-medium text-foreground/70"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-foreground/70"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] tracking-tight font-semibold"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 text-base sm:text-lg text-foreground/70 max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
