/** CMS paths start with "/", have no trailing slash and never contain null/undefined segments. */
export function cmsPath(input: string | null | undefined): string | null {
  if (input == null) return null;
  const trimmed = String(input).trim();
  if (!trimmed || /(^|\/)(null|undefined)(\/|$)/.test(trimmed)) return null;
  let value = trimmed.split("?")[0]?.split("#")[0] ?? "";
  if (!value) return null;
  if (!value.startsWith("/")) value = "/" + value;
  if (value.length > 1 && value.endsWith("/")) value = value.slice(0, -1);
  return value;
}

export function emptyToNull<T>(value: T): T | null {
  if (value === "" || value === undefined) return null;
  return value as T | null;
}
