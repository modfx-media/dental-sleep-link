import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import SitemapPage from "./SitemapPage";

const TITLE = "Sitemap";
const DESCRIPTION =
  "Every page on the Dental Sleep Link site, from what you get and how the model works to partner criteria and how to join.";
const PATH = "/sitemap";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("sitemapPage", "sitemap-page");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("sitemapPage", "sitemap-page");
  return <CMSContentProvider value={content}>
        <SitemapPage />
      </CMSContentProvider>;
}
