import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { cmsPath } from "@/lib/cms/path";

export async function GET(request: Request): Promise<Response> {
  (await draftMode()).disable();
  const dest = cmsPath(new URL(request.url).searchParams.get("path")) ?? "/";
  redirect(dest);
}
