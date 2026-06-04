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
  name: "Ashara Technowave",
  tagline: "Engineering studio",
  email: "hello@asharatechnowave.com",
  phone: "+91 96806 05583",
  location: "Remote · New Delhi · Bengaluru · Jaipur",
};
