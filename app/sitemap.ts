import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getPosts } from "@/lib/cms/posts";
import { readGlobal } from "@/lib/cms/content";

export const revalidate = 3600;

const STATIC_ROUTES: { path: string; slug: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", slug: "home", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about-us", slug: "about-us", priority: 0.8, changeFrequency: "monthly" },
  { path: "/what-you-get", slug: "what-you-get", priority: 0.9, changeFrequency: "monthly" },
  { path: "/the-model", slug: "the-model", priority: 0.9, changeFrequency: "monthly" },
  { path: "/partner-criteria", slug: "partner-criteria", priority: 0.8, changeFrequency: "monthly" },
  { path: "/how-to-join", slug: "how-to-join", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact-us", slug: "contact-us", priority: 0.7, changeFrequency: "yearly" },
  { path: "/sitemap", slug: "sitemap-page", priority: 0.3, changeFrequency: "yearly" },
];

type Seo = { noindex?: boolean | null; excludeFromSitemap?: boolean | null; showPage?: boolean | null };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const docs = await Promise.all(STATIC_ROUTES.map((r) => readGlobal(r.slug, false)));
  const staticEntries = STATIC_ROUTES.filter((_, i) => {
    const seo = (docs[i]?.seo ?? null) as Seo | null;
    return !seo?.noindex && !seo?.excludeFromSitemap;
  }).map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const extra: MetadataRoute.Sitemap = [];
  const [stories, blogPage] = await Promise.all([readGlobal("success-stories", false), readGlobal("blog-page", false)]);
  const storiesSeo = (stories?.seo ?? null) as Seo | null;
  if (storiesSeo?.showPage && !storiesSeo.noindex && !storiesSeo.excludeFromSitemap) {
    extra.push({ url: `${SITE_URL}/success-stories`, lastModified: now, changeFrequency: "monthly", priority: 0.6 });
  }
  const posts = await getPosts();
  const blogSeo = (blogPage?.seo ?? null) as Seo | null;
  if (posts.length > 0 && !blogSeo?.noindex && !blogSeo?.excludeFromSitemap) {
    extra.push({ url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 });
  }
  const postEntries = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...staticEntries, ...extra, ...postEntries];
}
