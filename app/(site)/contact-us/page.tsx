import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import ContactUs from "./ContactUs";

const TITLE = "Contact Us: Discuss Practice Fit";
const DESCRIPTION =
  "Book a practice-fit call with Dental Sleep Link, or send us an inquiry. Please do not include patient or medical information.";
const PATH = "/contact-us";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("contactUs", "contact-us");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("contactUs", "contact-us");
  return <CMSContentProvider value={content}>
        <ContactUs />
      </CMSContentProvider>;
}
