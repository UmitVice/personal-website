import type { Locale } from "@/i18n/config";
import type { Product } from "../types";

/**
 * Vexterion Commerce. The repository is private: never link it, and keep
 * every claim to what its README and docs state.
 */
const STOREFRONT = "https://vexterion-storefront.umitvice.workers.dev/";
const ADMIN = "https://vexterion-admin.umitvice.workers.dev/";

const shared = {
  slug: "vexterion-commerce",
  name: "Vexterion Commerce",
  host: "vexterion-storefront.umitvice.workers.dev",
  tone: "clay",
  tags: ["Cloudflare Workers", "Next.js 16", "Hono + D1", "Rust", "Agents SDK + MCP"],
} as const;

const image = { kind: "image", src: "/projects/vexterion-preview.webp", width: 1440, height: 900 } as const;

const screens = {
  assistant: { src: "/projects/vexterion-assistant.webp", width: 1440, height: 900 },
  listing: { src: "/projects/vexterion-listing.webp", width: 1440, height: 900 },
  dashboard: { src: "/projects/vexterion-admin-dashboard.webp", width: 1440, height: 900 },
  funnel: { src: "/projects/vexterion-admin-funnel.webp", width: 1440, height: 900 },
} as const;

const stack = (labels: readonly [string, string, string, string, string, string]) =>
  [
    { label: labels[0], items: ["Next.js 16", "React 19.2", "OpenNext", "next-intl", "Tailwind CSS 4"] },
    { label: labels[1], items: ["React 19", "Vite", "TanStack Router, Query, Table", "shadcn/ui"] },
    { label: labels[2], items: ["Hono", "Zod OpenAPI", "Drizzle ORM", "Better Auth", "Rust (workers-rs)"] },
    { label: labels[3], items: ["Agents SDK", "AI SDK", "MCP server", "Workers AI", "Vectorize"] },
    { label: labels[4], items: ["Workers", "D1 + FTS5", "KV", "Durable Objects", "Rate Limiting"] },
    { label: labels[5], items: ["Vitest", "Playwright", "axe-core", "MSW", "Biome"] },
  ] as const;

const schema = {
  applicationCategory: "ShoppingApplication",
  isAccessibleForFree: true,
  programmingLanguage: ["TypeScript", "Rust"],
} as const;

export const vexterion: Record<Locale, Product> = {
  en: {
    ...shared,
    tagline: "Agent-ready e-commerce on the Cloudflare Workers Free plan",
    status: "Live demo · mock data",
    role: "Independent · sole engineer",
    summary:
      "A production-shaped commerce template: a bilingual storefront, an admin with CMS and behaviour analytics, hybrid semantic search, Rust pricing and an AI shopping assistant that external agents can also reach over MCP. Six Workers, no external database, no paid add-on.",
    highlights: [
      "Hybrid search: FTS5 keywords, a trigram typo leg and Vectorize semantic search, fused with reciprocal rank fusion.",
      "Agents SDK shopping assistant plus an MCP server with idempotent, UCP/ACP-shaped checkout sessions.",
      "Every request stays under 10 ms CPU and every daily quota has a guard, so exceeding a limit degrades instead of billing.",
    ],
    links: [
      { label: "Live storefront", href: STOREFRONT, kind: "live" },
      { label: "Admin (staff sign-in)", href: ADMIN, kind: "reference" },
    ],
    sourceNote: "Private repository · source available on request",
    visual: { ...image, alt: "Vexterion storefront home page with an editorial hero and a product mosaic" },
    caseStudy: {
      seoTitle: "Vexterion Commerce: Agent-Ready E-commerce on Cloudflare",
      seoDescription:
        "How Umithan Vice built Vexterion Commerce: Next.js 16 and Hono on Cloudflare Workers Free, D1 with FTS5, hybrid semantic search, Rust pricing, an AI assistant and an MCP server.",
      updatedAt: "2026-12-11",
      facts: [
        { label: "Role", value: "Independent · sole engineer" },
        { label: "Status", value: "Live demo · mock data" },
        { label: "Built", value: "2026" },
        { label: "Source", value: "Private · available on request" },
      ],
      sections: [
        {
          heading: "Overview",
          body: "Vexterion is a commerce template meant to be cloned once per client, not shared as a multi-tenant SaaS. It covers what a modern store needs (storefront, checkout, CMS, analytics, search) and gets ready for AI shopping agents, while running entirely on the Cloudflare Workers Free plan with no payment method on the account. Every brand-specific value lives in one config package, and all products, prices, customers and orders are mock data.",
        },
        {
          heading: "Architecture",
          steps: [
            { title: "Storefront", body: "Static-first Next.js 16 on OpenNext with Turkish and English routes, a geo redirect, TRY and USD price lists and on-demand revalidation after admin edits." },
            { title: "API", body: "Hono with Zod OpenAPI and Drizzle on D1: the system of record, FTS5 keyword search and a listing read model." },
            { title: "Search", body: "FTS5 keywords, a trigram typo leg and Vectorize semantic search with Workers AI embeddings, fused with RRF." },
            { title: "Pricing", body: "A Rust (workers-rs) engine for prices, promotions and VAT in integer minor units, with TypeScript parity tests." },
            { title: "Assistant", body: "An Agents SDK assistant on Durable Objects and a stateless MCP server, both calling the API through service bindings." },
            { title: "Events", body: "A consent-gated Rust collector behind a first-party tracker under 3 KB gzip; behaviour analytics run on D1 rollups." },
          ],
        },
        {
          heading: "Agent-ready commerce",
          bullets: [
            "Shopping assistant: searches, compares, checks availability, store policies and order status, shows product cards and proposes cart changes that the shopper confirms.",
            "MCP server: external agents get tools such as search_products, get_product, check_availability, get_recommendations and create_checkout_session.",
            "Checkout sessions: UCP/ACP-shaped and idempotent, protected by idempotency keys on every checkout write.",
            "Discoverability: JSON-LD, hreflang sitemaps, llms.txt, a Merchant XML feed and an ACP JSONL feed.",
            "One AI budget: a Durable Object ledger shares the daily Workers AI neurons; when it runs out, features fall back to keyword search instead of failing.",
          ],
        },
        {
          heading: "Admin, CMS and analytics",
          bullets: [
            "React 19, Vite and TanStack with a command palette, light and dark themes and server-side roles with an audit log.",
            "Catalog, orders, customers, promotions, coupons and review moderation, plus a CMS with a home builder, pages, journal, menus, SEO and redirects.",
            "Behaviour analytics: KPIs, funnel and drop-off, checkout abandonment, search and filter insights, heatmaps, rage and dead clicks, session journeys and Web Vitals.",
            "AI content helpers in the product editor and a weekly AI insight summary, inside the same daily budget.",
          ],
        },
        {
          heading: "Engineering for the Free plan",
          bullets: [
            "Six Workers wired by service bindings, proxied same-origin so cookies and the tracker stay first-party.",
            "Read budget: a D1 listing read model, a product page cache, a versioned edge cache and a per-IP limit on edge-cache misses.",
            "Quota guards for D1 reads and writes, Workers AI neurons, Vectorize dimensions, KV writes and cron triggers.",
            "One idempotent deploy command provisions resources, secrets, migrations, seed data and all six Workers.",
          ],
        },
        {
          heading: "Security, privacy and quality",
          bullets: [
            "Independent review against OWASP ASVS 5.0 L1 and the OWASP Top 10 for LLM applications: no Critical findings, and all three High findings fixed.",
            "Rate limits on auth, search, writes, public reads, the assistant, MCP and events; strict CSP and security headers; rich text sanitized on write and render.",
            "KVKK and GDPR: analytics only after consent, with Consent Mode v2 defaults, no PII and no stored IPs.",
            "WCAG 2.2 AA checks with axe in Playwright, layouts verified at 375 px and 1440 px, Vitest and Rust tests, and dependency audits in CI.",
          ],
        },
      ],
      stack: {
        heading: "Technologies",
        groups: stack(["Storefront", "Admin", "API and services", "AI and agents", "Cloudflare", "Quality"]),
      },
      gallery: {
        heading: "Screens",
        images: [
          { ...screens.assistant, alt: "Shopping assistant panel showing product cards next to the storefront", caption: "Shopping assistant with product cards" },
          { ...screens.listing, alt: "Category listing with a size filter and applied filter chips", caption: "Faceted listing with filters" },
          { ...screens.dashboard, alt: "Admin dashboard with KPIs and charts built on mock data", caption: "Admin dashboard (mock data)" },
          { ...screens.funnel, alt: "Purchase funnel analytics with drop-off between steps, built on mock data", caption: "Purchase funnel analytics (mock data)" },
        ],
      },
      callout: {
        title: "Try the live demo",
        body: "The storefront is public, including search, the bag, checkout with mock payments and the shopping assistant. The admin needs a staff account, so its screenshots come from the local admin in mock mode. Generated product photography is still rolling out, so some slots show placeholders.",
      },
      disclaimer: "All products, prices, customers and orders are mock data. Vexterion is a placeholder brand.",
      schema,
    },
  },
  tr: {
    ...shared,
    tagline: "Cloudflare Workers Free planında, AI agent'lara hazır e-ticaret",
    status: "Canlı demo · örnek veri",
    role: "Bağımsız · tek geliştirici",
    summary:
      "Üretime hazır yapıda bir e-ticaret şablonu: iki dilli bir mağaza, CMS ve davranış analitiği içeren bir yönetim paneli, hibrit semantik arama, Rust ile fiyatlama ve harici AI agent'ların MCP üzerinden de erişebildiği bir alışveriş asistanı. Altı Worker; harici veritabanı ya da ücretli eklenti yok.",
    highlights: [
      "Hibrit arama: FTS5 anahtar kelime araması, yazım hatalarını yakalayan trigram araması ve Vectorize semantik arama, reciprocal rank fusion ile birleştirilir.",
      "Agents SDK ile alışveriş asistanı ve idempotent, UCP/ACP uyumlu checkout oturumları sunan bir MCP sunucusu.",
      "Her istek 10 ms CPU'nun altında kalır ve her günlük kotanın bir koruması vardır; limit aşılırsa sistem fatura çıkarmak yerine kademeli olarak geri çekilir.",
    ],
    links: [
      { label: "Canlı mağaza", href: STOREFRONT, kind: "live" },
      { label: "Yönetim paneli (personel girişi)", href: ADMIN, kind: "reference" },
    ],
    sourceNote: "Özel depo · kaynak kod talep üzerine paylaşılır",
    visual: { ...image, alt: "Editoryal giriş alanı ve ürün mozaiğiyle Vexterion mağaza ana sayfası" },
    caseStudy: {
      seoTitle: "Vexterion Commerce: Cloudflare Üzerinde AI Agent'lara Hazır E-ticaret",
      seoDescription:
        "Umithan Vice Vexterion Commerce'i nasıl geliştirdi: Cloudflare Workers Free üzerinde Next.js 16 ve Hono, FTS5'li D1, hibrit semantik arama, Rust fiyatlama, yapay zekâ asistanı ve MCP sunucusu.",
      updatedAt: "2026-12-11",
      facts: [
        { label: "Rol", value: "Bağımsız · tek geliştirici" },
        { label: "Durum", value: "Canlı demo · örnek veri" },
        { label: "Yıl", value: "2026" },
        { label: "Kaynak kod", value: "Özel · talep üzerine paylaşılır" },
      ],
      sections: [
        {
          heading: "Genel bakış",
          body: "Vexterion, çok kiracılı bir SaaS olarak değil, her müşteri için ayrı kopyalanmak üzere tasarlanmış bir e-ticaret şablonu. Modern bir mağazanın ihtiyaç duyduğu her şeyi (mağaza, ödeme akışı, CMS, analitik, arama) kapsıyor ve yapay zekâ alışveriş agent'larına hazır; üstelik hesapta tanımlı bir ödeme yöntemi olmadan, tamamen Cloudflare Workers Free planında çalışıyor. Markaya özgü tüm değerler tek bir yapılandırma paketinde duruyor; ürünler, fiyatlar, müşteriler ve siparişlerin tamamı örnek veri.",
        },
        {
          heading: "Mimari",
          steps: [
            { title: "Mağaza", body: "OpenNext üzerinde statik öncelikli Next.js 16: Türkçe ve İngilizce rotalar, konuma göre yönlendirme, TRY ve USD fiyat listeleri, yönetim panelindeki düzenlemelerden sonra isteğe bağlı yeniden doğrulama." },
            { title: "API", body: "D1 üzerinde Zod OpenAPI ve Drizzle ile Hono: ana veri kaynağı, FTS5 anahtar kelime araması ve listeleme için okuma modeli." },
            { title: "Arama", body: "FTS5 anahtar kelime, trigram yazım hatası ve Workers AI embedding'leriyle Vectorize semantik arama; sonuçlar RRF ile birleştirilir." },
            { title: "Fiyatlama", body: "Fiyat, promosyon ve KDV'yi en küçük para birimi cinsinden tam sayılarla hesaplayan, TypeScript ile eşdeğerlik testleri bulunan Rust (workers-rs) motoru." },
            { title: "Asistan", body: "Durable Objects üzerinde Agents SDK asistanı ve durumsuz bir MCP sunucusu; ikisi de API'ye service binding üzerinden erişir." },
            { title: "Olaylar", body: "3 KB gzip'in altındaki birinci taraf izleyicinin arkasında, onaya bağlı çalışan bir Rust toplayıcı; davranış analitiği D1 özet tablolarında çalışır." },
          ],
        },
        {
          heading: "AI agent'lara hazır e-ticaret",
          bullets: [
            "Alışveriş asistanı: arar, karşılaştırır, stok, mağaza politikaları ve sipariş durumunu kontrol eder, ürün kartları gösterir ve alışverişçinin onaylayacağı sepet değişiklikleri önerir.",
            "MCP sunucusu: harici agent'lar search_products, get_product, check_availability, get_recommendations ve create_checkout_session gibi araçlara erişir.",
            "Checkout oturumları: UCP/ACP uyumlu ve idempotent; ödeme akışındaki her yazma işlemi idempotency anahtarıyla korunur.",
            "Keşfedilebilirlik: JSON-LD, hreflang içeren site haritaları, llms.txt, Merchant XML beslemesi ve ACP JSONL beslemesi.",
            "Tek yapay zekâ bütçesi: bir Durable Object defteri günlük Workers AI neuron kotasını paylaştırır; kota bittiğinde özellikler hata vermek yerine anahtar kelime aramasına döner.",
          ],
        },
        {
          heading: "Yönetim paneli, CMS ve analitik",
          bullets: [
            "Komut paleti, açık ve koyu tema, sunucu tarafında rol kontrolü ve denetim kaydıyla React 19, Vite ve TanStack.",
            "Katalog, siparişler, müşteriler, promosyonlar, kuponlar ve yorum moderasyonu; ayrıca ana sayfa oluşturucu, sayfalar, blog, menüler, SEO ve yönlendirmeler içeren bir CMS.",
            "Davranış analitiği: KPI'lar, huni ve kayıp noktaları, ödeme adımında terk, arama ve filtre içgörüleri, ısı haritaları, öfke ve ölü tıklamalar, oturum yolculukları ve Web Vitals.",
            "Ürün düzenleyicide yapay zekâ içerik yardımcıları ve haftalık yapay zekâ içgörü özeti; hepsi aynı günlük bütçe içinde.",
          ],
        },
        {
          heading: "Free plana göre mühendislik",
          bullets: [
            "Service binding'lerle bağlanan altı Worker; aynı origin üzerinden proxy'lendiği için çerezler ve izleyici birinci taraf kalır.",
            "Okuma bütçesi: D1 listeleme okuma modeli, ürün sayfası önbelleği, versiyonlu edge önbelleği ve önbellek ıskalamalarına IP başına limit.",
            "D1 okuma ve yazma, Workers AI neuron, Vectorize boyut, KV yazma ve cron tetikleyicileri için kota korumaları.",
            "Tek ve idempotent bir deploy komutu; kaynakları, secret'ları, migration'ları, örnek verileri ve altı Worker'ın tamamını kurar.",
          ],
        },
        {
          heading: "Güvenlik, gizlilik ve kalite",
          bullets: [
            "OWASP ASVS 5.0 L1 ve LLM uygulamaları için OWASP Top 10'a göre bağımsız inceleme: kritik bulgu yok, üç yüksek önemdeki bulgunun tamamı giderildi.",
            "Kimlik doğrulama, arama, yazma, herkese açık okuma, asistan, MCP ve olaylar için rate limit; katı CSP ve güvenlik başlıkları; zengin metin hem yazarken hem gösterirken temizlenir.",
            "KVKK ve GDPR: analitik yalnızca onaydan sonra, Consent Mode v2 varsayılanlarıyla çalışır; kişisel veri ve IP adresi saklanmaz.",
            "Playwright içinde axe ile WCAG 2.2 AA kontrolleri, 375 px ve 1440 px'te doğrulanan yerleşimler, Vitest ve Rust testleri, CI'da bağımlılık denetimleri.",
          ],
        },
      ],
      stack: {
        heading: "Teknolojiler",
        groups: stack(["Mağaza", "Yönetim paneli", "API ve servisler", "Yapay zekâ ve agent'lar", "Cloudflare", "Kalite"]),
      },
      gallery: {
        heading: "Ekranlar",
        images: [
          { ...screens.assistant, alt: "Mağazanın yanında ürün kartlarını gösteren alışveriş asistanı paneli", caption: "Ürün kartlarıyla alışveriş asistanı" },
          { ...screens.listing, alt: "Beden filtresi ve uygulanmış filtre etiketleriyle kategori listesi", caption: "Filtreli ürün listesi" },
          { ...screens.dashboard, alt: "Örnek verilerle KPI'lar ve grafikler içeren yönetim paneli", caption: "Yönetim paneli (örnek veri)" },
          { ...screens.funnel, alt: "Adımlar arasındaki kayıpları gösteren satın alma hunisi analitiği, örnek verilerle", caption: "Satın alma hunisi analitiği (örnek veri)" },
        ],
      },
      callout: {
        title: "Canlı demoyu deneyin",
        body: "Mağaza herkese açık: arama, sepet, sahte ödemeli checkout ve alışveriş asistanı dahil. Yönetim paneli personel hesabı gerektirdiği için ekran görüntüleri yerel paneldeki örnek veri modundan alındı. Üretilen ürün fotoğrafları kademeli olarak ekleniyor; bu yüzden bazı alanlarda henüz yer tutucu görseller var.",
      },
      disclaimer: "Tüm ürünler, fiyatlar, müşteriler ve siparişler örnek veridir. Vexterion temsili bir marka adıdır.",
      schema,
    },
  },
};
