"use client";

import { createContext, use, type ReactNode } from "react";
import { mergeContent } from "./merge";

export type ScopeContent = { text?: Record<string, string>; data?: Record<string, unknown> };
export type CMSContent = { scopes?: Record<string, ScopeContent>; site?: Record<string, unknown> };

const CMSContext = createContext<CMSContent>({ scopes: {}, site: {} });

/** Provides published (or draft, in preview) CMS content to the designed components below it. */
export function CMSContentProvider({ value, children }: { value: CMSContent | null; children: ReactNode }) {
  const parent = use(CMSContext);
  if (!value) return <>{children}</>;
  const merged: CMSContent = {
    scopes: { ...(parent.scopes ?? {}), ...(value.scopes ?? {}) },
    site: { ...(parent.site ?? {}), ...(value.site ?? {}) },
  };
  return <CMSContext value={merged}>{children}</CMSContext>;
}

/** Text, link or image path for one editable slot; falls back to the designed copy. */
export function cmsT(scope: string, key: string, fallback: string): string {
  const value = use(CMSContext).scopes?.[scope]?.text?.[key];
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

/** List or object content (cards, steps, FAQs) merged over the designed defaults. */
export function cmsD<T>(scope: string, name: string, fallback: T): T {
  return mergeContent(fallback, use(CMSContext).scopes?.[scope]?.data?.[name]);
}

const SITE_ALIASES: Record<string, string> = { SITE_CONTACT: "CONTACT" };

/** Site-wide settings (contact details, CTA, booking link) merged over lib/seo. */
export function cmsS<T>(name: string, fallback: T): T {
  return mergeContent(fallback, use(CMSContext).site?.[SITE_ALIASES[name] ?? name]);
}
