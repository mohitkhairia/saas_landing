import Link from "next/link";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { SITE } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-border bg-white">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="size-9 rounded-xl bg-gradient-to-br from-[#1a1a2e] to-[#16213e] grid place-items-center text-white">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 8a4 4 0 1 0 4 4" />
                <path d="M12 4a8 8 0 1 0 8 8" />
                <path d="M16 12a4 4 0 0 0-4-4" opacity="0.7" />
              </svg>
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              {SITE.name}
              <span className="text-accent">.</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-foreground/70 max-w-md leading-relaxed">
            Ashara Technowave is a senior engineering studio. We build
            full-stack products, AI systems, mobile apps, data analytics
            platforms and the infrastructure that ships them.
          </p>
          <div className="mt-6 flex items-center gap-2">
            {[
              { icon: GithubIcon, href: "#" },
              { icon: LinkedinIcon, href: "#" },
              { icon: XIcon, href: "#" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                aria-label="social"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground/70 hover:text-foreground hover:bg-surface-2 transition"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Studio"
          links={[
            { label: "Services", href: "/#services" },
            { label: "Process", href: "/#process" },
            { label: "Work", href: "/#work" },
            { label: "About", href: "/about" },
          ]}
        />
        <FooterCol
          title="Engagements"
          links={[
            { label: "Build from scratch", href: "/contact" },
            { label: "Maintenance", href: "/contact" },
            { label: "AI / RAG retainer", href: "/contact" },
            { label: "Embedded squads", href: "/contact" },
          ]}
        />
        <FooterCol
          title="Contact"
          links={[
            { label: SITE.email, href: `mailto:${SITE.email}` },
            { label: SITE.phone, href: `tel:${SITE.phone.replace(/[^+\d]/g, "")}` },
            { label: SITE.location, href: "/contact" },
          ]}
        />
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/55">
          <p>
            © {new Date().getFullYear()} {SITE.name} Studio. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/contact" className="hover:text-foreground transition">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-foreground transition">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="lg:col-span-2">
      <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-foreground/75 hover:text-foreground transition"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
