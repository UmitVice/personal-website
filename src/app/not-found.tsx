import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { PERSON } from "@/lib/site";
import { fontClassName } from "./fonts";

/**
 * Shell for unmatched URLs (exported as 404.html). The URL does not tell us
 * the visitor's language, so the page speaks both.
 */
export const metadata: Metadata = {
  title: `404 · ${PERSON.name}`,
  robots: { index: false, follow: true },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

const copy = [
  {
    lang: "en",
    label: "Error 404",
    title: "This page does not exist.",
    body: "The link may be broken, or the page may have moved.",
    home: "Back to home",
    href: "/en",
  },
  {
    lang: "tr",
    label: "Hata 404",
    title: "Bu sayfa bulunamadı.",
    body: "Bağlantı hatalı olabilir ya da sayfa taşınmış olabilir.",
    home: "Ana sayfaya dön",
    href: "/tr",
  },
] as const;

export default function NotFound() {
  return (
    <html lang="en" className={fontClassName}>
      <body>
        <header className="site-header site-header-minimal">
          <a className="wordmark" href="/">
            <span className="wordmark-mark" aria-hidden="true">
              UV
            </span>
            <span className="wordmark-copy">
              <strong>{PERSON.name}</strong>
              <small>Senior AI &amp; Full Stack</small>
            </span>
          </a>
        </header>
        <main id="main-content" className="not-found-pair">
          {copy.map((item) => (
            <section key={item.lang} lang={item.lang} className="not-found" aria-labelledby={`not-found-${item.lang}`}>
              <p className="section-label">{item.label}</p>
              <h1 id={`not-found-${item.lang}`}>{item.title}</h1>
              <p>{item.body}</p>
              <a className="button button-dark" href={item.href}>
                <ArrowLeft aria-hidden="true" /> {item.home}
              </a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
