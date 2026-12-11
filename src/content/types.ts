/**
 * Shapes of the portfolio content. Every locale provides the same structure;
 * slugs, links and images are identical across locales, only copy changes.
 */

export type LinkKind = "live" | "source" | "docs" | "model" | "reference";

export interface ProjectLink {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProductVisual = { kind: "vaniras-forecast" } | ({ kind: "image" } & ImageAsset);

export interface CaseStudySection {
  heading: string;
  body?: string;
  bullets?: readonly string[];
  /** Rendered as an ordered flow, e.g. a request pipeline. */
  steps?: readonly { title: string; body: string }[];
}

export interface CaseStudy {
  seoTitle: string;
  seoDescription: string;
  /** ISO date of the last content update. */
  updatedAt: string;
  facts: readonly { label: string; value: string }[];
  sections: readonly CaseStudySection[];
  /** Technologies grouped by layer, shown as chip rows. */
  stack?: { heading: string; groups: readonly { label: string; items: readonly string[] }[] };
  gallery?: { heading: string; images: readonly (ImageAsset & { caption: string })[] };
  pullQuote?: string;
  callout?: { title: string; body: string };
  disclaimer?: string;
  schema: {
    applicationCategory: string;
    isAccessibleForFree?: boolean;
    codeRepository?: string;
    programmingLanguage?: readonly string[];
    license?: string;
  };
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  role: string;
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
  links: readonly ProjectLink[];
  /** Shown next to the links when the source code is private. */
  sourceNote?: string;
  visual: ProductVisual;
  /** Host shown in the browser-frame address bar. */
  host: string;
  tone: "blue" | "green" | "ink" | "amber" | "clay";
  caseStudy?: CaseStudy;
}

export type CaseStudyProduct = Product & { caseStudy: CaseStudy };

export interface CompanyProject {
  id: string;
  company: string;
  name: string;
  role: string;
  period: string;
  highlights: readonly string[];
  tags: readonly string[];
  links: readonly ProjectLink[];
}
