"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const BUDGETS = [
  "< ₹25k",
  "₹25k – ₹75k",
  "₹75k – ₹200k",
  "₹200k – ₹500k",
  "₹500k+",
];

const SERVICES = [
  "Full-stack web",
  "Backend / APIs",
  "AI agents",
  "RAG pipelines",
  "Training / fine-tuning",
  "Mobile",
  "Desktop",
  "Browser extension",
  "DevOps / CI/CD",
  "Maintenance",
];

const TIMELINES = ["ASAP", "1–3 months", "3–6 months", "Just exploring"];

type State = "idle" | "submitting" | "success" | "error";

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const toggle = (s: string) => {
    const next = new Set(picked);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setPicked(next);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setErrorMsg(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      budget: String(data.get("budget") || ""),
      timeline: String(data.get("timeline") || ""),
      services: Array.from(picked).join(", "),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Something went wrong");
      }
      setState("success");
      form.reset();
      setPicked(new Set());
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`relative rounded-3xl border border-border bg-white p-6 sm:p-8 ${
        compact ? "" : "shadow-[0_24px_64px_-24px_rgba(15,23,42,0.18)]"
      }`}
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute opacity-0 pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Your name" name="name" required placeholder="Ada Lovelace" />
        <Field
          label="Work email"
          name="email"
          type="email"
          required
          placeholder="ada@yourcompany.com"
        />
        <Field
          label="Company"
          name="company"
          placeholder="Your company"
          className="sm:col-span-2"
        />
      </div>

      <div className="mt-5">
        <Label>What do you need built?</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const active = picked.has(s);
            return (
              <button
                type="button"
                key={s}
                onClick={() => toggle(s)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-accent text-white border-accent shadow-[0_4px_12px_-4px_rgba(26,26,46,0.4)]"
                    : "bg-white text-foreground/70 border-border hover:bg-surface-2"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <Select label="Budget" name="budget" options={BUDGETS} />
        <Select label="Timeline" name="timeline" options={TIMELINES} />
      </div>

      <div className="mt-5">
        <Label>Tell us about your project</Label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What are you trying to build, where are you stuck, and what does success look like?"
          className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition resize-none"
        />
      </div>

      <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
        <p className="text-xs text-foreground/50 max-w-xs">
          We reply within one business day. Everything you share stays
          confidential.
        </p>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="btn-primary text-white text-sm font-medium px-5 py-3 rounded-full inline-flex items-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {state === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <ArrowUpRight className="size-4" />
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {state === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
          >
            <CheckCircle2 className="size-5 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold">Thanks — we got it.</p>
              <p className="text-emerald-700/80">
                A founder will be in touch within one business day.
              </p>
            </div>
          </motion.div>
        )}
        {state === "error" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800"
          >
            <AlertCircle className="size-5 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold">We couldn&apos;t send that.</p>
              <p className="text-red-700/80">
                {errorMsg || "Try again or email hello@asharatechnowave.com directly."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">
      {children}
    </span>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <select
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition appearance-none"
      >
        <option value="" disabled>
          Select one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
