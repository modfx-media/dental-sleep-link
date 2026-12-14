import { revalidatePath } from "next/cache";

/** After any content change, refresh every statically rendered page. Safe outside Next (import scripts). */
export const revalidateAll = ({ doc }: { doc: unknown }) => {
  try {
    revalidatePath("/", "layout");
  } catch {
    // Not running inside Next (CLI scripts): nothing to revalidate.
  }
  return doc;
};
