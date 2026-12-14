import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import AboutUs from "./AboutUs";

const TITLE = "About Us: Dental Sleep Medicine Implementation Support";
const DESCRIPTION =
  "Dental Sleep Link supports credentialing, medical billing, team training, and workflow implementation around dentist-led care. Practices keep their own brand, ownership, and clinical care. Meet founder Brian Briesemeister.";
const PATH = "/about-us";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("aboutUs", "about-us");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("aboutUs", "about-us");
  return <CMSContentProvider value={content}>
        <AboutUs />
      </CMSContentProvider>;
}
