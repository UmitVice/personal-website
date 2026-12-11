import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/content/projects";
import { type Locale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { BrowserFrame } from "./browser-frame";
import { ExternalLink } from "./external-link";
import { ProductVisual } from "./product-visual";

interface ProductSlideProps {
  locale: Locale;
  product: Product;
  index: number;
  total: number;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ProductSlide({ locale, product, index, total }: ProductSlideProps) {
  const t = getDictionary(locale).slide;
  const caseStudyHref = product.caseStudy ? localePath(locale, `/projects/${product.slug}`) : undefined;
  const liveHref = product.links.find((link) => link.kind === "live")?.href;

  const frame = (
    <BrowserFrame host={product.host}>
      <ProductVisual locale={locale} product={product} sizes="(max-width: 900px) 86vw, 620px" decorative />
    </BrowserFrame>
  );

  return (
    <article
      id={product.slug}
      className={`slide slide-${product.tone}`}
      role="group"
      aria-roledescription="slide"
      aria-label={format(t.position, { index: index + 1, count: total, name: product.name })}
    >
      <div className="slide-copy">
        <p className="slide-meta">
          <span>
            {pad(index + 1)} / {pad(total)}
          </span>
          <span className="slide-status">{product.status}</span>
        </p>
        <h3 className="slide-title">{product.name}</h3>
        <p className="slide-tagline">{product.tagline}</p>
        <p className="slide-role">{product.role}</p>

        <ul className="slide-highlights">
          {product.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <ul className="chips chips-dark" aria-label={format(t.focusAreas, { name: product.name })}>
          {product.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="slide-actions">
          {caseStudyHref && (
            <Link className="button button-primary" href={caseStudyHref}>
              {t.readCaseStudy}
              <span className="sr-only">: {product.name}</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
          {product.links.map((link) => (
            <ExternalLink
              key={link.href}
              className="text-link"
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

      {/* The preview repeats the links above, so it is hidden from keyboard and screen readers. */}
      {caseStudyHref ? (
        <Link className="slide-visual" href={caseStudyHref} tabIndex={-1} aria-hidden="true">
          {frame}
        </Link>
      ) : liveHref ? (
        <a className="slide-visual" href={liveHref} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          {frame}
        </a>
      ) : (
        <div className="slide-visual" aria-hidden="true">
          {frame}
        </div>
      )}
    </article>
  );
}
