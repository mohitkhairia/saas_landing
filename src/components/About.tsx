"use client";

import { motion } from "framer-motion";
import { Users, Code2, GitBranch, Globe } from "lucide-react";
import { SectionHeader } from "./Services";

const STATS = [
  { value: "7+", label: "senior engineers" },
  { value: "40+", label: "products shipped" },
  { value: "9", label: "years in production" },
  { value: "3", label: "cities covered" },
];

const PILLARS = [
  {
    icon: Users,
    title: "A real team, not a marketplace",
    body:
      "Every engineer is full-time and senior. You meet the people who will build your product before you sign anything.",
  },
  {
    icon: Code2,
    title: "Polyglots by choice",
    body:
      "TypeScript, Python, Go, Rust, Swift, Kotlin. We pick the right tool for the job — and we've shipped them all in production.",
  },
  {
    icon: GitBranch,
    title: "Open by default",
    body:
      "You own the code, the infrastructure, the secrets. Our work is reviewable, documented and easy to take in-house.",
  },
  {
    icon: Globe,
    title: "Built across timezones",
    body:
      "We work in overlapping shifts across New Delhi, Bengaluru and Jaipur — so progress doesn't sleep when you do.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="About us"
              title={
                <>
                  We&apos;re an organization of{" "}
                  <span className="text-gradient">engineers</span>, not a
                  freelancer roster.
                </>
              }
              description="Ashara Technowave is a distributed engineering studio of senior developers across web, mobile, AI, infrastructure and design. We embed with your team and ship like one of your own."
            />

            <div className="mt-10 grid grid-cols-2 gap-6">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-white p-5"
                >
                  <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm text-foreground/60">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="card-lift relative rounded-3xl border border-border bg-gradient-to-br from-white to-surface-2 p-6"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <p.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <TeamStrip />
      </div>
    </section>
  );
}

function TeamStrip() {
  const members = [
    { name: "Mohit K.", role: "Principal Engineer · AI & Platform Architecture", color: "from-slate-700 to-slate-900" },
    { name: "Arun U.", role: "Staff Frontend Engineer · Full-Stack", color: "from-gray-700 to-gray-900" },
    { name: "Hemant S.", role: "Staff Backend Engineer · Distributed Systems", color: "from-zinc-700 to-zinc-900" },
    { name: "Priyanshi S.", role: "Data Analyst · Insights & Analytics", color: "from-neutral-700 to-neutral-900" },
    { name: "Sujal G.", role: "Mobile Engineer · iOS & Android", color: "from-stone-700 to-stone-900" },
    { name: "Pushpendra S.", role: "Research & Operations", color: "from-slate-600 to-slate-800" },
    { name: "Gaurav Y.", role: "Business Analyst · Strategy & Marketing", color: "from-gray-600 to-gray-800" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-16 rounded-3xl border border-border bg-white p-6 sm:p-8"
    >
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
            A few faces
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
            The kind of people you&apos;ll work with
          </h3>
        </div>
        <div className="flex -space-x-3">
          {members.slice(0, 5).map((m, i) => (
            <span
              key={i}
              className={`size-10 rounded-full ring-4 ring-white bg-gradient-to-br ${m.color} grid place-items-center text-white text-xs font-semibold`}
            >
              {m.name.split(" ")[0]?.[0]}
              {m.name.split(" ")[1]?.[0]}
            </span>
          ))}
          <span className="size-10 rounded-full ring-4 ring-white bg-foreground text-white grid place-items-center text-xs font-semibold">
            +5
          </span>
        </div>
      </div>

      <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {members.map((m) => (
          <li
            key={m.name}
            className="flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-3"
          >
            <span
              className={`size-9 shrink-0 rounded-full bg-gradient-to-br ${m.color} grid place-items-center text-white text-xs font-semibold`}
            >
              {m.name.split(" ")[0]?.[0]}
              {m.name.split(" ")[1]?.[0]}
            </span>
            <div>
              <p className="text-sm font-semibold">{m.name}</p>
              <p className="text-xs text-foreground/60">{m.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
