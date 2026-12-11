import { Geist, Geist_Mono } from "next/font/google";

// latin-ext carries the Turkish letters (ğ, ş, ı, İ).
export const geistSans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

export const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

export const fontClassName = `${geistSans.variable} ${geistMono.variable}`;
