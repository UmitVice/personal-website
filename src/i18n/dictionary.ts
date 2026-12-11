import type { Locale } from "./config";
import { type Dictionary, en } from "./dictionaries/en";
import { tr } from "./dictionaries/tr";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
