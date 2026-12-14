import path from "path";
import { fileURLToPath } from "url";
import { vercelPostgresAdapter } from "@payloadcms/db-vercel-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Posts } from "./collections/Posts";
import { layoutGlobals, pageGlobals, SiteSettings } from "./globals/Pages";
import { getCorsOrigins, getServerURL } from "./lib/cms/url";
import { blobUniqueClientUploads } from "./lib/cms/blob-unique-upload";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Schema is pushed from the import script (CMS_IMPORT_APPLY=1 is off there), never during Vercel builds.
const disablePush =
  Boolean(process.env.VERCEL) || process.env.PAYLOAD_PUSH === "false";

const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " | Dental Sleep Link CMS" },
    importMap: {
      baseDir: path.resolve(dirname),
      importMapFile: path.resolve(dirname, "app/(payload)/admin/importMap.js"),
    },
  },
  collections: [Users, Media, Posts],
  globals: [...pageGlobals, ...layoutGlobals, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  serverURL: getServerURL(),
  cors: getCorsOrigins(),
  csrf: getCorsOrigins(),
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: vercelPostgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || "" },
    // Neon needs the Vercel Postgres (WebSocket) driver; a plain local Postgres uses pg.
    forceUseVercelPostgres: /neon\.tech|vercel-storage|neon\.build/.test(process.env.DATABASE_URL || ""),
    push: !disablePush,
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      collections: {
        // Public Blob URLs; the /api/media/file proxy 404s on Vercel for Blob files.
        media: { disablePayloadAccessControl: true },
      },
      token: blobToken,
      // Browser uploads straight to Blob, so files over Vercel's 4.5 MB body limit work.
      clientUploads: true,
    }),
    blobUniqueClientUploads(),
  ],
});
