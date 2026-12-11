import type { Locale } from "@/i18n/config";
import type { Product } from "../types";

/**
 * Vaniras is a commercial product: describe what it does and how it is
 * evaluated, never which libraries or model families power it.
 */
const shared = {
  slug: "vaniras",
  name: "Vaniras",
  visual: { kind: "vaniras-forecast" },
  host: "vaniras.com",
  tone: "blue",
} as const;

const schema = { applicationCategory: "FinanceApplication", isAccessibleForFree: true } as const;

export const vaniras: Record<Locale, Product> = {
  en: {
    ...shared,
    tagline: "AI/ML stock intelligence platform",
    status: "Live product",
    role: "Creator · sole engineer",
    summary:
      "A live research product that turns market and company data into probabilistic price forecasts and 0–100 factor scores for 1,000+ U.S. stocks. I train the forecasting models myself and built everything around them: data pipelines, APIs and the web app.",
    highlights: [
      "3-, 6-, 9- and 12-month forecasts, each with Lower (P10), Median (P50) and Upper (P90) estimates.",
      "0–100 scorecard for Overall, Value, Quality, Growth, Safety and Momentum, benchmarked against sector peers.",
      "AI research assistant that explains model outputs but can never create or change a number.",
    ],
    tags: ["Own ML models", "Quantile forecasting", "Factor scoring", "LLM narratives", "Full stack product"],
    links: [
      { label: "Live product", href: "https://www.vaniras.com/", kind: "live" },
      { label: "Methodology", href: "https://www.vaniras.com/methodology", kind: "docs" },
    ],
    caseStudy: {
      seoTitle: "Vaniras: AI/ML Stock Forecasting Platform",
      seoDescription:
        "Vaniras by Umithan Vice: self-trained ML models forecast 1,000+ U.S. stocks at 3–12 months with P10/P50/P90 ranges, plus 0–100 factor scores.",
      updatedAt: "2026-10-23",
      facts: [
        { label: "Role", value: "Creator · sole engineer" },
        { label: "Status", value: "Live · free and paid plans" },
        { label: "Coverage", value: "1,000+ U.S. stocks" },
        { label: "Horizons", value: "3, 6, 9 and 12 months" },
      ],
      sections: [
        {
          heading: "Overview",
          body: "A single price target hides how uncertain the future is. Vaniras shows a range instead: for every covered stock, my models estimate where the price could land on four future dates, with a lower, a median and an upper estimate, and the product puts those numbers next to company fundamentals and peer-relative scores.",
        },
        {
          heading: "What the product offers",
          bullets: [
            "Model forecasts: independent 3-, 6-, 9- and 12-month estimates with Lower (P10), Median (P50) and Upper (P90) values, each measured from a stated starting price.",
            "Scorecard: 0–100 readings for Overall, Value, Quality, Growth, Safety and Momentum, plus Cash generation and Balance strength, compared with sector peers.",
            "Company analysis: financials, valuation and sector context on an open page for every covered company.",
            "Discovery: screener, side-by-side comparison, heatmap and watchlists across the coverage universe.",
            "AI research assistant: answers questions using only the data available to the user's plan.",
          ],
        },
        {
          heading: "How I built it",
          bullets: [
            "Data pipelines that collect market prices, company financials and macro context and turn them into point-in-time features.",
            "Quantile forecasting models that I design and train myself, run on a schedule for four independent target dates.",
            "A scoring engine that compares each company with eligible sector peers on a common, dated snapshot.",
            "Forecast APIs and backend services that publish dated, versioned snapshots to the product.",
            "The full web product: research pages, interactive charts, screening, accounts, plans and billing.",
            "An LLM narrative layer with versioned prompts, compact structured inputs, strict JSON outputs, missing-data rules and token budgets.",
          ],
        },
        {
          heading: "Model quality and guardrails",
          bullets: [
            "Point-in-time inputs: every feature uses only data available on the forecast date, with documented publication lags.",
            "Time-ordered, walk-forward validation with an embargo between training and evaluation. No random train/test splits.",
            "Out-of-sample evaluation with pinball loss, interval coverage and interval width.",
            "Invalid or crossed estimates fail closed instead of being repaired for display.",
            "Numbers and narrative stay separate: the language model only interprets estimates the models already produced.",
          ],
        },
      ],
      pullQuote: "The language model can explain a forecast. It can never create, replace or recalculate one.",
      callout: {
        title: "What a free account shows",
        body: "Every company page is open. A free account includes 12-month forecasts with P10, P50 and P90 estimates, the Overall, Safety and Momentum scores, company financials, the basic screener and stock comparison. Paid plans add the 3-, 6- and 9-month horizons, factor-level scoring and deeper research.",
      },
      disclaimer: "Vaniras forecasts are model estimates, not financial advice.",
      schema,
    },
  },
  tr: {
    ...shared,
    tagline: "Yapay zekâ ve makine öğrenmesiyle hisse analizi platformu",
    status: "Yayında",
    role: "Kurucu · tek geliştirici",
    summary:
      "Piyasa ve şirket verilerini 1.000'den fazla ABD hissesi için olasılıksal fiyat tahminlerine ve 0–100 arası faktör puanlarına dönüştüren, yayındaki bir araştırma ürünü. Tahmin modellerini kendim eğitiyorum; veri hatlarından API'lere ve web uygulamasına kadar etrafındaki her şeyi de ben geliştirdim.",
    highlights: [
      "Her biri alt (P10), medyan (P50) ve üst (P90) tahmin içeren 3, 6, 9 ve 12 aylık fiyat tahminleri.",
      "Genel, Değer, Kalite, Büyüme, Güvenlik ve Momentum için sektördeki benzer şirketlerle kıyaslanan 0–100 puan kartı.",
      "Model çıktılarını açıklayan, ancak hiçbir sayıyı üretemeyen ya da değiştiremeyen yapay zekâ araştırma asistanı.",
    ],
    tags: ["Kendi ML modellerim", "Kantil tahminleme", "Faktör puanlama", "LLM anlatımları", "Full stack ürün"],
    links: [
      { label: "Canlı ürün", href: "https://www.vaniras.com/", kind: "live" },
      { label: "Metodoloji", href: "https://www.vaniras.com/methodology", kind: "docs" },
    ],
    caseStudy: {
      seoTitle: "Vaniras: Yapay Zekâ Destekli Hisse Tahmin Platformu",
      seoDescription:
        "Umithan Vice tarafından geliştirilen Vaniras; özel eğitilmiş ML modelleriyle 1.000'den fazla ABD hissesi için P10/P50/P90 aralıklı 3–12 aylık tahminler ve 0–100 faktör puanları sunar.",
      updatedAt: "2026-10-23",
      facts: [
        { label: "Rol", value: "Kurucu · tek geliştirici" },
        { label: "Durum", value: "Yayında · ücretsiz ve ücretli planlar" },
        { label: "Kapsam", value: "1.000'den fazla ABD hissesi" },
        { label: "Vadeler", value: "3, 6, 9 ve 12 ay" },
      ],
      sections: [
        {
          heading: "Genel bakış",
          body: "Tek bir hedef fiyat, geleceğin ne kadar belirsiz olduğunu gizler. Vaniras bunun yerine bir aralık gösterir: modellerim kapsamdaki her hisse için fiyatın ileriki dört tarihte nereye varabileceğini alt, medyan ve üst tahminlerle hesaplar; ürün de bu sayıları şirketin temel verileri ve sektör içi puanlarıyla yan yana sunar.",
        },
        {
          heading: "Üründe neler var",
          bullets: [
            "Model tahminleri: Alt (P10), Medyan (P50) ve Üst (P90) değerleriyle birbirinden bağımsız 3, 6, 9 ve 12 aylık tahminler; her biri belirtilen bir başlangıç fiyatına göre ölçülür.",
            "Puan kartı: Genel, Değer, Kalite, Büyüme, Güvenlik ve Momentum için 0–100 arası puanlar; ayrıca nakit üretimi ve bilanço gücü, hepsi sektördeki benzer şirketlerle kıyaslanır.",
            "Şirket analizi: kapsamdaki her şirket için finansallar, değerleme ve sektör bağlamı içeren herkese açık bir sayfa.",
            "Keşif: tüm kapsam genelinde hisse tarama, yan yana karşılaştırma, ısı haritası ve izleme listeleri.",
            "Yapay zekâ araştırma asistanı: soruları yalnızca kullanıcının planında erişebildiği verilerle yanıtlar.",
          ],
        },
        {
          heading: "Nasıl geliştirdim",
          bullets: [
            "Piyasa fiyatlarını, şirket finansallarını ve makro bağlamı toplayıp tahmin tarihine sadık (point-in-time) özelliklere dönüştüren veri hatları.",
            "Kendim tasarlayıp eğittiğim, dört bağımsız hedef tarih için zamanlanmış olarak çalışan kantil tahmin modelleri.",
            "Her şirketi uygun sektör emsalleriyle ortak ve tarihli bir anlık görüntü üzerinde kıyaslayan bir puanlama motoru.",
            "Tarihli ve versiyonlu anlık görüntüleri ürüne yayınlayan tahmin API'leri ve backend servisleri.",
            "Web ürününün tamamı: araştırma sayfaları, etkileşimli grafikler, tarama, hesaplar, planlar ve ödeme.",
            "Versiyonlu prompt'lar, sıkıştırılmış yapılandırılmış girdiler, katı JSON çıktılar, eksik veri kuralları ve token bütçeleriyle çalışan bir LLM anlatım katmanı.",
          ],
        },
        {
          heading: "Model kalitesi ve güvenlik önlemleri",
          bullets: [
            "Tahmin tarihine sadık girdiler: her özellik, belgelenmiş yayın gecikmeleriyle yalnızca tahmin tarihinde mevcut olan veriyi kullanır.",
            "Eğitim ile değerlendirme arasında ambargo bulunan, zaman sıralı walk-forward doğrulama. Rastgele eğitim/test ayrımı yok.",
            "Pinball loss, aralık kapsamı ve aralık genişliğiyle örneklem dışı değerlendirme.",
            "Geçersiz ya da kesişen tahminler, gösterim için düzeltilmek yerine güvenli biçimde reddedilir.",
            "Sayılar ve anlatım ayrı tutulur: dil modeli yalnızca modellerin zaten ürettiği tahminleri yorumlar.",
          ],
        },
      ],
      pullQuote: "Dil modeli bir tahmini açıklayabilir; ama asla yeni bir tahmin üretemez, değiştiremez ya da yeniden hesaplayamaz.",
      callout: {
        title: "Ücretsiz hesapta neler var",
        body: "Tüm şirket sayfaları herkese açık. Ücretsiz hesap; P10, P50 ve P90 değerleriyle 12 aylık tahminleri, Genel, Güvenlik ve Momentum puanlarını, şirket finansallarını, temel hisse taramayı ve hisse karşılaştırmayı içerir. Ücretli planlar 3, 6 ve 9 aylık vadeleri, faktör düzeyinde puanlamayı ve daha derin araştırmayı ekler.",
      },
      disclaimer: "Vaniras tahminleri model tahminleridir, yatırım tavsiyesi değildir.",
      schema,
    },
  },
};
