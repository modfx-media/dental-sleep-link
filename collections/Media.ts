import type { CollectionConfig } from "payload";
import { isAdmin, isLoggedIn } from "./access";
import { revalidateAll } from "../lib/cms/revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    // Deleting an image can break pages that use it, so only admins can delete.
    delete: isAdmin,
  },
  admin: { useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"] },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: { description: "Short description of the image for screen readers and search engines." },
    },
    {
      name: "sourcePath",
      type: "text",
      index: true,
      admin: { readOnly: true, description: "Original path in the site code (set by the import)." },
    },
  ],
  upload: {
    // An explicit allow-list makes Payload read the whole uploaded file back after a client upload.
    // Without it, files over 1 MB hang while Payload probes the image header.
    mimeTypes: ["image/*", "application/pdf"],
  },
};
