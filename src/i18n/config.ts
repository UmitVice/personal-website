/**
 * Locale settings shared by routing, metadata and the language switcher.
 *
 * Every page lives under a locale prefix (/en, /tr). Unprefixed URLs are
 * redirected by the Cloudflare Worker (see cloudflare/locale.js), which reads
 * the same cookie the switcher writes.
 */

export const locales = ["en", "tr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie that stores an explicit language choice; it wins over geolocation. */
export const LOCALE_COOKIE = "locale";

export const localeMeta: Record<
  Locale,
  { label: string; name: string; htmlLang: string; ogLocale: string; intl: string }
> = {
  en: { label: "EN", name: "English", htmlLang: "en", ogLocale: "en_US", intl: "en-US" },
  tr: { label: "TR", name: "Türkçe", htmlLang: "tr", ogLocale: "tr_TR", intl: "tr-TR" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefixes a site path ("/", "/projects/x", "/#work") with a locale. */
export function localePath(locale: Locale, path = "/"): string {
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** The other locale, used by the switcher. */
export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "tr" : "en";
}
