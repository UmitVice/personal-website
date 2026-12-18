import type { MetadataRoute } from "next";
import { angelEventLegal, legalDocIds } from "@/content/legal/angel-event";
import { caseStudySlugs, getCaseStudy } from "@/content/projects";
import { localePath, locales } from "@/i18n/config";
import { SITE_UPDATED, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Every page in every locale, each listing its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", lastModified: SITE_UPDATED, priority: 1 },
    ...caseStudySlugs.map((slug) => ({
      path: `/projects/${slug}`,
      lastModified: getCaseStudy("en", slug)?.caseStudy.updatedAt ?? SITE_UPDATED,
      priority: 0.8,
    })),
    ...legalDocIds.map((doc) => ({
      path: `/projects/angel-event/${doc}`,
      lastModified: angelEventLegal.en[doc].updated,
      priority: 0.3,
    })),
  ];

  return pages.flatMap(({ path, lastModified, priority }) => {
    const languages = {
      ...Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(localePath(locale, path))])),
      "x-default": absoluteUrl(path),
    };
    return locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
