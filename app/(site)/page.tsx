import type { Metadata } from "next";
import About from "@/components/sections/About";
import CTABand from "@/components/sections/CTABand";
import FAQSection from "@/components/sections/FAQSection";
import Hero from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyPartner from "@/components/sections/WhyPartner";
import { getPageContent } from "@/lib/cms/content";
import { homeMetadata } from "@/lib/cms/metadata";
import { CMSContentProvider } from "@/lib/cms/content-client";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("home", "home");
  return homeMetadata(seo);
}

export default async function Home() {
  const { content } = await getPageContent("home", "home");
  return (
    <CMSContentProvider value={content}>
      <Hero />
      <ServicesGrid />
      <WhyPartner />
      <Pricing />
      <FAQSection />
      <About />
      <CTABand />
    </CMSContentProvider>
  );
}
