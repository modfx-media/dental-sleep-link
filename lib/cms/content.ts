import config from "@payload-config";
import { draftMode } from "next/headers";
import { cache } from "react";
import { getPayload } from "payload";
import { withCMS } from "./safe";
import { globalScopes, toOverride } from "./to-content";
import { camel } from "./schema";
import type { CMSContent } from "./content-client";
import * as SEO from "../seo";

export type SeoFields = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImage?: { url?: string | null; alt?: string | null } | number | null;
  noindex?: boolean | null;
  excludeFromSitemap?: boolean | null;
  showPage?: boolean | null;
};

export async function isDraft(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

/** Published global (or latest draft in preview). Null when nothing is published yet. */
export async function readGlobal(slug: string, draft?: boolean): Promise<Record<string, unknown> | null> {
  const useDraft = draft ?? (await isDraft());
  return withCMS(async () => {
    const payload = await getPayload({ config });
    const doc = (await payload.findGlobal({ slug: slug as never, draft: useDraft, depth: 1, overrideAccess: true })) as unknown as Record<string, unknown> | null;
    if (!doc) return null;
    if (!useDraft && doc._status !== "published") return null;
    return doc;
  }, null);
}

export const getPageContent = cache(async function getPageContent(globalKey: string, slug: string): Promise<{ content: CMSContent | null; seo: SeoFields | null }> {
  const doc = await readGlobal(slug);
  if (!doc) return { content: null, seo: null };
  return { content: { scopes: globalScopes(globalKey, doc) }, seo: (doc.seo as SeoFields) ?? null };
});

const SITE_KEYS = [
  "SITE_NAME", "SITE_DESCRIPTION", "CONTACT", "BOOKING_URL", "CTA", "SPENCER_STUDY_CLUB",
  "TIMELINE", "SUPPORT", "OWNERSHIP", "LINKEDIN_COMPANY_URL", "FOUNDER",
] as const;

/** Header, footer and site settings for the root layout. */
export const getLayoutContent = cache(async function getLayoutContent(): Promise<CMSContent | null> {
  const draft = await isDraft();
  const [header, footer, site] = await Promise.all([
    readGlobal("header", draft),
    readGlobal("footer", draft),
    readGlobal("site-settings", draft),
  ]);
  if (!header && !footer && !site) return null;
  const siteOverrides: Record<string, unknown> = {};
  if (site) {
    for (const key of SITE_KEYS) {
      const o = toOverride((SEO as Record<string, unknown>)[key], site[camel(key)]);
      if (o !== undefined) siteOverrides[key] = o;
    }
  }
  return {
    scopes: { ...globalScopes("header", header), ...globalScopes("footer", footer) },
    site: siteOverrides,
  };
});
