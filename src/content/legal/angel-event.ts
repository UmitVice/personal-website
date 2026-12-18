/**
 * Privacy policy and terms of use of the Angel Event live game, per locale.
 * Paragraphs and bullets may hold links as [text](url).
 */
import type { Locale } from "@/i18n/config";
import { PERSON } from "@/lib/site";

export type LegalDocId = "privacy" | "terms";

export interface LegalSection {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  intro: readonly string[];
  sections: readonly LegalSection[];
}

const CHANNEL = "https://www.youtube.com/channel/UCmNUVf4udPXUGBF75e5ZXvw";
const YT_TERMS = "https://www.youtube.com/t/terms";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const GUIDELINES = "https://www.youtube.com/howyoutubeworks/policies/community-guidelines/";
const PERMISSIONS = "https://myaccount.google.com/permissions";
const EMAIL = `[${PERSON.email}](mailto:${PERSON.email})`;
const UPDATED = "2026-12-18";

export const angelEventLegal: Record<Locale, Record<LegalDocId, LegalDoc>> = {
  en: {
    privacy: {
      title: "Angel Event: Privacy Policy",
      description: "What data the Angel Event live game receives from YouTube, how it is used, how long it is kept and how to have it deleted.",
      updated: UPDATED,
      intro: [
        `This policy explains what happens to your data when you take part in the live streams of the YouTube channel [Angel Event | Canlı Eğlence](${CHANNEL}), run by ${PERSON.name} ("we"). The game is run by our own software, Live Worlds, which **uses YouTube API Services**.`,
        `By writing in our live chat you also agree to the [YouTube Terms of Service](${YT_TERMS}), and YouTube processes your data under the [Google Privacy Policy](${GOOGLE_PRIVACY}).`,
      ],
      sections: [
        {
          heading: "What we receive",
          paragraphs: ["Only what YouTube makes available to the channel owner for our own live streams and videos:"],
          bullets: [
            "the messages you write in our live chat, with your public display name, channel ID and profile picture;",
            "whether you subscribed to our channel, only if your subscriptions are public;",
            "comments you write on our own videos;",
            "totals for our own channel and streams, such as concurrent viewers.",
          ],
        },
        {
          heading: "What we do not collect",
          paragraphs: ["We never ask you to sign in, we do not collect email addresses or payment details, and this site and the game use no cookies for tracking or advertising."],
        },
        {
          heading: "How we use it",
          bullets: [
            "to run the game: your character joins the stream with your display name and picture and does what your commands ask;",
            "to welcome you, thank new subscribers and show in-game scores on the stream;",
            "to remove abusive messages and block spam in our chat;",
            "to understand, for the channel owner only, which parts of the stream viewers enjoy, for example which commands are used.",
          ],
        },
        {
          heading: "Who we share it with",
          paragraphs: [
            "Your display name and picture appear on our public live stream while you play. We do not sell or rent data and we do not share it for advertising.",
            "After a stream, chat text may be summarized for the channel owner by an AI service provider (Anthropic) under its API terms. Nothing else leaves the channel owner's computer.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: ["Data is stored only on the channel owner's computer. Chat messages, names, channel IDs, profile pictures and subscriber lists are deleted, or refreshed from YouTube, within 30 days."],
        },
        {
          heading: "Your choices",
          bullets: [
            "Stop taking part at any time, or write \"sil\" in the chat to remove your character from the game.",
            `Ask us to delete everything we hold about you: email ${EMAIL} with your YouTube display name or channel link. We delete it within 7 days.`,
            `The channel owner can revoke our software's access to the YouTube account at any time on [Google's security settings page](${PERMISSIONS}); the data our software stored is then deleted within 30 days.`,
          ],
        },
        {
          heading: "Changes and contact",
          paragraphs: [`We will update the date above when this policy changes. Questions or complaints about privacy: ${EMAIL}.`],
        },
      ],
    },
    terms: {
      title: "Angel Event: Terms of Use",
      description: "The rules for taking part in the Angel Event interactive live streams on YouTube.",
      updated: UPDATED,
      intro: [
        `These terms apply when you take part in the interactive live streams of the YouTube channel [Angel Event | Canlı Eğlence](${CHANNEL}). The game is run by our software, which uses YouTube API Services.`,
        `**By taking part you agree to be bound by the [YouTube Terms of Service](${YT_TERMS})** and the [YouTube Community Guidelines](${GUIDELINES}).`,
      ],
      sections: [
        {
          heading: "Taking part",
          bullets: [
            "Anyone can play by writing commands in the live chat. It is free; nothing can be bought in the game.",
            "Your public display name and profile picture appear on the stream while your character is in the game.",
            "Roles such as bride and groom are given in turn from a fair queue; places and timings are not guaranteed.",
            "We may remove messages or block accounts that break the YouTube Community Guidelines or disturb other players.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: ["How we handle your data is described in our [Privacy Policy](/en/projects/angel-event/privacy)."],
        },
        {
          heading: "Changes and contact",
          paragraphs: [`We may update these terms; the date above shows the latest version. Contact: ${EMAIL}.`],
        },
      ],
    },
  },
  tr: {
    privacy: {
      title: "Angel Event: Gizlilik Politikası",
      description: "Angel Event canlı yayın oyununun YouTube'dan hangi verileri aldığı, bunları nasıl kullandığı, ne kadar sakladığı ve nasıl silindiği.",
      updated: UPDATED,
      intro: [
        `Bu politika, ${PERSON.name} tarafından yürütülen [Angel Event | Canlı Eğlence](${CHANNEL}) YouTube kanalının canlı yayınlarına katıldığınızda verilerinize ne olduğunu açıklar. Oyunu kendi yazılımımız Live Worlds çalıştırır ve bu yazılım **YouTube API Hizmetlerini kullanır**.`,
        `Canlı sohbete yazdığınızda [YouTube Hizmet Şartları](${YT_TERMS})'nı da kabul etmiş olursunuz; YouTube verilerinizi [Google Gizlilik Politikası](${GOOGLE_PRIVACY})'na göre işler.`,
      ],
      sections: [
        {
          heading: "Aldığımız veriler",
          paragraphs: ["Yalnızca YouTube'un kendi yayınlarımız ve videolarımız için kanal sahibine sunduğu veriler:"],
          bullets: [
            "canlı sohbete yazdığınız mesajlar ile herkese açık adınız, kanal kimliğiniz ve profil fotoğrafınız;",
            "kanalımıza abone olduğunuz bilgisi (yalnızca abonelikleriniz herkese açıksa);",
            "videolarımıza yazdığınız yorumlar;",
            "kanalımız ve yayınlarımız için toplam sayılar (örneğin anlık izleyici sayısı).",
          ],
        },
        {
          heading: "Toplamadığımız veriler",
          paragraphs: ["Sizden asla giriş yapmanızı istemeyiz; e-posta adresi ya da ödeme bilgisi toplamayız. Bu site ve oyun takip ya da reklam amaçlı çerez kullanmaz."],
        },
        {
          heading: "Verileri nasıl kullanırız",
          bullets: [
            "oyunu çalıştırmak için: karakteriniz adınız ve fotoğrafınızla yayına katılır ve komutlarınızı yapar;",
            "sizi karşılamak, yeni abonelere teşekkür etmek ve oyun içi puanları yayında göstermek için;",
            "kötü mesajları kaldırmak ve sohbetteki spam'i engellemek için;",
            "yalnızca kanal sahibinin, yayının hangi bölümlerinin sevildiğini (örneğin hangi komutların kullanıldığını) anlaması için.",
          ],
        },
        {
          heading: "Kimlerle paylaşırız",
          paragraphs: [
            "Oynadığınız sürece adınız ve fotoğrafınız herkese açık canlı yayınımızda görünür. Veri satmayız, kiralamayız ve reklam için paylaşmayız.",
            "Yayından sonra sohbet metni, kanal sahibine özet çıkarmak için bir yapay zekâ hizmet sağlayıcısı (Anthropic) tarafından, onun API şartlarına göre işlenebilir. Bunun dışında hiçbir veri kanal sahibinin bilgisayarından çıkmaz.",
          ],
        },
        {
          heading: "Ne kadar saklarız",
          paragraphs: ["Veriler yalnızca kanal sahibinin bilgisayarında tutulur. Sohbet mesajları, adlar, kanal kimlikleri, profil fotoğrafları ve abone listeleri en geç 30 gün içinde silinir ya da YouTube'dan yenilenir."],
        },
        {
          heading: "Seçimleriniz",
          bullets: [
            "İstediğiniz zaman oyundan çıkabilirsiniz; karakterinizi kaldırmak için sohbete \"sil\" yazın.",
            `Hakkınızda tuttuğumuz her şeyin silinmesini isteyebilirsiniz: YouTube adınız ya da kanal bağlantınızla ${EMAIL} adresine yazın; 7 gün içinde sileriz.`,
            `Kanal sahibi, yazılımımızın YouTube hesabına erişimini [Google güvenlik ayarları sayfasından](${PERMISSIONS}) istediği zaman kaldırabilir; bu durumda yazılımın sakladığı veriler 30 gün içinde silinir.`,
          ],
        },
        {
          heading: "Değişiklikler ve iletişim",
          paragraphs: [`Bu politika değiştiğinde yukarıdaki tarihi güncelleriz. Gizlilikle ilgili soru ve şikâyetler için: ${EMAIL}.`],
        },
      ],
    },
    terms: {
      title: "Angel Event: Kullanım Şartları",
      description: "YouTube'daki Angel Event etkileşimli canlı yayınlarına katılım kuralları.",
      updated: UPDATED,
      intro: [
        `Bu şartlar, [Angel Event | Canlı Eğlence](${CHANNEL}) YouTube kanalının etkileşimli canlı yayınlarına katıldığınızda geçerlidir. Oyunu, YouTube API Hizmetlerini kullanan kendi yazılımımız çalıştırır.`,
        `**Katılarak [YouTube Hizmet Şartları](${YT_TERMS})'na ve [YouTube Topluluk Kuralları](${GUIDELINES})'na bağlı olmayı kabul edersiniz.**`,
      ],
      sections: [
        {
          heading: "Katılım",
          bullets: [
            "Canlı sohbete komut yazan herkes oynayabilir. Oyun ücretsizdir; oyunda satın alınabilen hiçbir şey yoktur.",
            "Karakteriniz oyundayken herkese açık adınız ve profil fotoğrafınız yayında görünür.",
            "Gelin ve damat gibi roller adil bir sırayla verilir; sıra ve süre garanti edilmez.",
            "YouTube Topluluk Kurallarına aykırı ya da diğer oyuncuları rahatsız eden mesajları kaldırabilir, hesapları engelleyebiliriz.",
          ],
        },
        {
          heading: "Gizlilik",
          paragraphs: ["Verilerinizi nasıl işlediğimiz [Gizlilik Politikası](/tr/projects/angel-event/privacy)'nda anlatılır."],
        },
        {
          heading: "Değişiklikler ve iletişim",
          paragraphs: [`Bu şartları güncelleyebiliriz; yukarıdaki tarih en son sürümü gösterir. İletişim: ${EMAIL}.`],
        },
      ],
    },
  },
};

export const legalDocIds: readonly LegalDocId[] = ["privacy", "terms"];
