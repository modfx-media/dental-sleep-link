import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import SuccessStories from "./SuccessStories";

const TITLE = "Success Stories";
const DESCRIPTION =
  "Case studies from Dental Sleep Link partner practices.";
const PATH = "/success-stories";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("successStories", "success-stories");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

/** Stays 404 (as on the live site) until an admin ticks "Show this page publicly" and publishes. */
export default async function Page() {
  const { content, seo } = await getPageContent("successStories", "success-stories");
  if (!seo?.showPage) notFound();
  return (
    <CMSContentProvider value={content}>
      <SuccessStories />
    </CMSContentProvider>
  );
}
