import config from "@payload-config";
import { getPayload } from "payload";
import { PUBLISHED_POSTS, type Post, type PostBlock } from "../posts";
import { withCMS } from "./safe";
import { isDraft } from "./content";

type Row = Record<string, unknown>;
const str = (v: unknown, d = ""): string => (typeof v === "string" ? v : d);

function toBlock(b: Row): PostBlock | null {
  const items = Array.isArray(b.items) ? (b.items as Row[]).map((i) => str(i.value)).filter(Boolean) : [];
  switch (b.blockType) {
    case "p": return { type: "p", text: str(b.text) };
    case "h2": return { type: "h2", text: str(b.text), ...(str(b.anchor) ? { id: str(b.anchor) } : {}) };
    case "h3": return { type: "h3", text: str(b.text), ...(str(b.anchor) ? { id: str(b.anchor) } : {}) };
    case "ul": return { type: "ul", items };
    case "ol": return { type: "ol", items };
    case "callout": return { type: "callout", title: str(b.title), text: str(b.text) };
    case "quote": return { type: "quote", text: str(b.text), ...(str(b.cite) ? { cite: str(b.cite) } : {}) };
    default: return null;
  }
}

function toPost(d: Row): Post | null {
  const slug = str(d.slug);
  if (!slug) return null;
  const image = d.image && typeof d.image === "object" ? (d.image as Row) : null;
  const author = (d.author as Row) ?? {};
  const name = str(author.name, "Dental Sleep Link");
  return {
    slug,
    title: str(d.title),
    excerpt: str(d.excerpt),
    category: (str(d.category, "Clinical") as Post["category"]),
    date: str(d.date),
    read: str(d.read, "5 min"),
    image: str(image?.url, "/images/blog/post-1.webp"),
    imageAlt: str(d.imageAlt) || str(image?.alt),
    author: {
      name,
      role: str(author.role),
      initials: str(author.initials) || name.split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase(),
      pending: Boolean(author.pending),
    },
    tags: Array.isArray(d.tags) ? (d.tags as Row[]).map((t) => str(t.value)).filter(Boolean) : [],
    body: Array.isArray(d.body) ? (d.body as Row[]).map(toBlock).filter((b): b is PostBlock => Boolean(b)) : [],
    featured: Boolean(d.featured),
    pendingReview: false,
  };
}

/** Published CMS posts first (CMS wins on slug), then any published hardcoded posts. Drafts only in preview. */
export async function getPosts(): Promise<Post[]> {
  const draft = await isDraft();
  const cms = await withCMS(async () => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "posts",
      draft,
      depth: 1,
      limit: 200,
      sort: "-createdAt",
      overrideAccess: true,
      ...(draft ? {} : { where: { _status: { equals: "published" } } }),
    });
    return res.docs.map((d) => toPost(d as unknown as Row)).filter((p): p is Post => Boolean(p));
  }, [] as Post[]);
  const seen = new Set(cms.map((p) => p.slug));
  return [...cms, ...PUBLISHED_POSTS.filter((p) => !seen.has(p.slug))];
}

export function absoluteImage(src: string, siteUrl: string): string {
  return /^https?:\/\//.test(src) ? src : siteUrl + src;
}
