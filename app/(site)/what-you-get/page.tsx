import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import WhatYouGet from "./WhatYouGet";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

const TITLE = "What You Get: Implementation, Training, and Billing Support";
const DESCRIPTION =
  "Credentialing, setup, in-office team training, medical billing, and ongoing remote support. Clinical care, ownership, and your brand stay with your practice.";
const PATH = "/what-you-get";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("whatYouGet", "what-you-get");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("whatYouGet", "what-you-get");
  return (
    <>
      <ServiceJsonLd
        name="What You Get with Dental Sleep Link"
        description={DESCRIPTION}
        url={PATH}
        serviceType="Dental Sleep Medicine Partnership"
      />
      <CMSContentProvider value={content}>
        <WhatYouGet />
      </CMSContentProvider>
    </>
  );
}
