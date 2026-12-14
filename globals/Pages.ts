import type { Field, GlobalConfig, Tab } from "payload";
import { FieldBuilder, fieldDescription } from "../lib/cms/fields";
import { LAYOUT_GLOBALS, PAGE_GLOBALS, scopesFor } from "../lib/cms/schema";
import { isLoggedIn, adminField } from "../collections/access";
import { previewFromPath } from "../lib/cms/preview";
import { revalidateAll } from "../lib/cms/revalidate";
import * as SEO from "../lib/seo";
import { camel } from "../lib/cms/schema";

const SCOPE_LABELS: Record<string, string> = {
  hero: "Hero", servicesGrid: "Services", whyPartner: "Why Partner", pricing: "Pricing", faq: "FAQ",
  about: "About", ctaBand: "Call to Action", blogIndex: "Blog Index", postView: "Post Page Text",
};

const seoTab = (path: string, extra: Field[] = []): Tab => ({
  name: "seo",
  label: "SEO",
  fields: [
    { name: "metaTitle", type: "text", admin: { description: "Leave empty to keep the current title." } },
    { name: "metaDescription", type: "textarea", admin: { description: "Leave empty to keep the current description." } },
    { name: "ogImage", label: "Social share image", type: "upload", relationTo: "media" },
    { name: "noindex", label: "Hide from search engines (noindex)", type: "checkbox", defaultValue: false, access: { update: adminField } },
    { name: "excludeFromSitemap", type: "checkbox", defaultValue: false, access: { update: adminField } },
    ...extra,
  ],
  admin: { description: "Search and social settings. Public URL: " + path },
});

function contentTabs(globalKey: string, builder: FieldBuilder): Tab[] {
  return scopesFor(globalKey).map(([name, scope]) => ({
    name,
    label: SCOPE_LABELS[name] ?? "Content",
    fields: builder.scopeFields(scope),
  }));
}

const common = {
  access: { read: () => true, update: isLoggedIn, readVersions: isLoggedIn },
  versions: { drafts: true, max: 25 },
  hooks: { afterChange: [revalidateAll] },
} satisfies Partial<GlobalConfig>;

export const pageGlobals: GlobalConfig[] = PAGE_GLOBALS.map((g) => {
  const builder = new FieldBuilder("p_" + g.key.replace(/[A-Z]/g, (c) => c.toLowerCase()).slice(0, 10));
  const extra: Field[] = g.key === "successStories"
    ? [{ name: "showPage", label: "Show this page publicly", type: "checkbox", defaultValue: false, access: { update: adminField }, admin: { description: "The page currently returns 404 until case studies are approved." } }]
    : [];
  return {
    ...common,
    slug: g.slug,
    label: g.label,
    admin: { group: "Pages", preview: () => previewFromPath(g.path) },
    fields: [{ type: "tabs", tabs: [...contentTabs(g.key, builder), seoTab(g.path, extra)] }],
  } satisfies GlobalConfig;
});

export const layoutGlobals: GlobalConfig[] = LAYOUT_GLOBALS.map((g) => {
  const builder = new FieldBuilder("l_" + g.key);
  const [[, scope]] = scopesFor(g.key);
  return {
    ...common,
    slug: g.slug,
    label: g.label,
    admin: { group: "Site", preview: () => previewFromPath("/") },
    fields: [{ name: g.key, type: "group", label: false, fields: builder.scopeFields(scope) }],
  } satisfies GlobalConfig;
});

/** Site-wide details from lib/seo (contact, booking link, CTA, founder). The site URL stays in code. */
export const SITE_KEYS = [
  "SITE_NAME", "SITE_DESCRIPTION", "CONTACT", "BOOKING_URL", "CTA", "SPENCER_STUDY_CLUB",
  "TIMELINE", "SUPPORT", "OWNERSHIP", "LINKEDIN_COMPANY_URL", "FOUNDER",
] as const;

const SITE_LABELS: Record<string, string> = {
  SITE_NAME: "Site name", SITE_DESCRIPTION: "Site description", CONTACT: "Contact details", BOOKING_URL: "Booking link",
  CTA: "Call-to-action text", SPENCER_STUDY_CLUB: "Spencer Study Club", TIMELINE: "Implementation timeline",
  SUPPORT: "Support wording", OWNERSHIP: "Ownership statement", LINKEDIN_COMPANY_URL: "LinkedIn company URL", FOUNDER: "Founder",
};
const siteLabel = (k: string) => SITE_LABELS[k];
const siteBuilder = new FieldBuilder("s");
export const SiteSettings: GlobalConfig = {
  ...common,
  slug: "site-settings",
  label: "Site Settings",
  admin: { group: "Site", preview: () => previewFromPath("/"), description: "Contact details, booking link and wording shared by every page." },
  fields: SITE_KEYS.map((k) => {
    const fld = siteBuilder.field(camel(k), (SEO as Record<string, unknown>)[k], siteLabel(k));
    const description = fieldDescription(k);
    return fld && description && fld.type !== "group" ? ({ ...fld, admin: { ...(("admin" in fld && fld.admin) || {}), description } } as Field) : fld;
  }).filter((x): x is Field => Boolean(x)),
};
