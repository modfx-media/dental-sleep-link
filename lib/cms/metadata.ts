import type { Metadata } from "next";
import type { SeoFields } from "./content";

function pick(cms: string | null | undefined, fallback: string): string {
  return typeof cms === "string" && cms.trim() !== "" ? cms : fallback;
}

/** Same metadata shape the designed pages had, with CMS overrides when published. */
export function pageMetadata(
  fallback: { title: string; description: string; path: string },
  seo: SeoFields | null,
): Metadata {
  const title = pick(seo?.metaTitle, fallback.title);
  const description = pick(seo?.metaDescription, fallback.description);
  const image = seo?.ogImage && typeof seo.ogImage === "object" && seo.ogImage.url ? seo.ogImage.url : null;
  const meta: Metadata = {
    title,
    description,
    alternates: { canonical: fallback.path },
    openGraph: { title, description, url: fallback.path, type: "website", ...(image ? { images: [{ url: image }] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
  if (seo?.noindex) meta.robots = { index: false, follow: true };
  return meta;
}

/** Home page: the root layout already defines the designed metadata; only override what the CMS sets. */
export function homeMetadata(seo: SeoFields | null): Metadata {
  if (!seo) return {};
  const meta: Metadata = {};
  const image = seo.ogImage && typeof seo.ogImage === "object" && seo.ogImage.url ? seo.ogImage.url : null;
  if (seo.metaTitle?.trim()) {
    meta.title = { absolute: seo.metaTitle };
  }
  if (seo.metaDescription?.trim()) meta.description = seo.metaDescription;
  if (meta.title || meta.description || image) {
    const t = seo.metaTitle?.trim() ? seo.metaTitle : undefined;
    const d = seo.metaDescription?.trim() ? seo.metaDescription : undefined;
    meta.openGraph = { ...(t ? { title: t } : {}), ...(d ? { description: d } : {}), ...(image ? { images: [{ url: image }] } : {}) };
    meta.twitter = { card: "summary_large_image", ...(t ? { title: t } : {}), ...(d ? { description: d } : {}), ...(image ? { images: [image] } : {}) };
  }
  if (seo.noindex) meta.robots = { index: false, follow: true };
  return meta;
}
