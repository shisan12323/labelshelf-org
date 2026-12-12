import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HOME_HREFLANG_LANGUAGES,
  I18N_DICT,
  isValidLocale,
  NON_EN_LOCALES,
} from "@/lib/i18n";
import { HomeLandingView } from "@/components/HomeLandingView";

export function generateStaticParams() {
  return NON_EN_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale) || locale === "en") return {};
  const dict = I18N_DICT[locale];
  const rawClean = dict.metaTitle
    .replace(/^LabelShelf\s*[—–\-|:]\s*/i, "")
    .replace(/\s*[|—–-]\s*LabelShelf\s*$/i, "")
    .trim();
  const shortTitle = rawClean.length > 54 ? rawClean.slice(0, 54).replace(/[\s,&–—-]+$/, "").trim() : rawClean;
  return {
    title: { absolute: `${shortTitle} | LabelShelf` },
    description: dict.metaDescription,
    alternates: {
      canonical: `https://labelshelf.org/${locale}`,
      languages: HOME_HREFLANG_LANGUAGES,
    },
    openGraph: {
      title: `${shortTitle} | LabelShelf`,
      description: dict.metaDescription,
      url: `https://labelshelf.org/${locale}`,
      images: [{ url: `/og/locale-${locale}.png`, width: 1200, height: 630, alt: dict.heroH1 }],
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale) || locale === "en") {
    notFound();
  }
  return <HomeLandingView locale={locale} />;
}
