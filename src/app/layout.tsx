import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ashara Technowave — Engineering teams that ship enterprise software",
  description:
    "Senior engineers building full-stack web apps, AI agents, RAG pipelines, mobile, desktop, extensions, and DevOps for ambitious teams.",
  keywords: [
    "web development agency",
    "full stack",
    "Next.js agency",
    "AI agents",
    "RAG pipelines",
    "DevOps",
    "CI/CD",
    "mobile app development",
  ],
  openGraph: {
    title: "Ashara Technowave",
    description:
      "Senior engineers building full-stack web, AI, mobile, desktop, and DevOps systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScroll />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
