import { cmsPath } from "./path";
import { getServerURL } from "./url";

/** Preview URL for a public path; null (no preview button) when the path is missing or invalid. */
export function previewFromPath(path?: unknown): string | null {
  const secret = process.env.PREVIEW_SECRET;
  if (!secret) return null;
  const resolved = typeof path === "string" ? cmsPath(path) : null;
  if (!resolved) return null;
  return `${getServerURL()}/next/preview?path=${encodeURIComponent(resolved)}&previewSecret=${encodeURIComponent(secret)}`;
}
