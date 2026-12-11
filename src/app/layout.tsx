import type { Viewport } from "next";
import "./globals.css";
import "./rail.css";

/**
 * Pass-through root layout. The document shell (<html lang>, header, footer)
 * lives in [locale]/layout.tsx so every page gets the right language;
 * not-found.tsx renders its own shell for unmatched URLs.
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1118",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
