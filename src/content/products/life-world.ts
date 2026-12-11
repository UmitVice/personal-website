import type { Locale } from "@/i18n/config";
import type { Product } from "../types";

const shared = {
  slug: "life-world",
  name: "Life World",
  host: "lifeworld.umitvice.com",
  tone: "ink",
  tags: ["Next.js", "TypeScript", "MongoDB", "Jest"],
} as const;

const image = { kind: "image", src: "/projects/life-world-preview.png", width: 1729, height: 910 } as const;

export const lifeWorld: Record<Locale, Product> = {
  en: {
    ...shared,
    tagline: "Real estate marketplace",
    status: "Live demo",
    role: "Independent · sole engineer",
    summary:
      "A property marketplace for discovering homes by location and type, with listing pages that bring images, amenities and pricing together so visitors can compare them.",
    highlights: [
      "Search by location and property type across a database-backed listing catalog.",
      "Listing pages with images, amenities and pricing, designed for comparison.",
      "Built end to end: data model, application structure and the browsing experience.",
    ],
    links: [
      { label: "Live demo", href: "https://lifeworld.umitvice.com/", kind: "live" },
      { label: "Source code", href: "https://github.com/UmitVice/life-world", kind: "source" },
    ],
    visual: { ...image, alt: "Life World real estate marketplace preview" },
  },
  tr: {
    ...shared,
    tagline: "Emlak pazaryeri",
    status: "Canlı demo",
    role: "Bağımsız · tek geliştirici",
    summary:
      "Konuma ve konut tipine göre ev keşfetmeyi sağlayan bir emlak pazaryeri. İlan sayfaları görselleri, olanakları ve fiyatı bir araya getirerek ziyaretçinin kolayca karşılaştırma yapmasını sağlar.",
    highlights: [
      "Veritabanı destekli ilan kataloğunda konuma ve konut tipine göre arama.",
      "Karşılaştırma için tasarlanmış; görsel, olanak ve fiyat bilgilerini içeren ilan sayfaları.",
      "Uçtan uca geliştirildi: veri modeli, uygulama yapısı ve gezinme deneyimi.",
    ],
    links: [
      { label: "Canlı demo", href: "https://lifeworld.umitvice.com/", kind: "live" },
      { label: "Kaynak kod", href: "https://github.com/UmitVice/life-world", kind: "source" },
    ],
    visual: { ...image, alt: "Life World emlak pazaryeri önizlemesi" },
  },
};
