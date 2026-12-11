import { caseStudySlugs, getCaseStudy } from "@/content/projects";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { OG_SIZE, renderOgCard } from "@/lib/og";
import { PERSON } from "@/lib/site";

export const dynamic = "force-static";

// One alt for both locales: the image URL is shared per locale and alt cannot vary by params here.
export const alt = `${PERSON.name} · case study · vaka çalışması`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.flatMap((locale) => caseStudySlugs.map((slug) => ({ locale, slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: value, slug } = await params;
  const locale = isLocale(value) ? value : "en";
  const product = getCaseStudy(locale, slug);

  return renderOgCard({
    eyebrow: format(getDictionary(locale).meta.ogCaseEyebrow, { name: PERSON.name }),
    title: product?.name ?? PERSON.name,
    subtitle: product?.tagline ?? PERSON.jobTitle,
    footer: `umitvice.com/${locale}/projects/${slug}`,
  });
}
