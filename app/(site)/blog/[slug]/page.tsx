import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPosts, absoluteImage } from "@/lib/cms/posts";
import { getPageContent } from "@/lib/cms/content";
import { CMSContentProvider } from "@/lib/cms/content-client";
import PostView from "./PostView";
import ArticleJsonLd from "@/components/seo/ArticleJsonLd";
import { SITE_URL } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

async function findPost(slug: string) {
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  return { post, related: posts.filter((p) => p.slug !== slug).slice(0, 2) };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await findPost(slug);
  if (!post) return { title: "Post not found" };
  const path = `/blog/${slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: path },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: path,
      images: [{ url: absoluteImage(post.image, SITE_URL), width: 1200, height: 630, alt: post.imageAlt }],
      type: "article",
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [absoluteImage(post.image, SITE_URL)],
    },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const { post, related } = await findPost(slug);
  if (!post) notFound();
  const { content } = await getPageContent("blogPage", "blog-page");
  return (
    <>
      <ArticleJsonLd post={post} />
      <CMSContentProvider value={content}>
        <PostView post={post} related={related} />
      </CMSContentProvider>
    </>
  );
}
