import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import HowToJoin from "./HowToJoin";

const TITLE = "How to Join: Six Stages to Launch";
const DESCRIPTION =
  "Practice-fit conversation, scope and fee review, agreement and payer requirements, then credentialing, setup, and team training in parallel, followed by launch and ongoing support.";
const PATH = "/how-to-join";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("howToJoin", "how-to-join");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("howToJoin", "how-to-join");
  return <CMSContentProvider value={content}>
        <HowToJoin />
      </CMSContentProvider>;
}
