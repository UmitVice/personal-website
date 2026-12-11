"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { LOCALE_COOKIE, type Locale, isLocale, localeMeta, locales } from "@/i18n/config";

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Same page in another locale: /en/projects/x -> /tr/projects/x. */
function swapLocale(pathname: string, locale: Locale): string {
  const [, first, ...rest] = pathname.split("/");
  const tail = first && isLocale(first) ? rest : [first, ...rest].filter(Boolean);
  return `/${[locale, ...tail].join("/")}`.replace(/\/$/, "");
}

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  switchLabel: string;
}

/**
 * TR | EN links. Choosing a language stores it in a cookie that the Worker
 * honours over geolocation, then opens the same page (and section) in it.
 */
export function LanguageSwitcher({ locale, label, switchLabel }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;

  const choose = (event: MouseEvent<HTMLAnchorElement>, target: Locale) => {
    event.preventDefault();
    document.cookie = `${LOCALE_COOKIE}=${target}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax; Secure`;
    if (target !== locale) window.location.assign(`${event.currentTarget.pathname}${window.location.hash}`);
  };

  return (
    <nav className="language-switcher" aria-label={label}>
      {[...locales].reverse().map((code) => {
        const current = code === locale;
        return (
          <a
            key={code}
            href={swapLocale(pathname, code)}
            hrefLang={localeMeta[code].htmlLang}
            lang={localeMeta[code].htmlLang}
            aria-current={current ? "true" : undefined}
            aria-label={localeMeta[code].name}
            title={current ? undefined : switchLabel}
            onClick={(event) => choose(event, code)}
          >
            {localeMeta[code].label}
          </a>
        );
      })}
    </nav>
  );
}
