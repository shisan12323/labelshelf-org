import type { MetadataRoute } from "next";
import { EU_LOCALIZED_PAGES } from "@/lib/eu-localized-labels";
import { NON_EN_LOCALES } from "@/lib/i18n";
import { LABEL_PRESETS } from "@/lib/label-presets";

const BASE = "https://labelshelf.org";
const LAST_MOD = new Date("2026-12-10T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: LAST_MOD, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/labels`, lastModified: LAST_MOD, changeFrequency: "weekly", priority: 0.95 },
    ...NON_EN_LOCALES.map((loc) => ({
      url: `${BASE}/${loc}`,
      lastModified: LAST_MOD,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${BASE}/pricing`, lastModified: LAST_MOD, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/about`, lastModified: LAST_MOD, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/privacy`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/terms`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/refund-policy`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/cookie-policy`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
  ];

  const euLocalizedRoutes: MetadataRoute.Sitemap = EU_LOCALIZED_PAGES.map((p) => ({
    url: `${BASE}/${p.locale}/${p.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const presetRoutes: MetadataRoute.Sitemap = LABEL_PRESETS.map((p) => ({
    url: `${BASE}/labels/${p.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...coreRoutes, ...euLocalizedRoutes, ...presetRoutes];
}
