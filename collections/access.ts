import type { Access, FieldAccess } from "payload";

type RoleUser = { id?: string | number; role?: string | null } | null | undefined;

export const isAdminUser = (user: unknown): boolean => (user as RoleUser)?.role === "admin";
export const isLoggedIn: Access = ({ req }) => Boolean(req.user);
export const isAdmin: Access = ({ req }) => isAdminUser(req.user);
export const adminField: FieldAccess = ({ req }) => isAdminUser(req.user);

/** Admins see everyone; editors only see their own account (never admin users). */
export const adminOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  if (isAdminUser(req.user)) return true;
  return { id: { equals: req.user.id } };
};

/** Public reads only see published docs; logged-in users can read drafts. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true;
  return { _status: { equals: "published" } };
};
