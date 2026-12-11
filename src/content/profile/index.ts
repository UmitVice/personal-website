import { type Locale, localeMeta } from "@/i18n/config";
import { en } from "./en";
import { tr } from "./tr";
import type { Profile } from "./types";

export type { Profile, Role } from "./types";

const profiles: Record<Locale, Profile> = { en, tr };

export function getProfile(locale: Locale): Profile {
  return profiles[locale];
}

/** Formats a YYYY-MM string as "Jan 2026" or "Oca 2026". */
export function formatMonth(isoMonth: string, locale: Locale): string {
  const formatter = new Intl.DateTimeFormat(localeMeta[locale].intl, { month: "short", year: "numeric", timeZone: "UTC" });
  return formatter.format(new Date(`${isoMonth}-01T00:00:00Z`));
}
