import type { Block, CollectionConfig, Field } from "payload";
import { publishedOrLoggedIn, isLoggedIn, isAdmin } from "./access";
import { emptyToNull } from "../lib/cms/path";
import { previewFromPath } from "../lib/cms/preview";
import { revalidateAll } from "../lib/cms/revalidate";

const textBlock = (slug: string, label: string, withAnchor = false): Block => ({
  slug,
  labels: { singular: label, plural: label + "s" },
  fields: [
    (slug === "p" ? { name: "text", type: "textarea", required: true } : { name: "text", type: "text", required: true }) as Field,
    ...(withAnchor ? [{ name: "anchor", type: "text" as const, admin: { description: "Optional in-page anchor id" } }] : []),
  ],
});

const listBlock = (slug: string, label: string): Block => ({
  slug,
  labels: { singular: label, plural: label + "s" },
  fields: [{ name: "items", type: "array", required: true, minRows: 1, fields: [{ name: "value", type: "textarea", required: true }] }],
});

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "category", "_status", "updatedAt"],
    preview: (doc) => previewFromPath(typeof doc?.slug === "string" && doc.slug ? "/blog/" + doc.slug : null),
  },
  versions: { drafts: true, maxPerDoc: 25 },
  access: {
    read: publishedOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    // Editors can unpublish a post but only admins can delete one.
    delete: isAdmin,
  },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "URL: /blog/<slug>. Lowercase words separated by hyphens." },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            const raw = typeof value === "string" && value.trim() ? value : typeof data?.title === "string" ? data.title : "";
            const slug = raw.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
            return emptyToNull(slug);
          },
        ],
      },
    },
    { name: "excerpt", type: "textarea", required: true },
    {
      name: "category",
      type: "select",
      required: true,
      defaultValue: "Clinical",
      options: ["Clinical", "Billing", "Growth", "Industry"],
      admin: { position: "sidebar" },
    },
    { name: "date", type: "text", admin: { position: "sidebar", description: "Date shown on the post, e.g. March 3, 2027" } },
    { name: "read", label: "Read time", type: "text", defaultValue: "5 min", admin: { position: "sidebar" } },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "imageAlt", type: "text", admin: { description: "Leave empty to use the image's own description." } },
    {
      name: "author",
      type: "group",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text" },
        { name: "initials", type: "text" },
        { name: "pending", label: "Authorship pending review", type: "checkbox", defaultValue: false },
      ],
    },
    { name: "tags", type: "array", fields: [{ name: "value", label: "Tag", type: "text", required: true }] },
    {
      name: "body",
      type: "blocks",
      required: true,
      blocks: [
        textBlock("p", "Paragraph"),
        textBlock("h2", "Heading", true),
        textBlock("h3", "Subheading", true),
        listBlock("ul", "Bullet list"),
        listBlock("ol", "Numbered list"),
        { slug: "callout", labels: { singular: "Callout", plural: "Callouts" }, fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea", required: true }] },
        { slug: "quote", labels: { singular: "Quote", plural: "Quotes" }, fields: [{ name: "text", type: "textarea", required: true }, { name: "cite", type: "text" }] },
      ],
    },
  ],
};
