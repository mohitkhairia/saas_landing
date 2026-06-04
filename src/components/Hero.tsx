"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Cpu,
  Rocket,
  Star,
} from "lucide-react";
import { GithubIcon, FigmaIcon } from "./BrandIcons";

const LOGOS = ["Stripe", "Vercel", "Linear", "Notion", "Anthropic", "Supabase"];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative pt-32 lg:pt-36 pb-20 lg:pb-28 overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <Aurora />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/60 backdrop-blur px-3 py-1.5 text-xs font-medium text-foreground/70"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping-slow" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Now booking Q3 engagements
            <span className="text-foreground/30">·</span>
            <span className="text-accent">Senior engineers only</span>
          </motion.div>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight font-semibold">
            <SplitLine text="We engineer" delay={0.1} />
            <SplitLine
              text="ambitious software"
              delay={0.25}
              className="text-gradient"
            />
            <SplitLine text="end-to-end." delay={0.4} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-foreground/70 leading-relaxed"
          >
            Ashara Technowave — a senior engineering studio building full-stack
            products, AI agents, RAG systems, mobile apps, data analytics
            platforms and the infrastructure that ships them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/contact"
              className="btn-primary text-white text-sm font-medium px-5 py-3 rounded-full inline-flex items-center gap-1.5"
            >
              Start a project
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/#services"
              className="text-sm font-medium px-5 py-3 rounded-full inline-flex items-center gap-1.5 border border-border bg-white hover:bg-surface-2 transition"
            >
              Explore services
            </Link>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-12"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
              Teams we&apos;ve shipped with
            </p>
            <div className="mt-4 relative overflow-hidden">
              <div className="flex gap-10 whitespace-nowrap animate-marquee will-change-transform">
                {[...LOGOS, ...LOGOS].map((l, i) => (
                  <span
                    key={i}
                    className="text-foreground/50 text-lg font-display font-medium"
                  >
                    {l}
                  </span>
                ))}
              </div>
              <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent" />
              <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5 relative h-[520px] sm:h-[560px]">
          <HeroVisual reduce={!!reduce} />
        </div>
      </div>
    </section>
  );
}

function SplitLine({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
        className={`inline-block ${className}`}
      >
        {text}
      </motion.span>
    </span>
  );
}

function Aurora() {
  return (
    <>
      <div className="absolute -top-20 -left-20 size-[420px] rounded-full bg-slate-400/25 blur-3xl animate-blob" />
      <div className="absolute top-40 -right-24 size-[460px] rounded-full bg-slate-300/20 blur-3xl animate-blob [animation-delay:-4s]" />
      <div className="absolute bottom-0 left-1/3 size-[420px] rounded-full bg-gray-400/20 blur-3xl animate-blob [animation-delay:-8s]" />
    </>
  );
}

function HeroVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0">
      {/* Center disc */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[300px] sm:size-[360px] rounded-full bg-gradient-to-br from-white to-surface-2 border border-border shadow-[0_30px_80px_-30px_rgba(15,23,42,0.2)] flex items-center justify-center"
      >
        <div className="absolute inset-4 rounded-full border border-dashed border-foreground/10" />
        <div className="absolute inset-10 rounded-full border border-dashed border-foreground/10" />
        <div className="absolute inset-16 rounded-full border border-dashed border-foreground/10" />
        <motion.div
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <span
              key={i}
              style={{ transform: `rotate(${deg}deg) translateY(-150px)` }}
              className="absolute left-1/2 top-1/2 -ml-1 -mt-1 size-2 rounded-full bg-slate-600/70 sm:translate-y-0"
            />
          ))}
        </motion.div>
        <div className="relative size-24 rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#16213e] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_20px_40px_-12px_rgba(26,26,46,0.6)] flex items-center justify-center text-white">
          <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 8a4 4 0 1 0 4 4" />
            <path d="M12 4a8 8 0 1 0 8 8" />
            <path d="M16 12a4 4 0 0 0-4-4" opacity="0.7" />
          </svg>
          <span className="absolute -inset-2 rounded-[28px] glow-ring -z-10 animate-spin-slow" />
        </div>
      </motion.div>

      {/* Floating cards */}
      <FloatCard
        className="absolute top-4 left-2 sm:left-4"
        delay={0.6}
        drift={[0, 8]}
      >
        <CardCode />
      </FloatCard>

      <FloatCard
        className="absolute top-2 right-0 sm:right-4"
        delay={0.8}
        drift={[0, -10]}
      >
        <CardAgent />
      </FloatCard>

      <FloatCard
        className="absolute bottom-6 left-2 sm:left-6"
        delay={1}
        drift={[0, -6]}
      >
        <CardDeploy />
      </FloatCard>

      <FloatCard
        className="absolute bottom-12 right-2 sm:right-0"
        delay={1.2}
        drift={[0, 10]}
      >
        <CardReview />
      </FloatCard>

      {/* Tiny chips */}
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute top-1/2 -translate-y-1/2 left-0 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white border border-border shadow-sm px-2.5 py-1 text-xs font-medium animate-floaty"
      >
        <GithubIcon className="size-3.5" />
        main · CI green
      </motion.span>
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute top-1/3 right-0 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white border border-border shadow-sm px-2.5 py-1 text-xs font-medium animate-floaty [animation-delay:-2s]"
      >
        <FigmaIcon className="size-3.5" />
        Design → Code
      </motion.span>
    </div>
  );
}

function FloatCard({
  children,
  className,
  delay = 0,
  drift = [0, 6],
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  drift?: [number, number];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: drift[1], scale: 1 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: drift[1] - 4, scale: 1.02 }}
      className={`${className} animate-floaty`}
      style={{ animationDelay: `${-delay * 2}s` }}
    >
      {children}
    </motion.div>
  );
}

function CardCode() {
  return (
    <div className="w-56 rounded-2xl bg-[#0b1020] text-white p-3 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.4)] border border-white/10 font-mono text-[11px]">
      <div className="flex items-center gap-1.5 mb-2">
        <span className="size-2 rounded-full bg-red-400/80" />
        <span className="size-2 rounded-full bg-yellow-400/80" />
        <span className="size-2 rounded-full bg-green-400/80" />
        <span className="ml-2 text-white/40 text-[10px]">agent.ts</span>
      </div>
      <pre className="leading-snug">
        <span className="text-pink-400">export</span>{" "}
        <span className="text-violet-300">async</span>{" "}
        <span className="text-cyan-300">run</span>(
        <span className="text-orange-300">task</span>) {"{"}
        {"\n"}  <span className="text-white/60">{"// orchestrate tools"}</span>
        {"\n"}  <span className="text-pink-400">return</span>{" "}
        <span className="text-cyan-300">agent</span>.invoke(task);
        {"\n"}
        {"}"}
      </pre>
    </div>
  );
}

function CardAgent() {
  return (
    <div className="w-60 rounded-2xl bg-white p-3 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.18)] border border-border">
      <div className="flex items-center gap-2">
        <div className="size-8 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 grid place-items-center text-white">
          <Cpu className="size-4" />
        </div>
        <div>
          <p className="text-xs font-semibold">RAG Pipeline</p>
          <p className="text-[10px] text-foreground/50">Live · 142 docs ingested</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1">
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="h-2 rounded-full bg-slate-200 relative overflow-hidden"
          >
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: `${20 + ((i * 13) % 80)}%` }}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.05 }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-slate-700 to-slate-900 rounded-full"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

function CardDeploy() {
  return (
    <div className="w-56 rounded-2xl bg-white p-3 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.18)] border border-border">
      <div className="flex items-center gap-2">
        <div className="size-8 rounded-xl bg-emerald-500/15 grid place-items-center text-emerald-600">
          <Rocket className="size-4" />
        </div>
        <div>
          <p className="text-xs font-semibold">Deploy succeeded</p>
          <p className="text-[10px] text-foreground/50">prod · 1m 24s</p>
        </div>
      </div>
      <ul className="mt-3 space-y-1.5 text-[11px]">
        {[
          ["Build", "ok"],
          ["Tests", "ok"],
          ["Deploy", "ok"],
        ].map(([k, v]) => (
          <li key={k} className="flex justify-between">
            <span className="text-foreground/60">{k}</span>
            <span className="text-emerald-600 font-medium">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CardReview() {
  return (
    <div className="w-60 rounded-2xl bg-white p-3 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.18)] border border-border">
      <div className="flex items-center gap-2">
        <div className="size-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 grid place-items-center text-white">
          <Star className="size-4 fill-white" />
        </div>
        <div>
          <p className="text-xs font-semibold">Mohit · Principal Engineer</p>
          <div className="flex gap-0.5 text-slate-700">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3 fill-slate-700" />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-foreground/70 leading-snug">
        “We build AI-driven platforms and ship them fast. Eight weeks from
        concept to production.”
      </p>
    </div>
  );
}

