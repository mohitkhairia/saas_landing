import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact — Ashara Technowave",
  description:
    "Tell us what you're building. A founder will reply within one business day with two or three sharp questions and a proposal that fits.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something{" "}
            <span className="text-gradient">worth shipping</span>.
          </>
        }
        description="Share the details below — a founder will reply within one business day. Prefer email? hello@asharatechnowave.com works too."
      />
      <Contact />
    </>
  );
}
