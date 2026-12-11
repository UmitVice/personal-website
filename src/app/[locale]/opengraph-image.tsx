import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { OG_SIZE, renderOgCard } from "@/lib/og";
import { PERSON } from "@/lib/site";

export const dynamic = "force-static";

export const alt = `${PERSON.name}, ${PERSON.jobTitle}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "en").meta;

  return renderOgCard({
    eyebrow: PERSON.jobTitle,
    title: PERSON.name,
    subtitle: t.ogHomeSubtitle,
    footer: t.ogHomeFooter,
    withPortrait: true,
  });
}
