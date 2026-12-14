import schemaJson from "./content-schema.json";

export type TextSlot = { key: string; value: string; kind: "text" | "link" | "image"; tag: string };
export type ScopeSchema = { global: string; file: string; texts: TextSlot[]; data: Record<string, unknown> };
export const contentSchema = schemaJson as unknown as { scopes: Record<string, ScopeSchema> };

/** Page globals: slug, admin label, public path, and the scopes (designed sections) they hold. */
export const PAGE_GLOBALS = [
  { key: "home", slug: "home", label: "Home", path: "/" },
  { key: "aboutUs", slug: "about-us", label: "About Us", path: "/about-us" },
  { key: "whatYouGet", slug: "what-you-get", label: "What You Get", path: "/what-you-get" },
  { key: "theModel", slug: "the-model", label: "The Model", path: "/the-model" },
  { key: "partnerCriteria", slug: "partner-criteria", label: "Partner Criteria", path: "/partner-criteria" },
  { key: "howToJoin", slug: "how-to-join", label: "How to Join", path: "/how-to-join" },
  { key: "contactUs", slug: "contact-us", label: "Contact Us", path: "/contact-us" },
  { key: "successStories", slug: "success-stories", label: "Success Stories", path: "/success-stories" },
  { key: "sitemapPage", slug: "sitemap-page", label: "Sitemap Page", path: "/sitemap" },
  { key: "blogPage", slug: "blog-page", label: "Blog Page", path: "/blog" },
] as const;

export const LAYOUT_GLOBALS = [
  { key: "header", slug: "header", label: "Header" },
  { key: "footer", slug: "footer", label: "Footer" },
] as const;

export function scopesFor(globalKey: string): [string, ScopeSchema][] {
  return Object.entries(contentSchema.scopes).filter(([, s]) => s.global === globalKey);
}

export const IMAGE_PATH = /^\/images\/.+\.(webp|png|jpe?g|svg|avif|gif)$/i;

export function camel(name: string): string {
  if (!/[A-Z]{2}|_/.test(name)) return name;
  return name.toLowerCase().replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}
