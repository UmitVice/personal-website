import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Locale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { MAILTO, PERSON } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";

const sections = ["work", "experience", "capabilities", "contact"] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).layout;

  return (
    <header className="site-header">
      <Link className="wordmark" href={localePath(locale)} aria-label={format(t.homeLabel, { name: PERSON.name })}>
        <span className="wordmark-mark" aria-hidden="true">
          UV
        </span>
        <span className="wordmark-copy">
          <strong>{PERSON.name}</strong>
          <small lang="en">{t.wordmarkRole}</small>
        </span>
      </Link>

      <nav className="site-nav" aria-label={t.primaryNav}>
        {sections.map((section) => (
          <Link key={section} href={localePath(locale, `/#${section}`)}>
            {t.nav[section]}
          </Link>
        ))}
      </nav>

      <div className="header-end">
        <LanguageSwitcher locale={locale} label={t.language} switchLabel={t.switchTo} />
        <a className="header-cta" href={MAILTO}>
          <span className="header-cta-label">{t.emailCta}</span> <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
