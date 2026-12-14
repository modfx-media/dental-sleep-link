import config from "@payload-config";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import { cmsPath } from "@/lib/cms/path";

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const previewSecret = searchParams.get("previewSecret");
  if (!process.env.PREVIEW_SECRET || previewSecret !== process.env.PREVIEW_SECRET) {
    return new Response("You are not allowed to preview this page", { status: 403 });
  }
  const dest = cmsPath(searchParams.get("path"));
  if (!dest) return new Response("Invalid path", { status: 400 });

  const payload = await getPayload({ config });
  let user = null;
  try {
    user = (await payload.auth({ headers: request.headers })).user;
  } catch (error) {
    payload.logger.error({ err: error }, "Error verifying token for preview");
  }
  const draft = await draftMode();
  if (!user) {
    draft.disable();
    return new Response("You are not allowed to preview this page", { status: 403 });
  }
  draft.enable();
  redirect(dest);
}
