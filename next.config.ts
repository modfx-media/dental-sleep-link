import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg", "@payloadcms/db-vercel-postgres", "@neondatabase/serverless", "@vercel/postgres"],
  async redirects() {
    return [
      {
        source: "/blog/from-3-to-20-appliances-a-month",
        destination: "/blog/building-a-repeatable-dental-sleep-workflow",
        permanent: false,
      },
      {
        source: "/blog/why-every-dental-practice-should-offer-sleep-apnea-treatment",
        destination: "/blog/adding-dental-sleep-medicine-to-a-general-practice",
        permanent: false,
      },
    ];
  },
  images: {
    // Only for local visual QA on the sandbox box, whose DNS resolves public hosts to private IPs. Never set on Vercel.
    ...(process.env.NEXT_IMAGE_ALLOW_LOCAL_IP === "1" ? { dangerouslyAllowLocalIP: true } : {}),
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/**" },
    ],
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
