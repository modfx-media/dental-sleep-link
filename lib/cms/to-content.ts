import { IMAGE_PATH, camel, contentSchema, scopesFor, type ScopeSchema } from "./schema";
import type { ScopeContent } from "./content-client";

function mediaUrl(value: unknown): string | undefined {
  if (value && typeof value === "object" && typeof (value as { url?: unknown }).url === "string") {
    return (value as { url: string }).url;
  }
  return undefined;
}

/** Convert a Payload value (array rows, upload docs) back into the shape of the designed default. */
export function toOverride(def: unknown, cms: unknown): unknown {
  if (cms === undefined || cms === null) return undefined;
  if (typeof def === "string") {
    if (IMAGE_PATH.test(def)) return mediaUrl(cms);
    return typeof cms === "string" ? cms : undefined;
  }
  if (typeof def === "number" || typeof def === "boolean") return cms;
  if (Array.isArray(def)) {
    if (!Array.isArray(cms)) return undefined;
    const items = def.filter((i) => i !== null && i !== undefined);
    return cms.map((row, i) => {
      const el = def[i] ?? items[items.length - 1];
      if (typeof el === "string" || typeof el === "number") return toOverride(el, (row as { value?: unknown })?.value);
      return toOverride(el, row);
    });
  }
  if (def && typeof def === "object") {
    if (typeof cms !== "object") return undefined;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(def as Record<string, unknown>)) {
      const o = toOverride(v, (cms as Record<string, unknown>)[k]);
      if (o !== undefined) out[k] = o;
    }
    return out;
  }
  return undefined;
}

export function scopeContent(scope: ScopeSchema, tab: Record<string, unknown> | undefined): ScopeContent {
  const text: Record<string, string> = {};
  const data: Record<string, unknown> = {};
  if (!tab) return { text, data };
  for (const slot of scope.texts) {
    const raw = tab[slot.key];
    const value = slot.kind === "image" ? mediaUrl(raw) : typeof raw === "string" ? raw : undefined;
    if (value && value.trim() !== "") text[slot.key] = value;
  }
  for (const [name, def] of Object.entries(scope.data)) {
    const o = toOverride(def, tab[camel(name)]);
    if (o !== undefined) data[name] = o;
  }
  return { text, data };
}

export function globalScopes(globalKey: string, doc: Record<string, unknown> | null): Record<string, ScopeContent> {
  const out: Record<string, ScopeContent> = {};
  if (!doc) return out;
  for (const [name, scope] of scopesFor(globalKey)) {
    out[name] = scopeContent(scope, doc[name] as Record<string, unknown> | undefined);
  }
  return out;
}

export { contentSchema };
