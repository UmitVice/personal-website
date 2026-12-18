import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { angelEventLegal, legalDocIds, type LegalDocId } from "@/content/legal/angel-event";
import { getCaseStudy } from "@/content/projects";
import { isLocale, localePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/lib/seo";

interface LegalPageProps {
  params: Promise<{ locale: string; slug: string; doc: string }>;
}

/** Products with their own legal pages. */
const LEGAL = { "angel-event": angelEventLegal } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(LEGAL).flatMap((slug) => legalDocIds.map((doc) => ({ locale, slug, doc }))),
  );
}

async function resolve(params: LegalPageProps["params"]) {
  const { locale, slug, doc } = await params;
  if (!isLocale(locale) || !(slug in LEGAL) || !legalDocIds.includes(doc as LegalDocId)) return undefined;
  const product = getCaseStudy(locale, slug);
  if (!product) return undefined;
  return { locale, slug, product, docId: doc, doc: LEGAL[slug as keyof typeof LEGAL][locale][doc as LegalDocId] };
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};
  const { locale, slug, docId, doc } = resolved;
  return pageMetadata({
    locale,
    path: `/projects/${slug}/${docId}`,
    title: doc.title,
    description: doc.description,
    type: "article",
    modifiedTime: doc.updated,
  });
}

/** Renders **bold** and [text](url) inside one line of legal copy. */
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1] !== undefined) {
      parts.push(<strong key={index}>{inline(match[1])}</strong>);
    } else {
      const href = match[3] ?? "";
      const label = match[2] ?? href;
      const external = /^(https?:|mailto:)/.test(href);
      parts.push(
        external ? (
          <a key={index} className="text-link" href={href} rel="noopener noreferrer" target={href.startsWith("mailto:") ? undefined : "_blank"}>
            {label}
          </a>
        ) : (
          <Link key={index} className="text-link" href={href}>
            {label}
          </Link>
        ),
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function formatDate(locale: Locale, iso: string) {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { dateStyle: "long" }).format(new Date(iso));
}

export default async function LegalPage({ params }: LegalPageProps) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  const { locale, slug, product, doc } = resolved;
  const t = getDictionary(locale).caseStudy;
  const updatedLabel = locale === "tr" ? "Son güncelleme" : "Last updated";

  return (
    <article className="case">
      <header className={`case-hero slide-${product.tone}`}>
        <nav className="breadcrumb" aria-label={t.breadcrumb}>
          <ol>
            <li>
              <Link href={localePath(locale)}>{t.home}</Link>
            </li>
            <li>
              <Link href={localePath(locale, `/projects/${slug}`)} lang="en">
                {product.name}
              </Link>
            </li>
            <li aria-current="page">{doc.title.split(": ").pop()}</li>
          </ol>
        </nav>
        <h1 className="case-title">{doc.title}</h1>
        <p className="case-tagline">
          {updatedLabel}: <time dateTime={doc.updated}>{formatDate(locale, doc.updated)}</time>
        </p>
        {doc.intro.map((line) => (
          <p key={line} className="case-summary">
            {inline(line)}
          </p>
        ))}
      </header>

      <div className="case-body">
        {doc.sections.map((section) => (
          <section key={section.heading} className="case-section">
            <h2>{section.heading}</h2>
            <div className="case-section-content">
              {section.paragraphs?.map((line) => (
                <p key={line}>{inline(line)}</p>
              ))}
              {section.bullets && (
                <ul className="case-list">
                  {section.bullets.map((line) => (
                    <li key={line}>{inline(line)}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
