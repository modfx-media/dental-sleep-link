const LOCALHOST = /localhost|127\.0\.0\.1/i;
const APEX = "dentalsleeplink.com";

function stripSlash(value: string): string {
  return value.replace(/\/$/, "");
}

/** Public https origin; localhost is never used on Vercel. */
export function getServerURL(): string {
  const explicit = process.env.NEXT_PUBLIC_SERVER_URL;
  if (explicit && !LOCALHOST.test(explicit)) return stripSlash(explicit);
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL) {
    return `https://${process.env.VERCEL_BRANCH_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return stripSlash(explicit || "http://localhost:3000");
}

export function getCorsOrigins(): string[] {
  const origins = new Set<string>();
  const add = (value?: string | null) => {
    if (!value) return;
    origins.add(stripSlash(value.startsWith("http") ? value : `https://${value}`));
  };
  add(`https://${APEX}`);
  add(`https://www.${APEX}`);
  add("https://dental-sleep-link.vercel.app");
  add(process.env.NEXT_PUBLIC_SERVER_URL);
  add(process.env.VERCEL_URL);
  add(process.env.VERCEL_BRANCH_URL);
  add(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  add("http://localhost:3000");
  return [...origins];
}
