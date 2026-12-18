/**
 * Products (independently built) and company projects shown in the work
 * rails and case-study pages, per locale.
 */
import type { Locale } from "@/i18n/config";
import { companyProjects } from "./company-projects";
import { angelEvent } from "./products/angel-event";
import { candela } from "./products/candela";
import { evidencedesk } from "./products/evidencedesk";
import { lifeWorld } from "./products/life-world";
import { vaniras } from "./products/vaniras";
import { vexterion } from "./products/vexterion";
import type { CaseStudyProduct, CompanyProject, Product } from "./types";

export type * from "./types";

/** Rail and case-study order. */
const catalog = [vaniras, vexterion, candela, angelEvent, evidencedesk, lifeWorld] as const;

export function getProducts(locale: Locale): readonly Product[] {
  return catalog.map((product) => product[locale]);
}

export function getCompanyProjects(locale: Locale): readonly CompanyProject[] {
  return companyProjects[locale];
}

export function getCaseStudies(locale: Locale): readonly CaseStudyProduct[] {
  return getProducts(locale).filter((product): product is CaseStudyProduct => product.caseStudy !== undefined);
}

export function getCaseStudy(locale: Locale, slug: string): CaseStudyProduct | undefined {
  return getCaseStudies(locale).find((product) => product.slug === slug);
}

/** Slugs with a case-study page; identical in every locale. */
export const caseStudySlugs = getCaseStudies("en").map((product) => product.slug);
