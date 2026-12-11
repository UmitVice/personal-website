import type { Locale } from "@/i18n/config";
import type { CompanyProject, ProjectLink } from "./types";

/** Work shipped inside company teams, shown in the compact rail. */
const links = {
  bolt: [{ label: "boltinsight.com", href: "https://www.boltinsight.com/", kind: "reference" }],
  marti: (store: [string, string]): ProjectLink[] => [
    { label: "marti.tech", href: "https://www.marti.tech/", kind: "reference" },
    { label: store[0], href: "https://apps.apple.com/us/app/marti-tag-scooter/id1454358771", kind: "reference" },
    { label: store[1], href: "https://play.google.com/store/apps/details?id=com.martitech.marti", kind: "reference" },
  ],
  vodafone: [
    { label: "Red Konsol", href: "https://www.vodafone.com.tr/vodafone-business/red-konsol", kind: "reference" },
    { label: "Yanımda iOS", href: "https://apps.apple.com/tr/app/vodafone-yan%C4%B1mda/id489845659?l=tr", kind: "reference" },
    { label: "Yanımda Android", href: "https://play.google.com/store/apps/details?id=com.vodafone.selfservis", kind: "reference" },
  ],
  talent500: [{ label: "talent500.com", href: "https://talent500.com/", kind: "reference" }],
  optimus: (references: string): ProjectLink[] => [
    { label: references, href: "https://obt.com.tr/en/referanslarimiz/", kind: "reference" },
    { label: "ING Yatırım", href: "https://www.ingyatirim.com.tr/", kind: "reference" },
    { label: "PhillipCapital", href: "https://www.phillipcapital.com.tr/", kind: "reference" },
  ],
} as const;

export const companyProjects: Record<Locale, readonly CompanyProject[]> = {
  en: [
    {
      id: "bolt-insight",
      company: "Bolt Insight",
      name: "AI market research products",
      role: "Full Stack Engineer",
      period: "2026",
      highlights: [
        "Production OpenAI and Anthropic integrations with persistent context, RAG and real-time streaming under latency constraints.",
        "Validation, retries, fallbacks and failure recovery for customer-facing AI features, verified through tests and observability.",
      ],
      tags: ["OpenAI & Anthropic", "RAG", "Node.js & Python", "AWS"],
      links: links.bolt,
    },
    {
      id: "marti",
      company: "Marti Technologies",
      name: "Mobility web, mobile and real-time ops",
      role: "Senior Software Engineer & Tech Lead",
      period: "2025",
      highlights: [
        "Led frontend-focused engineering across high-traffic mobility products, from marti.tech to in-app WebViews.",
        "Real-time CRM maps and courier tracking over WebSockets, backed by Node.js and Python services on AWS and Kubernetes.",
      ],
      tags: ["React", "WebSockets", "Kubernetes", "AWS"],
      links: links.marti(["App Store", "Google Play"]),
    },
    {
      id: "vodafone",
      company: "Vodafone",
      name: "Red Konsol, CRM and ecommerce apps",
      role: "Senior Software Engineer",
      period: "2024 – 2025",
      highlights: [
        "Enterprise and ecommerce applications, including the Red Konsol business console and CRM, built with React, Next.js and TypeScript.",
        "Connected interfaces to PostgreSQL-backed services and REST APIs, with Jest tests, regression checks and performance work.",
      ],
      tags: ["React", "Next.js", "TypeScript", "PostgreSQL"],
      links: links.vodafone,
    },
    {
      id: "hb-campaign-panel",
      company: "Vodafone",
      name: "HB Campaign Panel",
      role: "Senior Software Engineer",
      period: "2024 – 2025",
      highlights: [
        "Internal campaign-management platform connecting campaign interfaces to database-backed functionality and external services.",
        "Built with Next.js, React and PostgreSQL and shipped through Vodafone's structured enterprise releases.",
      ],
      tags: ["Next.js", "React", "PostgreSQL", "Internal tools"],
      links: [],
    },
    {
      id: "ai-planet",
      company: "Talent500",
      name: "AI Planet",
      role: "Software Engineer · end-to-end owner",
      period: "2022 – 2024",
      highlights: [
        "Independently delivered an AI SaaS product from requirements and architecture through frontend, backend, integrations, testing and deployment.",
        "Collaborated on voice-agent and AI workflow integrations with external services and supported the product in production.",
      ],
      tags: ["AI SaaS", "Full stack", "Integrations", "Production support"],
      links: links.talent500,
    },
    {
      id: "canvas",
      company: "Talent500",
      name: "Canvas: React to Next.js migration",
      role: "Software Engineer",
      period: "2022 – 2024",
      highlights: [
        "Contributed to migrating the Canvas HR platform from React to Next.js, including performance optimization.",
        "Worked with distributed U.S. and India product and engineering teams on third-party integrations.",
      ],
      tags: ["React", "Next.js", "Migration", "HR tech"],
      links: [],
    },
    {
      id: "optimus",
      company: "Optimus Software",
      name: "Trading, investment and fundraising platforms",
      role: "Senior Software Engineer & Team Lead",
      period: "2021 – 2022",
      highlights: [
        "Web trading experiences for clients including ING Yatırım and PhillipCapital, built with React, Node.js, Python and MongoDB.",
        "Led frontend-focused engineering and mentored engineers while staying hands-on in debugging and performance work.",
      ],
      tags: ["React", "Node.js", "Python", "MongoDB"],
      links: links.optimus("Client references"),
    },
  ],
  tr: [
    {
      id: "bolt-insight",
      company: "Bolt Insight",
      name: "Yapay zekâ destekli pazar araştırması ürünleri",
      role: "Full Stack Engineer",
      period: "2026",
      highlights: [
        "Kalıcı bağlam, RAG ve gecikme kısıtları altında gerçek zamanlı streaming içeren, üretimdeki OpenAI ve Anthropic entegrasyonları.",
        "Müşteriye dönük yapay zekâ özellikleri için doğrulama, retry, fallback ve hata kurtarma; testler ve gözlemlenebilirlikle doğrulandı.",
      ],
      tags: ["OpenAI & Anthropic", "RAG", "Node.js & Python", "AWS"],
      links: links.bolt,
    },
    {
      id: "marti",
      company: "Marti Technologies",
      name: "Mobilite web, mobil ve gerçek zamanlı operasyon",
      role: "Senior Software Engineer & Tech Lead",
      period: "2025",
      highlights: [
        "marti.tech'ten uygulama içi WebView'lara kadar yüksek trafikli mobilite ürünlerinde frontend ağırlıklı mühendisliği yönettim.",
        "AWS ve Kubernetes üzerindeki Node.js ve Python servislerine dayanan, WebSocket ile gerçek zamanlı CRM haritaları ve kurye takibi.",
      ],
      tags: ["React", "WebSockets", "Kubernetes", "AWS"],
      links: links.marti(["App Store", "Google Play"]),
    },
    {
      id: "vodafone",
      company: "Vodafone",
      name: "Red Konsol, CRM ve e-ticaret uygulamaları",
      role: "Senior Software Engineer",
      period: "2024 – 2025",
      highlights: [
        "Red Konsol kurumsal konsolu ve CRM dahil; React, Next.js ve TypeScript ile geliştirilen kurumsal ve e-ticaret uygulamaları.",
        "Arayüzleri PostgreSQL tabanlı servislere ve REST API'lere bağladım; Jest testleri, regresyon kontrolleri ve performans iyileştirmeleri yaptım.",
      ],
      tags: ["React", "Next.js", "TypeScript", "PostgreSQL"],
      links: links.vodafone,
    },
    {
      id: "hb-campaign-panel",
      company: "Vodafone",
      name: "HB Kampanya Paneli",
      role: "Senior Software Engineer",
      period: "2024 – 2025",
      highlights: [
        "Kampanya arayüzlerini veritabanı destekli işlevlere ve harici servislere bağlayan, şirket içi kampanya yönetim platformu.",
        "Next.js, React ve PostgreSQL ile geliştirildi; Vodafone'un yapılandırılmış kurumsal sürüm süreçleriyle yayına alındı.",
      ],
      tags: ["Next.js", "React", "PostgreSQL", "İç araçlar"],
      links: [],
    },
    {
      id: "ai-planet",
      company: "Talent500",
      name: "AI Planet",
      role: "Software Engineer · uçtan uca sorumlu",
      period: "2022 – 2024",
      highlights: [
        "Bir yapay zekâ SaaS ürününü gereksinimler ve mimariden frontend, backend, entegrasyonlar, test ve yayına almaya kadar tek başıma teslim ettim.",
        "Harici servislerle sesli agent ve yapay zekâ iş akışı entegrasyonlarında birlikte çalıştım; ürünü üretimde destekledim.",
      ],
      tags: ["AI SaaS", "Full stack", "Entegrasyonlar", "Üretim desteği"],
      links: links.talent500,
    },
    {
      id: "canvas",
      company: "Talent500",
      name: "Canvas: React'ten Next.js'e geçiş",
      role: "Software Engineer",
      period: "2022 – 2024",
      highlights: [
        "Canvas İK platformunun React'ten Next.js'e taşınmasına, performans optimizasyonu dahil katkı sağladım.",
        "ABD ve Hindistan'daki dağıtık ürün ve mühendislik ekipleriyle üçüncü taraf entegrasyonları üzerinde çalıştım.",
      ],
      tags: ["React", "Next.js", "Geçiş projesi", "İK teknolojileri"],
      links: [],
    },
    {
      id: "optimus",
      company: "Optimus Software",
      name: "Trading, yatırım ve fon toplama platformları",
      role: "Senior Software Engineer & Team Lead",
      period: "2021 – 2022",
      highlights: [
        "ING Yatırım ve PhillipCapital gibi müşteriler için React, Node.js, Python ve MongoDB ile web trading deneyimleri.",
        "Frontend ağırlıklı mühendisliği yönettim ve mühendislere mentorluk yaptım; hata ayıklama ve performans çalışmalarında da aktif olarak yer aldım.",
      ],
      tags: ["React", "Node.js", "Python", "MongoDB"],
      links: links.optimus("Müşteri referansları"),
    },
  ],
};
