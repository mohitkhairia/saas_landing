"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Compass,
  PencilRuler,
  Hammer,
  Rocket,
  LineChart,
} from "lucide-react";
import { SectionHeader } from "./Services";

const STEPS = [
  {
    icon: Compass,
    title: "Discover",
    body:
      "Two-week immersion: stakeholder interviews, technical audit, success metrics and a written proposal you can take to your board.",
  },
  {
    icon: PencilRuler,
    title: "Design",
    body:
      "Architecture, UX flows and a working prototype. Every assumption is tested against real users and your real data.",
  },
  {
    icon: Hammer,
    title: "Build",
    body:
      "Senior engineers, demo-driven sprints and pull requests you can actually review. No black boxes, no surprises.",
  },
  {
    icon: Rocket,
    title: "Ship",
    body:
      "CI/CD, infrastructure-as-code, observability and runbooks land before launch — not after the first incident.",
  },
  {
    icon: LineChart,
    title: "Evolve",
    body:
      "We stay on as a small embedded team — measuring, iterating and shipping the next thing you didn't have time for.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative py-24 lg:py-32 bg-surface-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How we work"
          title={
            <>
              A senior team. <span className="text-gradient">A clear path.</span>
            </>
          }
          description="We've shipped enterprise software for years. The process below is the one that's worked across every domain we've touched."
        />

        <div ref={ref} className="relative mt-16">
          {/* Spine */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-border" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-6 lg:left-1/2 top-0 w-px bg-gradient-to-b from-slate-800 to-slate-500"
          />

          <ul className="space-y-12">
            {STEPS.map((s, i) => (
              <Step key={s.title} {...s} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Step({
  icon: Icon,
  title,
  body,
  index,
}: (typeof STEPS)[number] & { index: number }) {
  const isLeft = index % 2 === 0;
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="relative grid lg:grid-cols-2 gap-6 lg:gap-12"
    >
      {/* Node */}
      <span className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-2 size-4 rounded-full bg-white border-2 border-slate-800 shadow-[0_0_0_6px_rgba(26,26,46,0.1)]" />

      <div
        className={`pl-14 lg:pl-0 ${
          isLeft ? "lg:text-right lg:pr-12" : "lg:col-start-2 lg:pl-12"
        }`}
      >
        <div
          className={`inline-flex items-center gap-2 ${
            isLeft ? "lg:flex-row-reverse" : ""
          }`}
        >
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-white border border-border text-accent shadow-sm">
            <Icon className="size-5" />
          </span>
          <span className="font-mono text-xs text-foreground/50">
            0{index + 1}
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-foreground/70 max-w-md leading-relaxed">
          {body}
        </p>
      </div>
    </motion.li>
  );
}
