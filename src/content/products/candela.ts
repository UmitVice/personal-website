import type { Locale } from "@/i18n/config";
import type { Product } from "../types";

/**
 * Candela, an open financial-analysis LLM. Facts come from the repository's
 * README, master plan and status reports; the tuned v0.1 evaluation has not
 * finished, so no release metrics are claimed for it.
 */
const LIVE = "https://candela-terminal.netlify.app/";
const OBSERVATORY = "https://candela-terminal.netlify.app/observatory";
const REPO = "https://github.com/UmitVice/candela";
const SPARK_MODEL = "https://huggingface.co/UmitVice/candela-spark-35m";

const shared = {
  slug: "candela",
  name: "Candela",
  host: "candela-terminal.netlify.app",
  tone: "amber",
  tags: ["Gemma 4 + QLoRA", "MLX on Apple Silicon", "Go gateway", "Angular PWA", "three.js"],
} as const;

const image = { kind: "image", src: "/projects/candela-preview.webp", width: 1440, height: 900 } as const;

const screens = {
  terminal: { src: "/projects/candela-terminal.webp", width: 1440, height: 900 },
  field: { src: "/projects/candela-field.webp", width: 800, height: 500 },
  lab: { src: "/projects/candela-lab.webp", width: 800, height: 500 },
  attention: { src: "/projects/candela-spark-attention.webp", width: 800, height: 500 },
} as const;

const stack = (labels: readonly [string, string, string, string, string]) =>
  [
    { label: labels[0], items: ["Python", "MLX", "mlx-lm", "QLoRA", "Hugging Face datasets", "GGUF"] },
    { label: labels[1], items: ["MLX", "Byte-level BPE", "int4 QAT", "Muon + AdamW", "WSD"] },
    { label: labels[2], items: ["Go", "SQLite", "WebSocket + SSE", "FastAPI", "Prometheus metrics"] },
    { label: labels[3], items: ["Angular 22 PWA", "Tailwind CSS 4", "Lightweight Charts", "ECharts", "three.js"] },
    { label: labels[4], items: ["Netlify", "Cloudflare quick tunnel", "macOS Seatbelt", "Hugging Face Hub"] },
  ] as const;

const schema = {
  applicationCategory: "FinanceApplication",
  isAccessibleForFree: true,
  codeRepository: REPO,
  programmingLanguage: ["Python", "Go", "TypeScript"],
  license: "https://www.apache.org/licenses/LICENSE-2.0",
} as const;

export const candela: Record<Locale, Product> = {
  en: {
    ...shared,
    tagline: "Open financial-analysis LLM, fine-tuned on a laptop",
    status: "Open source · in active development",
    role: "Independent · sole engineer",
    summary:
      "An equity-research assistant for U.S.-listed stocks that calls deterministic tools for every number and writes grounded, balanced analysis. I fine-tune the model locally on Apple Silicon, serve it through a Go gateway and show its internals in a 3D Observatory next to a terminal-style PWA.",
    highlights: [
      "Candela Pro: Gemma 4 12B on Google's 4-bit QAT weights, fine-tuned with QLoRA in MLX on a shared 24 GB laptop.",
      "Candela Spark: a model family built from scratch with int4 quantization-aware training; its first 35M milestone is on Hugging Face.",
      "Every number in an answer comes from a tool call with its date and source, streamed with per-token telemetry into the Observatory.",
    ],
    links: [
      { label: "Live demo", href: LIVE, kind: "live" },
      { label: "Source code", href: REPO, kind: "source" },
      { label: "Spark model", href: SPARK_MODEL, kind: "model" },
      { label: "Observatory", href: OBSERVATORY, kind: "docs" },
    ],
    visual: { ...image, alt: "Candela Observatory: a 3D tower of the model's 48 layers with the LoRA-adapted layers highlighted" },
    caseStudy: {
      seoTitle: "Candela: Open Financial-Analysis LLM Fine-Tuned on Apple Silicon",
      seoDescription:
        "How Umithan Vice built Candela: Gemma 4 12B QAT fine-tuned with QLoRA in MLX, a from-scratch int4 model family, a Go gateway and an Angular PWA with a 3D Observatory.",
      updatedAt: "2026-12-11",
      facts: [
        { label: "Role", value: "Independent · sole engineer" },
        { label: "Status", value: "Open source (Apache-2.0) · in active development" },
        { label: "Built", value: "2026" },
        { label: "Stack", value: "Python + MLX, Go, Angular, three.js" },
      ],
      sections: [
        {
          heading: "Overview",
          body: "Candela answers questions about U.S.-listed stocks by calling deterministic tools for prices, technical indicators, fundamentals and statistical forecasts, then writing a grounded, balanced analysis. It is an end-to-end AI product on a zero-cost budget: adapt an open model to a domain, build a small model from first principles, own the data and evaluation, serve the model safely from a personal laptop and make its behaviour visible.",
        },
        {
          heading: "Architecture",
          steps: [
            { title: "Terminal", body: "An Angular 22 PWA on Netlify: streaming chat over WebSocket or SSE, quote, chart, indicator, fundamentals and forecast cards, and a command palette." },
            { title: "Gateway", body: "A Go service with SQLite: chat streaming, a bounded tool loop, market data, rate limits, an egress allowlist and a bounded worker queue." },
            { title: "Worker", body: "An MLX worker that dials out to the gateway, loads the model on demand and streams tokens with per-layer telemetry." },
            { title: "Lab", body: "Data curation, synthetic tool-use traces generated through the gateway's real tool layer, guarded QLoRA training, evaluation and export." },
            { title: "Spark", body: "A from-scratch, quantization-aware model family with its own tokenizer, trained continuously in the background." },
            { title: "Observatory", body: "A three.js view of the model: live layer activity and logit lens, LoRA updates across checkpoints, training and evaluation dashboards." },
          ],
        },
        {
          heading: "Candela Pro: fine-tuning a 12B model locally",
          bullets: [
            "Base: Gemma 4 12B on Google's 4-bit QAT weights, kept frozen; rank-16 LoRA adapters on the top 16 layers, served unmerged so the base keeps its QAT quality.",
            "Data: permissive sources only, every file pinned to a commit and checked by SHA-256, plus 6,000 synthetic tool-use conversations generated through the real gateway tools.",
            "Training: a memory guard and GPU lease let it share a 24 GB laptop with other work; the v0.1 run finished all 1,080 steps with a final validation loss of 0.170.",
            "Honest evaluation: a 120-step pilot raised tool-choice F1 from 0.780 to 0.871 and grounding from 0.941 to 0.981, but classic sentiment and FinQA suites regressed, so it was treated as a pipeline check, not a release. The full v0.1 evaluation is still pending.",
          ],
        },
        {
          heading: "Candela Spark: a model built from scratch",
          bullets: [
            "Gemma-style decoder in pure MLX with a 32,768-token byte-level BPE tokenizer, a custom Muon + AdamW optimizer and a warmup–stable–decay schedule.",
            "Trained 4-bit-aware from the first step on a pinned, checksummed pool of 2.5B tokens, with exact-resume checkpoints so it survives shutdowns.",
            "Milestone 1 (35M parameters) trained in 92 minutes of GPU time; its int4 export lands within 0.088 % of the bf16 validation loss.",
            "The GGUF export runs unchanged in llama.cpp with greedy output token-identical to MLX, and the model is published on Hugging Face.",
          ],
        },
        {
          heading: "Safe by design",
          bullets: [
            "Visitors can only talk to the model: no file access, no code execution, read-only tools and an egress allowlist that blocks private addresses.",
            "The gateway, worker and tunnel each run in their own macOS Seatbelt sandbox behind a single loopback-only ingress, with a kill switch on abuse counters.",
            "When the laptop is offline, the PWA switches to replay mode and plays recorded sessions instead of failing.",
            "No hosted CI: local quality gates run format, lint, type checks, builds and vulnerability scans, and a pre-commit hook blocks secrets and model weights.",
          ],
        },
      ],
      stack: {
        heading: "Technologies",
        groups: stack(["Candela Pro", "Candela Spark", "Serving", "Interface", "Deployment"]),
      },
      gallery: {
        heading: "Screens",
        images: [
          { ...screens.terminal, alt: "Candela Terminal with a recorded NVDA analysis, technical indicators and a watchlist", caption: "Terminal: a recorded stock analysis" },
          { ...screens.field, alt: "Fine-tune Field showing LoRA update sizes per layer and projection as 3D bars", caption: "Fine-tune Field: LoRA updates across checkpoints" },
          { ...screens.lab, alt: "Lab HUD with loss, learning-rate and throughput charts and base-versus-tuned evaluation bars", caption: "Lab HUD from the pilot run" },
          { ...screens.attention, alt: "Spark attention explorer with per-layer, per-head attention maps", caption: "Spark attention explorer" },
        ],
      },
      callout: {
        title: "Explore it live",
        body: "The terminal and the Observatory are public. The model is served from my laptop, so when it is offline the site replays recorded sessions and says so in a banner.",
      },
      disclaimer: "Candela produces educational analysis from historical and statistical data. It is not investment advice.",
      schema,
    },
  },
  tr: {
    ...shared,
    tagline: "Dizüstü bilgisayarda ince ayar yapılmış, açık kaynak finansal analiz LLM'i",
    status: "Açık kaynak · aktif geliştirmede",
    role: "Bağımsız · tek geliştirici",
    summary:
      "ABD borsalarındaki hisseler için, her sayıyı deterministik araçlardan alıp kaynağa dayalı ve dengeli analizler yazan bir hisse araştırma asistanı. Modele Apple Silicon üzerinde yerel olarak ince ayar yapıyor, bir Go gateway ile sunuyor ve iç işleyişini terminal tarzı bir PWA'nın yanında 3D bir Observatory'de gösteriyorum.",
    highlights: [
      "Candela Pro: Google'ın 4-bit QAT ağırlıklarıyla Gemma 4 12B; 24 GB belleği paylaşılan bir dizüstünde MLX ile QLoRA ince ayarı.",
      "Candela Spark: int4 quantization-aware eğitimle sıfırdan geliştirilen bir model ailesi; ilk 35M kilometre taşı Hugging Face'te.",
      "Yanıttaki her sayı tarihi ve kaynağıyla birlikte bir araç çağrısından gelir; token başına telemetri Observatory'ye akar.",
    ],
    links: [
      { label: "Canlı demo", href: LIVE, kind: "live" },
      { label: "Kaynak kod", href: REPO, kind: "source" },
      { label: "Spark modeli", href: SPARK_MODEL, kind: "model" },
      { label: "Observatory", href: OBSERVATORY, kind: "docs" },
    ],
    visual: { ...image, alt: "Candela Observatory: LoRA uygulanan katmanları vurgulanmış, modelin 48 katmanını gösteren 3D kule" },
    caseStudy: {
      seoTitle: "Candela: Apple Silicon'da İnce Ayar Yapılmış Açık Finansal Analiz LLM'i",
      seoDescription:
        "Umithan Vice Candela'yı nasıl geliştirdi: MLX ile QLoRA ince ayarı yapılmış Gemma 4 12B QAT, sıfırdan int4 model ailesi, Go gateway ve 3D Observatory içeren Angular PWA.",
      updatedAt: "2026-12-11",
      facts: [
        { label: "Rol", value: "Bağımsız · tek geliştirici" },
        { label: "Durum", value: "Açık kaynak (Apache-2.0) · aktif geliştirmede" },
        { label: "Yıl", value: "2026" },
        { label: "Teknolojiler", value: "Python + MLX, Go, Angular, three.js" },
      ],
      sections: [
        {
          heading: "Genel bakış",
          body: "Candela, ABD borsalarındaki hisselerle ilgili soruları fiyat, teknik gösterge, temel veri ve istatistiksel tahmin için deterministik araçlar çağırarak yanıtlar; ardından kaynağa dayalı ve dengeli bir analiz yazar. Sıfır maliyetle uçtan uca geliştirilmiş bir yapay zekâ ürünü: açık bir modeli bir alana uyarlamak, temel prensiplerden küçük bir model inşa etmek, veriyi ve değerlendirmeyi sahiplenmek, modeli kişisel bir dizüstünden güvenle sunmak ve davranışını görünür kılmak.",
        },
        {
          heading: "Mimari",
          steps: [
            { title: "Terminal", body: "Netlify'da Angular 22 PWA: WebSocket ya da SSE ile akan sohbet; fiyat, grafik, gösterge, temel veri ve tahmin kartları; komut paleti." },
            { title: "Gateway", body: "SQLite kullanan bir Go servisi: sohbet akışı, sınırlı araç döngüsü, piyasa verisi, rate limit, çıkış izin listesi ve sınırlı worker kuyruğu." },
            { title: "Worker", body: "Gateway'e kendisi bağlanan, modeli ihtiyaç anında yükleyen ve token'ları katman bazlı telemetriyle aktaran bir MLX worker." },
            { title: "Lab", body: "Veri derleme, gateway'in gerçek araç katmanıyla üretilen sentetik araç kullanım örnekleri, korumalı QLoRA eğitimi, değerlendirme ve dışa aktarım." },
            { title: "Spark", body: "Kendi tokenizer'ı olan, sıfırdan geliştirilmiş, quantization-aware bir model ailesi; arka planda sürekli eğitilir." },
            { title: "Observatory", body: "Modelin three.js ile görselleştirilmesi: canlı katman aktivitesi ve logit lens, checkpoint'ler boyunca LoRA güncellemeleri, eğitim ve değerlendirme panoları." },
          ],
        },
        {
          heading: "Candela Pro: 12B'lik bir modele yerelde ince ayar",
          bullets: [
            "Temel model: Google'ın 4-bit QAT ağırlıklarıyla Gemma 4 12B, dondurulmuş halde; üst 16 katmanda rank-16 LoRA adaptörleri. Adaptör birleştirilmeden sunulur, böylece temel model QAT kalitesini korur.",
            "Veri: yalnızca serbest lisanslı kaynaklar; her dosya bir commit'e sabitlenir ve SHA-256 ile doğrulanır. Buna ek olarak gerçek gateway araçlarıyla üretilmiş 6.000 sentetik araç kullanım konuşması.",
            "Eğitim: bellek koruması ve GPU kiralama protokolü sayesinde 24 GB'lık dizüstünü diğer işlerle paylaşır; v0.1 eğitimi 1.080 adımın tamamını 0,170 son doğrulama kaybıyla bitirdi.",
            "Dürüst değerlendirme: 120 adımlık pilot, araç seçimi F1 skorunu 0,780'den 0,871'e, kaynağa dayanma oranını 0,941'den 0,981'e çıkardı; ancak klasik duygu analizi ve FinQA testlerinde gerileme olduğu için sürüm değil, hat doğrulaması olarak değerlendirildi. v0.1'in tam değerlendirmesi henüz tamamlanmadı.",
          ],
        },
        {
          heading: "Candela Spark: sıfırdan geliştirilen model",
          bullets: [
            "Saf MLX ile Gemma tarzı bir decoder; 32.768 token'lık byte-level BPE tokenizer, kendi yazdığım Muon + AdamW optimizer'ı ve warmup–stable–decay öğrenme oranı planı.",
            "İlk adımdan itibaren 4-bit'e duyarlı eğitim; sabitlenmiş ve checksum'ı doğrulanmış 2,5 milyar token'lık veri havuzu ve kapanmalara dayanıklı, birebir kaldığı yerden devam eden checkpoint'ler.",
            "1. kilometre taşı (35M parametre) 92 dakikalık GPU süresinde eğitildi; int4 dışa aktarımı bf16 doğrulama kaybının %0,088 yakınında kalıyor.",
            "GGUF dışa aktarımı llama.cpp'de değişiklik olmadan çalışıyor ve greedy çıktısı MLX ile token token aynı; model Hugging Face'te yayında.",
          ],
        },
        {
          heading: "Tasarımdan gelen güvenlik",
          bullets: [
            "Ziyaretçiler yalnızca modelle konuşabilir: dosya erişimi ve kod çalıştırma yok, araçlar salt okunur ve çıkış izin listesi özel ağ adreslerini engeller.",
            "Gateway, worker ve tünel tek bir loopback girişinin arkasında, her biri kendi macOS Seatbelt sandbox'ında çalışır; kötüye kullanım sayaçlarına bağlı bir acil durdurma anahtarı vardır.",
            "Dizüstü çevrimdışıyken PWA hata vermek yerine tekrar oynatma moduna geçer ve kayıtlı oturumları oynatır.",
            "Barındırılan CI yok: yerel kalite kapıları format, lint, tip kontrolü, build ve güvenlik açığı taramalarını çalıştırır; pre-commit hook'u secret'ları ve model ağırlıklarını engeller.",
          ],
        },
      ],
      stack: {
        heading: "Teknolojiler",
        groups: stack(["Candela Pro", "Candela Spark", "Sunum katmanı", "Arayüz", "Yayın ortamı"]),
      },
      gallery: {
        heading: "Ekranlar",
        images: [
          { ...screens.terminal, alt: "Kayıtlı bir NVDA analizi, teknik göstergeler ve izleme listesiyle Candela Terminal", caption: "Terminal: kayıtlı bir hisse analizi" },
          { ...screens.field, alt: "Katman ve projeksiyon başına LoRA güncelleme büyüklüklerini 3D çubuklarla gösteren Fine-tune Field", caption: "Fine-tune Field: checkpoint'ler boyunca LoRA güncellemeleri" },
          { ...screens.lab, alt: "Kayıp, öğrenme oranı ve hız grafikleriyle temel ve ince ayarlı model karşılaştırmasını gösteren Lab HUD", caption: "Pilot eğitimden Lab HUD" },
          { ...screens.attention, alt: "Katman ve head bazında attention haritalarını gösteren Spark attention gezgini", caption: "Spark attention gezgini" },
        ],
      },
      callout: {
        title: "Canlı olarak keşfedin",
        body: "Terminal ve Observatory herkese açık. Model benim dizüstü bilgisayarımdan sunulduğu için çevrimdışı olduğunda site kayıtlı oturumları oynatır ve bunu bir bilgi bandıyla belirtir.",
      },
      disclaimer: "Candela, geçmiş ve istatistiksel verilerden eğitim amaçlı analiz üretir. Yatırım tavsiyesi değildir.",
      schema,
    },
  },
};
