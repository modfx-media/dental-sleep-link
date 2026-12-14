/**
 * Idempotent import of every hardcoded page, section, header/footer, site setting, blog post and image
 * into Payload. Everything is saved as a DRAFT: the public site keeps rendering the designed defaults
 * until an editor reviews and publishes in /admin.
 *
 *   npm run cms:import            (dry run: prints counts only)
 *   npm run cms:import -- --apply (writes drafts)
 *   npm run cms:import -- --verify (checks drafts render the same content as the code)
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { Payload } from "payload";
import { contentSchema, PAGE_GLOBALS, LAYOUT_GLOBALS, scopesFor, camel, IMAGE_PATH } from "../lib/cms/schema";
import { globalScopes, toOverride } from "../lib/cms/to-content";
import { mergeContent } from "../lib/cms/merge";
import { POSTS } from "../lib/posts";
import * as SEO from "../lib/seo";

if (!process.env.PAYLOAD_SECRET) process.env.PAYLOAD_SECRET = crypto.randomBytes(32).toString("hex");
const APPLY = process.argv.includes("--apply");
const VERIFY = process.argv.includes("--verify");
// --publish is only for an isolated test database (visual QA). It refuses to run against Neon.
const PUBLISH = process.argv.includes("--publish");
if (PUBLISH && /neon\.tech/.test(process.env.DATABASE_URL || "")) {
  throw new Error("--publish is not allowed against the Neon database; publish in /admin after review");
}

const SITE_KEYS = ["SITE_NAME", "SITE_DESCRIPTION", "CONTACT", "BOOKING_URL", "CTA", "SPENCER_STUDY_CLUB", "TIMELINE", "SUPPORT", "OWNERSHIP", "LINKEDIN_COMPANY_URL", "FOUNDER"] as const;

// ---------- images ----------
const altBySrc = new Map<string, string>();
function collectAlts() {
  for (const scope of Object.values(contentSchema.scopes)) {
    // alt slots directly follow their src slot inside the same element
    scope.texts.forEach((t, i) => {
      if (t.kind !== "image") return;
      const near = scope.texts.slice(Math.max(0, i - 2), i + 3).find((x) => x.tag === "alt");
      if (near && !altBySrc.has(t.value)) altBySrc.set(t.value, near.value);
    });
  }
  for (const p of POSTS) if (!altBySrc.has(p.image)) altBySrc.set(p.image, p.imageAlt);
}

function allImagePaths(): string[] {
  const set = new Set<string>();
  const walk = (v: unknown) => {
    if (typeof v === "string" && IMAGE_PATH.test(v)) set.add(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  for (const s of Object.values(contentSchema.scopes)) {
    // Remote images (Unsplash) stay as the designed fallback; editors can upload a replacement.
    s.texts.filter((t) => t.kind === "image" && t.value.startsWith("/")).forEach((t) => set.add(t.value));
    walk(s.data);
  }
  POSTS.forEach((p) => set.add(p.image));
  return [...set].sort();
}

function humanAlt(p: string): string {
  return path.basename(p).replace(/\.[a-z]+$/i, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Payload sends WebP through sharp (it treats WebP as a possibly animated type), which re-encodes it at
 * lower quality. Put the original bytes back so CMS images are pixel-identical to /public/images.
 */
async function restoreOriginal(doc: { filename?: string | null; url?: string | null }, filePath: string) {
  if (!doc.filename) return false;
  const original = fs.readFileSync(filePath);
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token && doc.url && /^https:\/\//.test(doc.url)) {
    const current = Buffer.from(await (await fetch(doc.url, { cache: "no-store" })).arrayBuffer());
    if (current.equals(original)) return false;
    const { put } = await import("@vercel/blob");
    await put(doc.filename, original, { access: "public", token, addRandomSuffix: false, allowOverwrite: true, contentType: "image/webp" });
    return true;
  }
  const local = path.resolve("media", doc.filename);
  if (fs.existsSync(local) && !fs.readFileSync(local).equals(original)) {
    fs.writeFileSync(local, original);
    return true;
  }
  return false;
}

async function ensureMedia(payload: Payload, src: string): Promise<number | string> {
  const found = await payload.find({ collection: "media", where: { sourcePath: { equals: src } }, limit: 1, depth: 0, overrideAccess: true });
  if (found.docs[0]) {
    const doc = found.docs[0] as { id: number | string; filename?: string | null; url?: string | null; mimeType?: string | null };
    if (doc.mimeType === "image/webp" && (await restoreOriginal(doc, path.resolve("public" + src)))) {
      await payload.update({ collection: "media", id: doc.id, data: { filesize: fs.statSync(path.resolve("public" + src)).size } as never, overrideAccess: true });
      console.log("restored original bytes: " + src);
    }
    return doc.id;
  }
  const filePath = path.resolve("public" + src);
  if (!fs.existsSync(filePath)) throw new Error("missing image file " + filePath);
  const doc = await payload.create({
    collection: "media",
    data: { alt: altBySrc.get(src) || humanAlt(src), sourcePath: src },
    filePath,
    overrideAccess: true,
  });
  if ((doc as { mimeType?: string }).mimeType === "image/webp") await restoreOriginal(doc as never, filePath);
  return doc.id;
}

// ---------- defaults -> Payload data ----------
function toPayload(def: unknown, media: Map<string, number | string>): unknown {
  if (typeof def === "string") return IMAGE_PATH.test(def) ? media.get(def) ?? null : def;
  if (typeof def === "number" || typeof def === "boolean") return def;
  if (Array.isArray(def)) {
    const items = def.filter((i) => i !== null && i !== undefined);
    return items.map((i) => (typeof i === "string" || typeof i === "number" ? { value: toPayload(i, media) } : toPayload(i, media)));
  }
  if (def && typeof def === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(def as Record<string, unknown>)) {
      if (v === null) continue;
      out[k] = toPayload(v, media);
    }
    return out;
  }
  return null;
}

function scopeData(name: string, media: Map<string, number | string>) {
  const scope = contentSchema.scopes[name];
  const tab: Record<string, unknown> = {};
  for (const t of scope.texts) tab[t.key] = t.kind === "image" ? media.get(t.value) ?? null : t.value;
  for (const [n, def] of Object.entries(scope.data)) tab[camel(n)] = toPayload(def, media);
  return tab;
}

function pageMeta(dir: string): { metaTitle: string; metaDescription: string } {
  if (dir === "") {
    return { metaTitle: SEO.SITE_NAME + " | Dental sleep medicine implementation support", metaDescription: SEO.SITE_DESCRIPTION };
  }
  const src = fs.readFileSync(path.resolve("app/(site)" + dir + "/page.tsx"), "utf8");
  const grab = (k: string) => {
    const m = src.match(new RegExp("const " + k + " =\\s*\\n?\\s*\"((?:[^\"\\\\]|\\\\.)*)\""));
    if (!m) throw new Error("no " + k + " in " + dir);
    return JSON.parse('"' + m[1] + '"') as string;
  };
  return { metaTitle: grab("TITLE"), metaDescription: grab("DESCRIPTION") };
}

function postData(p: (typeof POSTS)[number], media: Map<string, number | string>) {
  return {
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    read: p.read,
    featured: Boolean(p.featured),
    image: media.get(p.image),
    imageAlt: p.imageAlt,
    author: { name: p.author.name, role: p.author.role, initials: p.author.initials, pending: p.author.pending },
    tags: p.tags.map((value) => ({ value })),
    body: p.body.map((b) => {
      switch (b.type) {
        case "p": return { blockType: "p", text: b.text };
        case "h2": case "h3": return { blockType: b.type, text: b.text, anchor: b.id ?? null };
        case "ul": case "ol": return { blockType: b.type, items: b.items.map((value) => ({ value })) };
        case "callout": return { blockType: "callout", title: b.title, text: b.text };
        case "quote": return { blockType: "quote", text: b.text, cite: b.cite ?? null };
      }
    }),
    _status: (PUBLISH ? "published" : "draft") as "published" | "draft",
  };
}

// ---------- verify ----------
function stripImages(v: unknown): unknown {
  if (typeof v === "string") return IMAGE_PATH.test(v) || /^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\//.test(v) ? "<image>" : v;
  if (Array.isArray(v)) return v.map(stripImages);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, stripImages(x)]));
  return v;
}

async function verify(payload: Payload) {
  let ok = 0, bad = 0;
  const check = (label: string, a: unknown, b: unknown) => {
    const same = JSON.stringify(stripImages(a)) === JSON.stringify(stripImages(b));
    if (same) ok++; else { bad++; console.log("MISMATCH", label); }
  };
  const mediaUrl = /^https:\/\/.+\.public\.blob\.vercel-storage\.com\//;
  for (const g of [...PAGE_GLOBALS, ...LAYOUT_GLOBALS]) {
    const doc = (await payload.findGlobal({ slug: g.slug as never, draft: true, depth: 1, overrideAccess: true })) as unknown as Record<string, unknown>;
    const scopes = globalScopes(g.key, doc);
    for (const [name, scope] of scopesFor(g.key)) {
      const sc = scopes[name];
      for (const t of scope.texts) {
        const got = sc.text?.[t.key];
        if (t.kind === "image") { if (!t.value.startsWith("/") ? !got : got && mediaUrl.test(got)) ok++; else { bad++; console.log("IMAGE NOT IN BLOB", g.slug, name, t.key); } }
        else check(g.slug + "." + name + "." + t.key, got, t.value);
      }
      for (const [n, def] of Object.entries(scope.data)) check(g.slug + "." + name + ".data." + n, mergeContent(def, sc.data?.[n]), def);
    }
  }
  const site = (await payload.findGlobal({ slug: "site-settings" as never, draft: true, depth: 1, overrideAccess: true })) as unknown as Record<string, unknown>;
  for (const k of SITE_KEYS) {
    const def = (SEO as Record<string, unknown>)[k];
    check("site." + k, mergeContent(def, toOverride(def, site[camel(k)])), def);
  }
  for (const p of POSTS) {
    const r = await payload.find({ collection: "posts", where: { slug: { equals: p.slug } }, draft: true, depth: 1, limit: 1, overrideAccess: true });
    const d = r.docs[0] as unknown as Record<string, unknown> | undefined;
    if (!d) { bad++; console.log("MISSING POST", p.slug); continue; }
    check("post." + p.slug + ".body", (d.body as Record<string, unknown>[]).length, p.body.length);
    check("post." + p.slug + ".title", d.title, p.title);
  }
  console.log("verify: " + ok + " matched, " + bad + " mismatched");
  if (bad) process.exitCode = 1;
}

async function main() {
  const { getPayload } = await import("payload");
  const { default: config } = await import("../payload.config");
  const payload = await getPayload({ config });
  if (VERIFY) { await verify(payload); process.exit(process.exitCode ?? 0); }
  collectAlts();
  const images = allImagePaths();
  const slots = Object.values(contentSchema.scopes).reduce((n, s) => n + s.texts.length + Object.keys(s.data).length, 0);
  console.log("images " + images.length + ", content slots " + slots + ", posts " + POSTS.length);
  if (!APPLY) { console.log("dry run; pass --apply to write drafts"); process.exit(0); }

  const media = new Map<string, number | string>();
  for (const src of images) media.set(src, await ensureMedia(payload, src));
  console.log("media ready: " + media.size);

  for (const g of PAGE_GLOBALS) {
    const data: Record<string, unknown> = {};
    for (const [name] of scopesFor(g.key)) data[name] = scopeData(name, media);
    data.seo = { ...pageMeta(g.path === "/" ? "" : g.path), noindex: false, excludeFromSitemap: false };
    if (PUBLISH) data._status = "published";
    await payload.updateGlobal({ slug: g.slug as never, data: data as never, draft: !PUBLISH, overrideAccess: true });
    console.log((PUBLISH ? "published: " : "draft saved: ") + g.slug);
  }
  for (const g of LAYOUT_GLOBALS) {
    await payload.updateGlobal({ slug: g.slug as never, data: { [g.key]: scopeData(g.key, media), ...(PUBLISH ? { _status: "published" } : {}) } as never, draft: !PUBLISH, overrideAccess: true });
    console.log((PUBLISH ? "published: " : "draft saved: ") + g.slug);
  }
  const site: Record<string, unknown> = {};
  for (const k of SITE_KEYS) site[camel(k)] = toPayload((SEO as Record<string, unknown>)[k], media);
  await payload.updateGlobal({ slug: "site-settings" as never, data: (PUBLISH ? { ...site, _status: "published" } : site) as never, draft: !PUBLISH, overrideAccess: true });
  console.log("draft saved: site-settings");

  for (const p of POSTS) {
    const existing = await payload.find({ collection: "posts", where: { slug: { equals: p.slug } }, draft: true, limit: 1, depth: 0, overrideAccess: true });
    const data = postData(p, media);
    if (existing.docs[0]) await payload.update({ collection: "posts", id: existing.docs[0].id, data: data as never, draft: !PUBLISH, overrideAccess: true });
    else await payload.create({ collection: "posts", data: data as never, draft: !PUBLISH, overrideAccess: true });
    console.log("post draft: " + p.slug);
  }
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });
