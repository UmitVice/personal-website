import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { BrowserFrame } from "@/components/browser-frame";
import { CaseGallery, CaseSectionContent, CaseStack } from "@/components/case-study";
import { ExternalLink } from "@/components/external-link";
import { JsonLd } from "@/components/json-ld";
import { ProductVisual } from "@/components/product-visual";
import { caseStudySlugs, getCaseStudies, getCaseStudy } from "@/content/projects";
import { isLocale, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { MAILTO, PERSON } from "@/lib/site";

interface CaseStudyPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => caseStudySlugs.map((slug) => ({ locale, slug })));
}

async function resolve(params: CaseStudyPageProps["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return undefined;
  const product = getCaseStudy(locale, slug);
  return product ? { locale, product } : undefined;
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};
  const { locale, product } = resolved;

  return pageMetadata({
    locale,
    path: `/projects/${product.slug}`,
    title: product.caseStudy.seoTitle,
    description: product.caseStudy.seoDescription,
    type: "article",
    modifiedTime: product.caseStudy.updatedAt,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  const { locale, product } = resolved;

  const t = getDictionary(locale).caseStudy;
  const { caseStudy } = product;
  const caseStudies = getCaseStudies(locale);
  const position = caseStudies.findIndex((item) => item.slug === product.slug);
  const nextProduct = caseStudies[(position + 1) % caseStudies.length];
  const liveLink = product.links.find((link) => link.kind === "live");
  const workHref = localePath(locale, `/#${product.slug}`);

  return (
    <>
      <JsonLd data={caseStudyJsonLd(locale, product)} />

      <article className="case">
        <header className={`case-hero slide-${product.tone}`}>
          <nav className="breadcrumb" aria-label={t.breadcrumb}>
            <ol>
              <li>
                <Link href={localePath(locale)}>{t.home}</Link>
              </li>
              <li>
                <Link href={workHref}>{t.work}</Link>
              </li>
              <li aria-current="page" lang="en">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="case-hero-grid">
            <div>
              <p className="slide-meta">
                <span>{t.eyebrow}</span>
                <span className="slide-status">{product.status}</span>
              </p>
              <h1 className="case-title">{product.name}</h1>
              <p className="case-tagline">{product.tagline}</p>
              <p className="case-summary">{product.summary}</p>
              <div className="slide-actions">
                {product.links.map((link) => (
                  <ExternalLink
                    key={link.href}
                    className={link.kind === "live" ? "button button-primary" : "text-link"}
                    href={link.href}
                    locale={locale}
                    context={product.name}
                  >
                    {link.label}
                  </ExternalLink>
                ))}
                {product.sourceNote && <span className="source-note">{product.sourceNote}</span>}
              </div>
            </div>

            <dl className="case-facts">
              {caseStudy.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="case-visual">
            <BrowserFrame host={product.host}>
              <ProductVisual locale={locale} product={product} sizes="(max-width: 900px) 92vw, 1180px" eager />
            </BrowserFrame>
          </div>
        </header>

        <div className="case-body">
          {caseStudy.sections.map((section, index) => (
            <div key={section.heading}>
              <section className="case-section" aria-labelledby={`section-${index}`}>
                <h2 id={`section-${index}`}>{section.heading}</h2>
                <CaseSectionContent section={section} />
              </section>
              {index === 1 && caseStudy.pullQuote && (
                <blockquote className="case-quote">
                  <p>{caseStudy.pullQuote}</p>
                </blockquote>
              )}
            </div>
          ))}

          {caseStudy.stack && <CaseStack stack={caseStudy.stack} />}
          {caseStudy.gallery && <CaseGallery gallery={caseStudy.gallery} />}

          {caseStudy.callout && (
            <aside className="case-callout" aria-labelledby="callout-title">
              <h2 id="callout-title">{caseStudy.callout.title}</h2>
              <p>{caseStudy.callout.body}</p>
              {liveLink && (
                <ExternalLink className="button button-dark" href={liveLink.href} locale={locale} context={product.name}>
                  {format(t.tryProduct, { name: product.name })}
                </ExternalLink>
              )}
            </aside>
          )}

          {caseStudy.disclaimer && <p className="case-disclaimer">{caseStudy.disclaimer}</p>}
        </div>

        <nav className="case-nav" aria-label={t.moreWork}>
          <Link className="case-back" href={workHref}>
            <ArrowLeft aria-hidden="true" /> {t.allWork}
          </Link>
          {nextProduct && nextProduct.slug !== product.slug && (
            <Link className="case-next" href={localePath(locale, `/projects/${nextProduct.slug}`)}>
              <span>{t.next}</span>
              <strong>
                {nextProduct.name} <ArrowRight aria-hidden="true" />
              </strong>
            </Link>
          )}
        </nav>
      </article>

      <section className="contact-section case-contact" aria-labelledby="case-contact-title">
        <p className="section-label">
          <Mail aria-hidden="true" /> {getDictionary(locale).home.contact.label}
        </p>
        <h2 id="case-contact-title">{t.contactTitle}</h2>
        <p>{t.contactBody}</p>
        <div className="contact-actions">
          <a className="button button-dark" href={MAILTO}>
            {PERSON.email} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
