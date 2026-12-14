import type { Metadata } from "next";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";
import PartnerCriteria from "./PartnerCriteria";

const TITLE = "Partner Criteria: Practice Fit";
const DESCRIPTION =
  "Practice fit looks for a responsible dentist, an internal team champion, protected capacity, and payer readiness. New and experienced sleep programs are both welcome.";
const PATH = "/partner-criteria";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("partnerCriteria", "partner-criteria");
  return pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }, seo);
}

export default async function Page() {
  const { content } = await getPageContent("partnerCriteria", "partner-criteria");
  return <CMSContentProvider value={content}>
        <PartnerCriteria />
      </CMSContentProvider>;
}
