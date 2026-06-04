import type { Metadata } from "next";
import About from "@/components/About";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About — Ashara Technowave",
  description:
    "A distributed engineering studio of senior developers. Meet the team that ships full-stack web, AI, mobile, desktop and DevOps for ambitious clients.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            An organization of <span className="text-gradient">engineers</span>{" "}
            — built to ship enterprise software.
          </>
        }
        description="We're a distributed studio of senior developers across web, mobile, AI, infrastructure and design. We bring the discipline of an internal engineering team — without the multi-year hire."
      />
      <About />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
