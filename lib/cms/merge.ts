/**
 * Deep-merge CMS overrides onto the designed (hardcoded) defaults.
 * Only keys that exist in the default are taken, empty strings fall back to the default,
 * and non-literal values (icons, components) always come from the code.
 */
export function mergeContent<T>(def: T, over: unknown): T {
  if (over === undefined || over === null) return def;
  if (typeof def === "string") return (typeof over === "string" && over.trim() !== "" ? over : def) as T;
  if (typeof def === "number") return (typeof over === "number" && Number.isFinite(over) ? over : def) as T;
  if (typeof def === "boolean") return (typeof over === "boolean" ? over : def) as T;
  if (Array.isArray(def)) {
    if (!Array.isArray(over) || over.length === 0 || def.length === 0) return def;
    return over.map((item, i) => mergeContent(def[i] ?? def[def.length - 1], item)) as T;
  }
  if (def && typeof def === "object") {
    if (typeof over !== "object" || Array.isArray(over)) return def;
    const out: Record<string, unknown> = { ...(def as Record<string, unknown>) };
    for (const key of Object.keys(over as Record<string, unknown>)) {
      if (key in (def as Record<string, unknown>)) {
        out[key] = mergeContent((def as Record<string, unknown>)[key], (over as Record<string, unknown>)[key]);
      }
    }
    return out as T;
  }
  return def;
}
