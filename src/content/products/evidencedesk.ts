import type { Locale } from "@/i18n/config";
import type { Product } from "../types";

const shared = {
  slug: "evidencedesk",
  name: "EvidenceDesk",
  host: "evidencedesk.umitvice.com",
  tone: "green",
  tags: ["Python", "FastAPI", "LangGraph", "pgvector", "Next.js"],
} as const;

const image = { kind: "image", src: "/projects/evidencedesk-preview.png", width: 1440, height: 1139 } as const;

const schema = {
  applicationCategory: "BusinessApplication",
  isAccessibleForFree: true,
  codeRepository: "https://github.com/UmitVice/evidencedesk",
  programmingLanguage: ["Python", "TypeScript"],
  license: "https://opensource.org/licenses/MIT",
} as const;

export const evidencedesk: Record<Locale, Product> = {
  en: {
    ...shared,
    tagline: "RAG support copilot with human review",
    status: "Open source · live demo",
    role: "Independent · sole engineer",
    summary:
      "Turns a support ticket into a source-backed draft note that a person reviews before anything is saved. It shows how retrieval, structured AI output and human approval fit together in a complete product.",
    highlights: [
      "Hybrid retrieval: PostgreSQL full-text search and pgvector similarity, fused with reciprocal rank fusion.",
      "Bounded LangGraph workflow with citation checks. Model output never writes directly; approval saves the exact reviewed proposal in one transaction.",
      "API, database, browser and failure tests in CI, plus a retrieval evaluation published separately from answer quality.",
    ],
    links: [
      { label: "Live demo", href: "https://evidencedesk.umitvice.com/", kind: "live" },
      { label: "Source code", href: "https://github.com/UmitVice/evidencedesk", kind: "source" },
      { label: "Evaluation", href: "https://evidencedesk.umitvice.com/evaluations", kind: "docs" },
    ],
    visual: { ...image, alt: "EvidenceDesk support copilot showing sample tickets and the human review workflow" },
    caseStudy: {
      seoTitle: "EvidenceDesk: RAG Copilot with Human Review",
      seoDescription:
        "How Umithan Vice built EvidenceDesk: hybrid retrieval with pgvector and RRF, a bounded LangGraph workflow, citation checks and human approval before any write.",
      updatedAt: "2026-10-23",
      facts: [
        { label: "Role", value: "Independent · sole engineer" },
        { label: "Status", value: "Open source (MIT) · live demo" },
        { label: "Built", value: "2026" },
        { label: "Stack", value: "Python, FastAPI, LangGraph, PostgreSQL + pgvector, Next.js" },
      ],
      sections: [
        {
          heading: "The problem",
          body: "Support agents lose time searching documentation, and a generic chatbot answer is hard to trust. EvidenceDesk drafts a reply note grounded in retrieved documentation, shows which sources support each claim and leaves the final decision to a person.",
        },
        {
          heading: "Architecture",
          steps: [
            { title: "Retrieve", body: "PostgreSQL full-text search and pgvector similarity search over the documentation." },
            { title: "Fuse", body: "Reciprocal rank fusion merges both result lists into one ranked context." },
            { title: "Draft", body: "A bounded LangGraph workflow produces a structured note, with Cloudflare Workers AI for embeddings and generation." },
            { title: "Verify", body: "Citation and quotation checks tie generated claims to the retrieved sources." },
            { title: "Review", body: "A person approves or rejects the proposal in the Next.js and TypeScript interface." },
            { title: "Save", body: "Approval stores the exact reviewed proposal in one database transaction; retry handling prevents duplicate notes." },
          ],
        },
        {
          heading: "Guardrails",
          bullets: [
            "Model output can never write to the database directly. Only an explicit human approval can.",
            "Session and tenant authorization restrict access to records.",
            "Retries are designed to be idempotent, so a repeated request cannot create a second note.",
          ],
        },
        {
          heading: "Testing and evaluation",
          bullets: [
            "Automated API, database, browser and failure-scenario tests run in CI/CD.",
            "Retrieval evaluation is published separately from answer-quality assessment.",
            "Limitations are documented: the demo uses fictional support cases, and human review of semantic answer quality is still pending.",
          ],
        },
      ],
      schema,
    },
  },
  tr: {
    ...shared,
    tagline: "İnsan onaylı RAG destek asistanı",
    status: "Açık kaynak · canlı demo",
    role: "Bağımsız · tek geliştirici",
    summary:
      "Bir destek talebini, kaynaklarla desteklenmiş bir taslak nota dönüştürür; hiçbir şey kaydedilmeden önce bu notu bir insan inceler. Bilgi erişimi, yapılandırılmış yapay zekâ çıktısı ve insan onayının eksiksiz bir üründe nasıl bir araya geldiğini gösterir.",
    highlights: [
      "Hibrit bilgi erişimi: PostgreSQL tam metin arama ve pgvector benzerlik araması, reciprocal rank fusion ile birleştirilir.",
      "Atıf kontrolleri olan, sınırları belirli bir LangGraph iş akışı. Model çıktısı doğrudan hiçbir şey yazamaz; onay, incelenen önerinin birebir aynısını tek bir transaction'da kaydeder.",
      "CI'da API, veritabanı, tarayıcı ve hata senaryosu testleri; ayrıca yanıt kalitesinden ayrı yayınlanan bir bilgi erişimi değerlendirmesi.",
    ],
    links: [
      { label: "Canlı demo", href: "https://evidencedesk.umitvice.com/", kind: "live" },
      { label: "Kaynak kod", href: "https://github.com/UmitVice/evidencedesk", kind: "source" },
      { label: "Değerlendirme", href: "https://evidencedesk.umitvice.com/evaluations", kind: "docs" },
    ],
    visual: { ...image, alt: "Örnek destek talepleri ve insan onay akışıyla EvidenceDesk destek asistanı" },
    caseStudy: {
      seoTitle: "EvidenceDesk: İnsan Onaylı RAG Asistanı",
      seoDescription:
        "Umithan Vice EvidenceDesk'i nasıl geliştirdi: pgvector ve RRF ile hibrit bilgi erişimi, sınırları belirli bir LangGraph iş akışı, atıf kontrolleri ve her kayıttan önce insan onayı.",
      updatedAt: "2026-10-23",
      facts: [
        { label: "Rol", value: "Bağımsız · tek geliştirici" },
        { label: "Durum", value: "Açık kaynak (MIT) · canlı demo" },
        { label: "Yıl", value: "2026" },
        { label: "Teknolojiler", value: "Python, FastAPI, LangGraph, PostgreSQL + pgvector, Next.js" },
      ],
      sections: [
        {
          heading: "Problem",
          body: "Destek ekipleri dokümantasyonda arama yaparken zaman kaybeder; sıradan bir sohbet botunun yanıtına güvenmek de zordur. EvidenceDesk, bulunan dokümantasyona dayanan bir yanıt notu taslağı hazırlar, her iddiayı hangi kaynakların desteklediğini gösterir ve son kararı bir insana bırakır.",
        },
        {
          heading: "Mimari",
          steps: [
            { title: "Bul", body: "Dokümantasyon üzerinde PostgreSQL tam metin arama ve pgvector benzerlik araması." },
            { title: "Birleştir", body: "Reciprocal rank fusion iki sonuç listesini tek bir sıralı bağlamda birleştirir." },
            { title: "Taslak", body: "Sınırları belirli bir LangGraph iş akışı yapılandırılmış bir not üretir; embedding ve üretim için Cloudflare Workers AI kullanılır." },
            { title: "Doğrula", body: "Atıf ve alıntı kontrolleri, üretilen iddiaları bulunan kaynaklara bağlar." },
            { title: "İncele", body: "Bir insan, Next.js ve TypeScript ile geliştirilen arayüzde öneriyi onaylar ya da reddeder." },
            { title: "Kaydet", body: "Onay, incelenen önerinin birebir aynısını tek bir veritabanı transaction'ında saklar; tekrar deneme kurgusu mükerrer notları önler." },
          ],
        },
        {
          heading: "Güvenlik önlemleri",
          bullets: [
            "Model çıktısı veritabanına asla doğrudan yazamaz; bunu yalnızca açık bir insan onayı yapabilir.",
            "Oturum ve tenant yetkilendirmesi kayıtlara erişimi sınırlar.",
            "Tekrar denemeler idempotent tasarlandı; aynı istek tekrarlansa da ikinci bir not oluşmaz.",
          ],
        },
        {
          heading: "Test ve değerlendirme",
          bullets: [
            "Otomatik API, veritabanı, tarayıcı ve hata senaryosu testleri CI/CD'de çalışır.",
            "Bilgi erişimi değerlendirmesi, yanıt kalitesi değerlendirmesinden ayrı yayınlanır.",
            "Sınırlar belgelenmiştir: demo kurgusal destek vakaları kullanır ve anlamsal yanıt kalitesinin insan tarafından incelenmesi henüz tamamlanmadı.",
          ],
        },
      ],
      schema,
    },
  },
};
