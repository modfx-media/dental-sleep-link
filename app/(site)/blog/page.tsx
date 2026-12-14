import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Blog from "./Blog";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { getPosts } from "@/lib/cms/posts";
import { CMSContentProvider } from "@/lib/cms/content-client";

const TITLE = "Resources for Building a Dental Sleep Program";
const DESCRIPTION =
  "Resources on evaluation, workflow, and adding dental sleep medicine to a general practice.";
const PATH = "/blog";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("blogPage", "blog-page");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const posts = await getPosts();
  if (posts.length === 0) notFound();
  const { content } = await getPageContent("blogPage", "blog-page");
  return (
    <CMSContentProvider value={content}>
      <Blog posts={posts} />
    </CMSContentProvider>
  );
}
