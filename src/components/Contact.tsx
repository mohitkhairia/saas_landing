"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import ContactForm from "./ContactForm";
import { SITE } from "@/lib/utils";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute -top-40 left-1/4 size-[480px] rounded-full bg-violet-300/20 blur-3xl animate-blob" />
        <div className="absolute -bottom-40 right-1/4 size-[480px] rounded-full bg-pink-300/20 blur-3xl animate-blob [animation-delay:-5s]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-foreground/70"
          >
            <Sparkles className="size-3.5 text-accent" />
            Get in touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight font-semibold"
          >
            Tell us what you&apos;re <span className="text-gradient">building</span>.
          </motion.h2>
          <p className="mt-5 text-foreground/70 leading-relaxed max-w-md">
            Share a few details and a founder will reply within one business
            day. No bots, no SDR sequence — a real engineer reads every message.
          </p>

          <ul className="mt-8 space-y-4">
            <ContactRow icon={Mail} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
            <ContactRow icon={Phone} label="Phone" value={SITE.phone} href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`} />
            <ContactRow icon={MapPin} label="Where" value={SITE.location} />
          </ul>

          <div className="mt-10 rounded-3xl border border-border bg-white p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
              What happens next
            </p>
            <ol className="mt-3 space-y-2 text-sm text-foreground/75">
              {[
                "We reply with two or three diagnostic questions.",
                "We schedule a 30-minute scoping call within the week.",
                "You get a written proposal with timeline and budget.",
              ].map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="size-5 mt-0.5 rounded-full bg-accent-soft text-accent grid place-items-center text-[11px] font-semibold">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Body = (
    <div className="flex items-center gap-3 group">
      <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-foreground/50">
          {label}
        </p>
        <p className="text-sm font-medium group-hover:text-accent transition-colors">
          {value}
        </p>
      </div>
    </div>
  );
  if (href) return <li><a href={href}>{Body}</a></li>;
  return <li>{Body}</li>;
}
