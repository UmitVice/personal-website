// Request routing for the static export: apex -> www, and unprefixed page
// URLs -> the visitor's locale. Kept free of Workers-only globals so it can
// be unit tested with Node's test runner (see routing.test.js).

export const CANONICAL_HOST = "www.umitvice.com";
export const APEX_HOST = "umitvice.com";
export const LOCALES = ["en", "tr"];
export const DEFAULT_LOCALE = "en";
/** Written by the language switcher (src/i18n/config.ts LOCALE_COOKIE). */
export const LOCALE_COOKIE = "locale";

/** Countries that get Turkish by default. */
const TURKISH_COUNTRIES = new Set(["TR"]);

export function readCookie(header, name) {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() === name) return decodeURIComponent(part.slice(separator + 1).trim());
  }
  return undefined;
}

/** A saved choice wins; otherwise Turkey gets Turkish and everyone else English. */
export function pickLocale(request) {
  const saved = readCookie(request.headers.get("Cookie"), LOCALE_COOKIE);
  if (LOCALES.includes(saved)) return saved;

  const country = request.cf?.country ?? request.headers.get("CF-IPCountry");
  return country && TURKISH_COUNTRIES.has(country.toUpperCase()) ? "tr" : DEFAULT_LOCALE;
}

/**
 * Pages only exist under /en and /tr. Returns the path to prefix for the
 * root, legacy case-study URLs and legacy Open Graph images, or null when
 * the request should go straight to the static assets.
 */
export function unprefixedPagePath(pathname) {
  if (pathname === "/" || pathname === "") return "/";
  if (pathname === "/opengraph-image") return pathname;
  // Slugs are lowercase words and hyphens; files in /projects (images) have an extension.
  if (/^\/projects\/[a-z0-9-]+(\/opengraph-image|\/privacy|\/terms)?\/?$/.test(pathname)) return pathname;
  return null;
}

function redirect(location, status, headers = {}) {
  return new Response(null, { status, headers: { Location: location, ...headers } });
}

/**
 * Returns a redirect Response, or null to serve the request from assets.
 * Locale redirects are 302 and uncacheable because they depend on the
 * cookie and the visitor's country.
 */
export function route(request) {
  const url = new URL(request.url);

  if (url.hostname === APEX_HOST) {
    url.hostname = CANONICAL_HOST;
    return redirect(url.toString(), 308);
  }

  const path = unprefixedPagePath(url.pathname);
  if (path === null) return null;

  const locale = pickLocale(request);
  url.pathname = path === "/" ? `/${locale}` : `/${locale}${path}`;
  return redirect(url.toString(), 302, {
    "Cache-Control": "private, no-store",
    Vary: "Cookie, CF-IPCountry",
  });
}
