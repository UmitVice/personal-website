import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { MAILTO, PERSON, SOCIAL_LINKS } from "@/lib/site";
import { ExternalLink } from "./external-link";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).layout;

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span className="wordmark-mark" aria-hidden="true">
          UV
        </span>
        <p>
          <strong>
            {PERSON.name} ({PERSON.alternateName})
          </strong>
          <span>
            {PERSON.jobTitle} · {t.location}
          </span>
        </p>
      </div>

      <nav className="footer-links" aria-label={t.footerNav}>
        <a href={MAILTO}>{PERSON.email}</a>
        <ExternalLink href={SOCIAL_LINKS.linkedin} locale={locale} me>
          LinkedIn
        </ExternalLink>
        <ExternalLink href={SOCIAL_LINKS.github} locale={locale} me>
          GitHub
        </ExternalLink>
      </nav>

      <p className="footer-copy">
        © {new Date().getFullYear()} {PERSON.name}
      </p>
    </footer>
  );
}
