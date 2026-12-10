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
  return {
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: `https://labelshelf.org/${locale}`,
      languages: HOME_HREFLANG_LANGUAGES,
    },
    openGraph: {
      title: dict.metaTitle,
      description: dict.metaDescription,
      url: `https://labelshelf.org/${locale}`,
      images: [{ url: "/og/home.png", width: 1200, height: 630, alt: dict.heroH1 }],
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
