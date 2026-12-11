/**
 * Turkish home page content. Same facts as en.ts, written for Turkish
 * readers; job titles stay in English as they appear on the resume.
 */
import type { Profile } from "./types";

export const tr: Profile = {
  hero: {
    // The English title is pre-uppercased so the Turkish uppercase transform keeps its dotless I.
    availability: "SENIOR AI & FULL STACK ENGINEER rollerine açığım",
    statement: ["Yapay zekâ ürünlerini", "ve onları taşıyan tüm yazılımı geliştiriyorum."],
    intro:
      "8+ yıllık deneyime sahip, bunun 6 yılını TypeScript ile geçirmiş kıdemli bir yazılım mühendisi ve teknik liderim. Kalıcı bağlam, RAG ve streaming içeren OpenAI ve Anthropic özelliklerini üretime aldım; kendi yapay zekâ ürünlerimi de modelden arayüze kadar uçtan uca geliştirip işletiyorum.",
    now: { label: "Şu an", text: "AI/ML hisse analiz platformu Vaniras'ı geliştiriyorum", href: "#vaniras" },
    location: "İstanbul, Türkiye · ABD ve Birleşik Krallık ekipleriyle uzaktan",
    previously: ["Bolt Insight", "Marti (NYSE: MRT)", "Vodafone", "Talent500", "Optimus Software"],
    notes: [
      { title: "Yapay zekâ odaklı", body: "LLM'ler, RAG ve kendi ML modellerim" },
      { title: "Uçtan uca", body: "Modelden arayüze" },
    ],
  },
  proofPoints: [
    { value: "8+", label: "Yıllık yazılım deneyimi", detail: "6 yılı TypeScript ile" },
    { value: "LLM", label: "Üretim ortamında", detail: "OpenAI ve Anthropic, RAG, streaming" },
    { value: "1.000+", label: "ABD hissesi için tahmin", detail: "Kendi eğittiğim modellerle" },
    { value: "Lider", label: "Teknik ve ekip liderliği", detail: "Marti (NYSE: MRT) ve Optimus" },
  ],
  principles: [
    {
      title: "Önce güvenlik önlemleri, sonra özellikler",
      body: "Yapay zekâ çıktısı, önemli bir şeyi değiştirmeden önce doğrulanır. EvidenceDesk insan onayı olmadan hiçbir şey kaydetmez; Vaniras asistanı bir tahmini açıklayabilir ama hiçbir sayıyı üretemez ya da değiştiremez.",
    },
    {
      title: "Önce ölç, sonra yayına al",
      body: "Yanıt kalitesinden ayrı yayınlanan bilgi erişimi değerlendirmesi, aralık kapsamı kontrolleriyle walk-forward model doğrulaması ve CI'da çalışan API, veritabanı ve tarayıcı testleri.",
    },
    {
      title: "Geliştirirken liderlik",
      body: "Marti'de teknik lider, Optimus'ta ekip lideri olarak mimariye yön verdim, kod incelemeleri yaptım ve mühendislere mentorluk ettim; bunu yaparken uygulamanın içinde kalmaya devam ettim.",
    },
  ],
  skillGroups: [
    {
      label: "LLM'ler ve agent'lar",
      skills: ["OpenAI", "Anthropic", "LangGraph", "MCP sunucuları", "Çok adımlı iş akışları", "Yapılandırılmış JSON çıktılar", "Versiyonlu prompt'lar"],
    },
    {
      label: "RAG ve bilgi erişimi",
      skills: ["Embedding'ler", "pgvector", "PostgreSQL tam metin arama", "Hibrit arama", "Reciprocal rank fusion", "Atıf kontrolleri"],
    },
    {
      label: "Uygulamalı makine öğrenmesi",
      skills: ["Python", "Kantil tahminleme", "QLoRA ince ayarı", "MLX", "Özellik hatları", "Walk-forward doğrulama", "Model değerlendirme"],
    },
    {
      label: "Full stack ürün geliştirme",
      skills: ["TypeScript", "React", "Next.js", "Node.js", "FastAPI", "Go", "WebSockets"],
    },
    {
      label: "Veri ve bulut",
      skills: ["PostgreSQL", "Redis", "MongoDB", "Docker", "Kubernetes", "AWS ve GCP", "Cloudflare Workers"],
    },
    {
      label: "Kalite ve güvenilirlik",
      skills: ["API ve tarayıcı testleri", "CI/CD", "Gözlemlenebilirlik", "Retry ve fallback", "İnsan onaylı akışlar", "Tenant yetkilendirmesi"],
    },
  ],
  roles: [
    {
      company: "Bolt Insight",
      title: "Full Stack Engineer",
      start: "2026-01",
      end: "2026-06",
      location: "Uzaktan · Londra, Birleşik Krallık",
      summary:
        "Yapay zekâ destekli pazar araştırması ürünleri için üretimde LLM özellikleri: OpenAI ve Anthropic entegrasyonları, kalıcı bağlam, RAG ve gerçek zamanlı streaming.",
      projectId: "bolt-insight",
    },
    {
      company: "Marti Technologies (NYSE: MRT)",
      title: "Senior Software Engineer & Tech Lead",
      start: "2025-07",
      end: "2025-12",
      location: "İstanbul, Türkiye",
      summary:
        "Yüksek trafikli mobilite ürünlerinde frontend ağırlıklı mühendisliği yönetirken Node.js ve Python servislerine, gerçek zamanlı haritalara ve kurye takibine katkı sağladım.",
      projectId: "marti",
    },
    {
      company: "Vodafone",
      title: "Senior Software Engineer",
      start: "2024-04",
      end: "2025-05",
      location: "İstanbul, Türkiye",
      summary:
        "CRM, Red Konsol ve HB Kampanya Paneli dahil; React, Next.js, Node.js ve PostgreSQL ile geliştirilen kurumsal ve e-ticaret uygulamaları.",
      projectId: "vodafone",
    },
    {
      company: "Talent500",
      title: "Software Engineer",
      start: "2022-04",
      end: "2024-04",
      location: "Uzaktan · ABD ve Hindistan",
      summary:
        "Uluslararası SaaS ve İK ürünleri. AI Planet'i uçtan uca tek başıma teslim ettim ve Canvas'ın React'ten Next.js'e geçişine katkı sağladım.",
      projectId: "ai-planet",
    },
    {
      company: "Optimus Software",
      title: "Senior Software Engineer & Team Lead",
      start: "2021-11",
      end: "2022-03",
      location: "İstanbul, Türkiye",
      summary:
        "Trading, e-ticaret ve fon toplama platformlarında frontend ağırlıklı mühendisliği yönettim; backend geliştirmeye katkı sağladım ve mühendislere mentorluk yaptım.",
      projectId: "optimus",
    },
  ],
  earlierRoles: [
    { company: "Serbest çalışma", title: "Full Stack Developer", period: "2021" },
    { company: "M&L Software", title: "Software Engineer", period: "2020" },
    { company: "Morplex Industry", title: "Frontend Developer & Designer", period: "2017" },
  ],
  education: { school: "Giresun Üniversitesi", degree: "Bilgisayar Programcılığı (ön lisans)", period: "2014 – 2016" },
  languages: [
    { name: "Türkçe", level: "Ana dil" },
    { name: "İngilizce", level: "C1, profesyonel" },
  ],
};
