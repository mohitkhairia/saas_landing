import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#process", label: "Process" },
  { href: "/#work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export const SITE = {
  name: "Northwave",
  tagline: "Engineering studio",
  email: "hello@northwave.studio",
  phone: "+1 (415) 555-0142",
  location: "Remote · San Francisco · Berlin · Bengaluru",
};
