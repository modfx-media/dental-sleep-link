import type { CollectionConfig } from "payload";
import { adminField, adminOrSelf, isAdmin, isAdminUser } from "./access";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "name", "role"],
    hidden: ({ user }) => !isAdminUser(user),
  },
  auth: {
    maxLoginAttempts: 10,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    read: adminOrSelf,
    create: isAdmin,
    update: adminOrSelf,
    delete: isAdmin,
    unlock: isAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // The very first account is always an admin so the site can never be left without one.
        if (operation === "create") {
          const existing = await req.payload.count({ collection: "users", overrideAccess: true });
          if (existing.totalDocs === 0) return { ...data, role: "admin" };
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "name", type: "text" },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      options: [
        { label: "Admin (full access)", value: "admin" },
        { label: "Editor (content and media only)", value: "editor" },
      ],
      access: {
        create: adminField,
        update: adminField,
      },
      admin: {
        description: "Editors can edit pages, posts, header, footer, site details and media. Only admins manage users.",
      },
    },
  ],
};
