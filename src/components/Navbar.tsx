"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE, cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const radius = useTransform(scrollY, [0, 80], [0, 24]);
  const margin = useTransform(scrollY, [0, 80], [0, 12]);
  const maxWidth = useTransform(scrollY, [0, 80], [1600, 1120]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      style={{
        marginTop: margin,
        maxWidth,
        borderRadius: radius,
      }}
      className={cn(
        "fixed top-0 left-0 right-0 mx-auto z-50 transition-colors backdrop-blur-xl",
        scrolled
          ? "bg-white/75 border border-border shadow-[0_8px_32px_-12px_rgba(15,23,42,0.12)]"
          : "bg-white/40 border border-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Logo />
          <span className="font-display text-lg font-semibold tracking-tight">
            {SITE.name}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="btn-primary text-white text-sm font-medium px-4 py-2 rounded-full inline-flex items-center gap-1.5 transition"
          >
            Start a project
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden inline-flex items-center justify-center size-10 rounded-full bg-white border border-border"
        >
          <AnimatePresence initial={false} mode="wait">
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="size-5" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="size-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-t border-border bg-white/95 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-3 rounded-xl text-base font-medium hover:bg-surface-2 transition"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 btn-primary text-white text-sm font-medium px-4 py-3 rounded-full inline-flex items-center justify-center gap-1.5"
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Logo() {
  return (
    <span className="relative inline-flex items-center justify-center size-9 rounded-xl bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white shadow-[0_4px_16px_-4px_rgba(15,23,42,0.5)]">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 8a4 4 0 1 0 4 4" opacity="0.95" />
        <path d="M12 4a8 8 0 1 0 8 8" opacity="0.95" />
        <path d="M16 12a4 4 0 0 0-4-4" opacity="0.7" />
      </svg>
      <span className="absolute -inset-1 rounded-2xl glow-ring opacity-40 -z-10 animate-spin-slow" />
    </span>
  );
}
