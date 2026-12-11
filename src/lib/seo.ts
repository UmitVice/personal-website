import type { Metadata } from "next";
import type { Profile } from "@/content/profile";
import type { CaseStudyProduct } from "@/content/projects";
import { type Locale, localeMeta, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { PERSON, SITE_UPDATED, SITE_URL, SOCIAL_LINKS, absoluteUrl } from "./site";

export const SITE_TITLE = `${PERSON.name} — ${PERSON.jobTitle}`;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Locale-wide defaults. Page-specific fields (canonical, Open Graph) come from `pageMetadata`. */
export function baseMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_TITLE, template: `%s · ${PERSON.name}` },
    description: getDictionary(locale).meta.description,
    applicationName: PERSON.name,
    authors: [{ name: PERSON.name, url: SITE_URL }],
    creator: PERSON.name,
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

/**
 * Canonical and hreflang URLs for a locale-independent path ("/" or
 * "/projects/x"). x-default points at the unprefixed URL, which the Worker
 * redirects by saved choice or country.
 */
export function alternateUrls(locale: Locale, path: string) {
  return {
    canonical: absoluteUrl(localePath(locale, path)),
    languages: {
      ...Object.fromEntries(locales.map((code) => [code, absoluteUrl(localePath(code, path))])),
      "x-default": absoluteUrl(path),
    },
  };
}

interface PageMetadataInput {
  locale: Locale;
  /** Locale-independent path, e.g. "/" or "/projects/vaniras". */
  path: string;
  /** Page title without the site suffix; omit for the home page. */
  title?: string;
  description: string;
  type: "profile" | "article";
  modifiedTime?: string;
}

/**
 * Canonical URL, hreflang alternates, Open Graph and Twitter fields for one
 * page. Next merges metadata shallowly, so every page sets these itself.
 */
export function pageMetadata({ locale, path, title, description, type, modifiedTime }: PageMetadataInput): Metadata {
  const alternates = alternateUrls(locale, path);
  const url = alternates.canonical;
  const fullTitle = title ? `${title} · ${PERSON.name}` : SITE_TITLE;
  const shared = {
    url,
    title: fullTitle,
    description,
    siteName: PERSON.name,
    locale: localeMeta[locale].ogLocale,
    alternateLocale: locales.filter((code) => code !== locale).map((code) => localeMeta[code].ogLocale),
  };

  return {
    title: title ?? { absolute: SITE_TITLE },
    description,
    alternates,
    openGraph:
      type === "profile"
        ? { ...shared, type: "profile", firstName: PERSON.givenName, lastName: PERSON.familyName }
        : { ...shared, type: "article", modifiedTime, authors: [SITE_URL] },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

const KNOWS_ABOUT = [
  "Artificial intelligence",
  "Large language models",
  "Retrieval-augmented generation",
  "Machine learning",
  "Probabilistic forecasting",
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Cloud infrastructure",
];

function personNode(locale: Locale, profile: Profile) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    alternateName: [PERSON.alternateName, PERSON.nativeName],
    givenName: PERSON.givenName,
    familyName: PERSON.familyName,
    jobTitle: PERSON.jobTitle,
    description: getDictionary(locale).meta.description,
    url: SITE_URL,
    image: absoluteUrl(PERSON.photo),
    email: `mailto:${PERSON.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: ["tr", "en"],
    alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
  };
}

export function homeJsonLd(locale: Locale, profile: Profile) {
  const url = absoluteUrl(localePath(locale));
  const inLanguage = localeMeta[locale].htmlLang;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: PERSON.name,
        alternateName: PERSON.alternateName,
        inLanguage: locales.map((code) => localeMeta[code].htmlLang),
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: SITE_TITLE,
        description: getDictionary(locale).meta.description,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        dateModified: SITE_UPDATED,
        inLanguage,
      },
      personNode(locale, profile),
    ],
  };
}

export function caseStudyJsonLd(locale: Locale, product: CaseStudyProduct) {
  const { caseStudy } = product;
  const { schema } = caseStudy;
  const dictionary = getDictionary(locale);
  const url = absoluteUrl(localePath(locale, `/projects/${product.slug}`));
  const softwareId = `${url}#software`;
  const liveUrl = product.links.find((link) => link.kind === "live")?.href;
  const inLanguage = localeMeta[locale].htmlLang;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: `${caseStudy.seoTitle} · ${PERSON.name}`,
        description: caseStudy.seoDescription,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": softwareId },
        author: { "@id": PERSON_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        dateModified: caseStudy.updatedAt,
        inLanguage,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dictionary.caseStudy.home, item: absoluteUrl(localePath(locale)) },
          { "@type": "ListItem", position: 2, name: product.name, item: url },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: product.name,
        description: product.summary,
        url: liveUrl,
        applicationCategory: schema.applicationCategory,
        operatingSystem: "Web",
        inLanguage,
        creator: { "@id": PERSON_ID },
        ...(schema.isAccessibleForFree
          ? { isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
          : {}),
      },
      ...(schema.codeRepository
        ? [
            {
              "@type": "SoftwareSourceCode",
              "@id": `${url}#source`,
              name: `${product.name} source code`,
              codeRepository: schema.codeRepository,
              programmingLanguage: schema.programmingLanguage,
              license: schema.license,
              author: { "@id": PERSON_ID },
              targetProduct: { "@id": softwareId },
            },
          ]
        : []),
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PERSON.name,
        alternateName: [PERSON.alternateName, PERSON.nativeName],
        jobTitle: PERSON.jobTitle,
        url: SITE_URL,
        sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
      },
    ],
  };
}
