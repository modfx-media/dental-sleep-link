/** Run a CMS read; any failure (or a missing DATABASE_URL) returns the designed fallback instead of a 500. */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T, timeoutMs = 10000): Promise<T> {
  if (!process.env.DATABASE_URL) return fallback;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      fn(),
      new Promise<T>((resolve) => {
        timer = setTimeout(() => {
          console.error("[cms] timed out, using fallback");
          resolve(fallback);
        }, timeoutMs);
      }),
    ]);
  } catch (error) {
    console.error("[cms]", error);
    return fallback;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
