import type { Locale } from "@/i18n/config";
import type { Product } from "../types";

const CHANNEL = "https://www.youtube.com/channel/UCmNUVf4udPXUGBF75e5ZXvw";

const shared = {
  slug: "angel-event",
  name: "Angel Event",
  host: "youtube.com · Angel Event",
  tone: "amber",
  tags: ["Unity", "C#", ".NET", "YouTube Live API", "OBS"],
} as const;

const image = { kind: "image", src: "/projects/angel-event-preview.webp", width: 1600, height: 900 } as const;

const schema = {
  applicationCategory: "GameApplication",
  isAccessibleForFree: true,
  programmingLanguage: ["C#"],
} as const;

/** Legal pages of the live game, linked from the case study and the stream descriptions. */
export const angelEventLegalPaths = { privacy: "/projects/angel-event/privacy", terms: "/projects/angel-event/terms" } as const;

export const angelEvent: Record<Locale, Product> = {
  en: {
    ...shared,
    tagline: "Interactive live-stream game played from YouTube chat",
    status: "Live daily on YouTube",
    role: "Independent · sole engineer",
    summary:
      "A 3D Turkish village wedding streamed live every day. Viewers play only by writing in the live chat: a character with their name joins the dance within seconds, and they can queue to become the bride or the groom.",
    highlights: [
      "Reads the channel's live chat continuously over the YouTube Live Streaming API and turns commands into on-stage actions in seconds.",
      "Up to 200 viewers on stage at once, with a fair turn queue for the bride and groom roles and two couples at a time.",
      "Runs on one machine: a Unity renderer, a .NET gateway and OBS, with every viewer-facing text and voice line in Turkish.",
    ],
    links: [
      { label: "Watch on YouTube", href: CHANNEL, kind: "live" },
      { label: "Privacy policy", href: `https://www.umitvice.com/en${angelEventLegalPaths.privacy}`, kind: "docs" },
      { label: "Terms of use", href: `https://www.umitvice.com/en${angelEventLegalPaths.terms}`, kind: "docs" },
    ],
    sourceNote: "Source code is private.",
    visual: { ...image, alt: "Angel Event live stream: guests dancing a halay at a village wedding, with chat commands on screen" },
    caseStudy: {
      seoTitle: "Angel Event: a live-stream game played from YouTube chat",
      seoDescription:
        "How Umithan Vice built Angel Event: a daily interactive YouTube live stream where viewers join a 3D village wedding by writing in the chat.",
      updatedAt: "2026-12-18",
      facts: [
        { label: "Role", value: "Independent · sole engineer" },
        { label: "Status", value: "Live daily on YouTube" },
        { label: "Built", value: "2026" },
        { label: "Stack", value: "Unity (C#), .NET gateway, YouTube Live Streaming API, OBS" },
      ],
      sections: [
        {
          heading: "The idea",
          body: "Most live streams are watched; this one is played. The audience is the cast: every viewer who writes \"kadın\" or \"erkek\" in the chat gets a character with their display name that dances in the halay, and simple words such as \"takla\" (flip) or \"gelin\" (bride) make it act.",
        },
        {
          heading: "How it works",
          steps: [
            { title: "Read", body: "The gateway keeps a streaming connection to the channel's own live chat through the YouTube Live Streaming API." },
            { title: "Understand", body: "Turkish commands are matched with case and accent folding and common typos, so \"ZIPLA\", \"zıpla\" and \"zipla\" are one word." },
            { title: "Decide", body: "A deterministic game core places guests, runs the turn queue for the bride and groom and keeps the crowd within its limits." },
            { title: "Show", body: "The Unity renderer animates up to 200 guests and the on-screen cards; OBS sends the picture to YouTube." },
          ],
        },
        {
          heading: "Respecting viewers",
          bullets: [
            "The software only accesses the channel owner's own broadcasts, chat and videos; no viewer ever signs in.",
            "Stored chat data is kept for at most 30 days, and any viewer can ask for their data to be deleted.",
            "The privacy policy and terms of use below explain what is collected and why.",
          ],
        },
      ],
      schema,
    },
  },
  tr: {
    ...shared,
    tagline: "YouTube sohbetinden oynanan etkileşimli canlı yayın oyunu",
    status: "YouTube'da her gün canlı",
    role: "Bağımsız · tek geliştirici",
    summary:
      "Her gün canlı yayınlanan 3D bir kır düğünü. İzleyiciler yalnızca canlı sohbete yazarak oynar: adlarını taşıyan bir karakter saniyeler içinde halaya katılır, gelin ya da damat olmak için sıraya girebilirler.",
    highlights: [
      "Kanalın canlı sohbetini YouTube Live Streaming API ile kesintisiz okur, komutları saniyeler içinde sahnede harekete çevirir.",
      "Sahnede aynı anda 200 izleyiciye kadar yer; gelin ve damat rolleri için adil bir sıra ve aynı anda iki çift.",
      "Tek bilgisayarda çalışır: Unity sahnesi, .NET ağ geçidi ve OBS; izleyicinin gördüğü ve duyduğu her şey Türkçe.",
    ],
    links: [
      { label: "YouTube'da izle", href: CHANNEL, kind: "live" },
      { label: "Gizlilik politikası", href: `https://www.umitvice.com/tr${angelEventLegalPaths.privacy}`, kind: "docs" },
      { label: "Kullanım şartları", href: `https://www.umitvice.com/tr${angelEventLegalPaths.terms}`, kind: "docs" },
    ],
    sourceNote: "Kaynak kod gizli.",
    visual: { ...image, alt: "Angel Event canlı yayını: kır düğününde halay çeken misafirler ve ekrandaki sohbet komutları" },
    caseStudy: {
      seoTitle: "Angel Event: YouTube sohbetinden oynanan canlı yayın oyunu",
      seoDescription:
        "Umithan Vice'ın Angel Event'i nasıl geliştirdiği: izleyicilerin sohbete yazarak 3D bir kır düğününe katıldığı günlük etkileşimli YouTube canlı yayını.",
      updatedAt: "2026-12-18",
      facts: [
        { label: "Rol", value: "Bağımsız · tek geliştirici" },
        { label: "Durum", value: "YouTube'da her gün canlı" },
        { label: "Yapım", value: "2026" },
        { label: "Teknoloji", value: "Unity (C#), .NET ağ geçidi, YouTube Live Streaming API, OBS" },
      ],
      sections: [
        {
          heading: "Fikir",
          body: "Çoğu canlı yayın izlenir; bu yayın oynanır. Oyuncular izleyicilerdir: sohbete \"kadın\" ya da \"erkek\" yazan herkesin adını taşıyan bir karakteri halaya katılır, \"takla\" ya da \"gelin\" gibi basit kelimeler onu harekete geçirir.",
        },
        {
          heading: "Nasıl çalışır",
          steps: [
            { title: "Okur", body: "Ağ geçidi YouTube Live Streaming API ile kanalın kendi canlı sohbetine sürekli bağlı kalır." },
            { title: "Anlar", body: "Türkçe komutlar büyük-küçük harf, Türkçe karakter ve sık yazım hatalarına dayanıklı eşleşir; \"ZIPLA\", \"zıpla\" ve \"zipla\" aynı kelimedir." },
            { title: "Karar verir", body: "Belirlenimci bir oyun çekirdeği misafirleri yerleştirir, gelin ve damat sırasını yönetir, kalabalığı sınırlar içinde tutar." },
            { title: "Gösterir", body: "Unity sahnesi 200 misafire kadar canlandırır ve ekran kartlarını çizer; OBS görüntüyü YouTube'a gönderir." },
          ],
        },
        {
          heading: "İzleyiciye saygı",
          bullets: [
            "Yazılım yalnızca kanal sahibinin kendi yayınlarına, sohbetine ve videolarına erişir; hiçbir izleyici giriş yapmaz.",
            "Saklanan sohbet verisi en fazla 30 gün tutulur ve her izleyici verilerinin silinmesini isteyebilir.",
            "Aşağıdaki gizlilik politikası ve kullanım şartları neyin neden toplandığını açıklar.",
          ],
        },
      ],
      schema,
    },
  },
};
