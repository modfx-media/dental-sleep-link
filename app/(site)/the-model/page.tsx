import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import TheModel from "./TheModel";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

const TITLE = "The Model: A Structured Implementation Plan";
const DESCRIPTION =
  "Credentialing, setup, and remote training run in parallel, with hands-on training typically around months three or four. After launch, ongoing remote support, medical billing, and credentialing coordination continue.";
const PATH = "/the-model";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("theModel", "the-model");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("theModel", "the-model");
  return (
    <>
      <ServiceJsonLd
        name="The Dental Sleep Link Partnership Model"
        description={DESCRIPTION}
        url={PATH}
        serviceType="Implementation and billing support"
      />
      <CMSContentProvider value={content}>
        <TheModel />
      </CMSContentProvider>
    </>
  );
}
