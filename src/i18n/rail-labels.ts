import type { RailLabels } from "@/components/rail/rail";
import type { Locale } from "./config";
import { getDictionary } from "./dictionary";

/**
 * Rail strings for one noun ("product", "project"). Noun placeholders are
 * filled here on the server; {index}, {label}, {count}, {first} and {last}
 * stay for the client island to fill.
 */
export function railLabels(locale: Locale, nouns: { noun: string; nounPlural: string }): RailLabels {
  const rail = getDictionary(locale).rail;
  const fill = (template: string) =>
    template.replaceAll("{noun}", nouns.noun).replaceAll("{nounPlural}", nouns.nounPlural);

  return {
    jumpTo: fill(rail.jumpTo),
    previous: fill(rail.previous),
    next: fill(rail.next),
    goTo: fill(rail.goTo),
    pagination: fill(rail.pagination),
    instructions: rail.instructions,
    announceOne: fill(rail.announceOne),
    announceRange: fill(rail.announceRange),
    list: rail.list,
  };
}
