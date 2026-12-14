import type { Field } from "payload";
import { IMAGE_PATH, camel, type ScopeSchema } from "./schema";

const LONG = 90;

/** Friendly admin labels for known content keys (labels only; field names are unchanged). */
const LABELS: Record<string, string> = {
  SITE_NAME: "Site name", SITE_DESCRIPTION: "Site description", CONTACT: "Contact details", BOOKING_URL: "Booking link",
  CTA: "Call-to-action text", SPENCER_STUDY_CLUB: "Spencer Study Club", TIMELINE: "Implementation timeline",
  SUPPORT: "Support wording", OWNERSHIP: "Ownership statement", LINKEDIN_COMPANY_URL: "LinkedIn company URL", FOUNDER: "Founder",
  phone: "Phone (dialing format, e.g. +17575550100)", phoneDisplay: "Phone (as shown on the site)", email: "Email",
  alternateEmail: "Alternate email", headline: "Headline", action: "Call-to-action sentence", button: "Button text",
  linkedin: "LinkedIn profile URL", displayName: "Display name", role: "Role", href: "Link URL", url: "Link URL",
  link: "Link URL", image: "Image", imageAlt: "Image description (alt text)", alt: "Image description (alt text)",
  q: "Question", a: "Answer", question: "Question", answer: "Answer", sub: "Subtitle", desc: "Description",
  body: "Body text", title: "Title", label: "Label", value: "Value", tag: "Tag", eyebrow: "Small heading above title",
  number: "Number", bullets: "Bullet points", items: "Items", metric: "Highlighted figure", stats: "Figures",
  summary: "Summary", training: "Hands-on training", credentialing: "Credentialing", implementation: "Implementation",
  ongoing: "Ongoing support", onsite: "On-site support", line: "One-line summary", term: "Term and renewal note",
  name: "Name",
};
const DESCRIPTIONS: Record<string, string> = {
  BOOKING_URL: "Where every \"Book a call\" button goes (Calendly link).",
  CTA: "Wording of the call-to-action band and buttons used across the site.",
  CONTACT: "Phone and email shown in the header, footer and Contact page.",
  LINKEDIN_COMPANY_URL: "Company LinkedIn page linked from the header and footer.",
  href: "Page path like /about-us, or a full https:// address.",
};
const TAGS: Record<string, string> = {
  h1: "Main heading", h2: "Heading", h3: "Subheading", h4: "Subheading", p: "Paragraph", span: "Text", li: "List item",
  a: "Link text", Link: "Link text", button: "Button text", strong: "Bold text", em: "Emphasis", div: "Text",
  label: "Form label", dt: "Term", dd: "Description", figcaption: "Caption", blockquote: "Quote",
  alt: "Image description (alt text)", "aria-label": "Accessible label", title: "Tooltip", placeholder: "Placeholder",
};

export function fieldDescription(name: string): string | undefined {
  return DESCRIPTIONS[name];
}

function humanize(name: string): string {
  if (LABELS[name]) return LABELS[name];
  const spaced = name.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function snippet(value: string): string {
  const v = value.replace(/\s+/g, " ").trim();
  return v.length > 60 ? v.slice(0, 57) + "..." : v;
}

/** Union of keys across array items so every item's fields exist. */
function unionShape(items: unknown[]): unknown {
  const objects = items.filter((i) => i && typeof i === "object" && !Array.isArray(i)) as Record<string, unknown>[];
  if (objects.length === 0) return items.find((i) => i !== null && i !== undefined);
  const out: Record<string, unknown> = {};
  for (const o of objects) for (const [k, v] of Object.entries(o)) if (!(k in out) && v !== null) out[k] = v;
  return out;
}

function isLong(def: unknown, items?: unknown[]): boolean {
  if (items) return items.some((i) => typeof i === "string" && (i.length > LONG || i.includes("\n")));
  return typeof def === "string" && (def.length > LONG || def.includes("\n"));
}

export class FieldBuilder {
  private n = 0;
  constructor(private prefix: string) {}
  private dbName() {
    this.n += 1;
    return this.prefix + "_" + this.n;
  }

  field(name: string, def: unknown, label?: string, siblings?: unknown[]): Field | null {
    const fieldLabel = label ?? humanize(name);
    const description = fieldDescription(name);
    if (typeof def === "string") {
      if (IMAGE_PATH.test(def)) return { name, label: fieldLabel, type: "upload", relationTo: "media" };
      const long = siblings ? isLong(def, siblings) : isLong(def);
      return { name, label: fieldLabel, type: long ? "textarea" : "text", ...(description ? { admin: { description } } : {}) } as Field;
    }
    if (typeof def === "number") return { name, label: fieldLabel, type: "number" };
    if (typeof def === "boolean") return { name, label: fieldLabel, type: "checkbox" };
    if (Array.isArray(def)) {
      const items = def.filter((i) => i !== null && i !== undefined);
      if (items.length === 0) return null;
      const shape = unionShape(items);
      let fields: Field[];
      if (typeof shape === "string" || typeof shape === "number") {
        const strings = items.filter((i) => typeof i === "string") as string[];
        const inner = typeof shape === "string" && IMAGE_PATH.test(shape)
          ? ({ name: "value", label: "Image", type: "upload", relationTo: "media" } as Field)
          : ({ name: "value", label: "Text", type: typeof shape === "number" ? "number" : isLong(null, strings) ? "textarea" : "text" } as Field);
        fields = [inner];
      } else {
        fields = this.objectFields(shape as Record<string, unknown>, items as Record<string, unknown>[]);
      }
      if (fields.length === 0) return null;
      return {
        name,
        label: fieldLabel,
        type: "array",
        dbName: this.dbName(),
        admin: { initCollapsed: true },
        fields,
      };
    }
    if (def && typeof def === "object") {
      const fields = this.objectFields(def as Record<string, unknown>);
      if (fields.length === 0) return null;
      return { name, label: fieldLabel, type: "group", fields };
    }
    return null;
  }

  objectFields(shape: Record<string, unknown>, items?: Record<string, unknown>[]): Field[] {
    const out: Field[] = [];
    for (const [key, value] of Object.entries(shape)) {
      const siblings = items?.map((i) => i?.[key]);
      const fld = this.field(key, value, undefined, siblings?.every((s) => typeof s === "string" || s == null) ? siblings : undefined);
      if (fld) out.push(fld);
    }
    return out;
  }

  /** Fields for one designed section: each text slot plus each list/object of content. */
  scopeFields(scope: ScopeSchema): Field[] {
    const out: Field[] = [];
    for (const slot of scope.texts) {
      const tag = slot.tag.replace(/^motion\./, "");
      const kindLabel = slot.kind === "image" ? "Image" : slot.kind === "link" ? "Link URL" : TAGS[tag] ?? "Text";
      const label = kindLabel + ": " + snippet(slot.value);
      if (slot.kind === "image") {
        out.push({ name: slot.key, label, type: "upload", relationTo: "media" });
      } else {
        out.push({
          name: slot.key,
          label,
          type: slot.value.length > LONG ? "textarea" : "text",
          admin: { placeholder: slot.value.length > 200 ? undefined : slot.value },
        } as Field);
      }
    }
    for (const [name, def] of Object.entries(scope.data)) {
      const fld = this.field(camel(name), def, LABELS[name] ?? humanize(name));
      if (fld) out.push(fld);
    }
    return out;
  }
}
