import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { I18N_DICT, isValidLocale, type Locale } from "@/lib/i18n";
import { HomeLandingView } from "@/components/HomeLandingView";

const NON_EN_LOCALES: Exclude<Locale, "en">[] = ["de", "fr", "ja", "es", "pt"];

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
      languages: {
        en: "https://labelshelf.org/",
        de: "https://labelshelf.org/de",
        fr: "https://labelshelf.org/fr",
        ja: "https://labelshelf.org/ja",
        es: "https://labelshelf.org/es",
        pt: "https://labelshelf.org/pt",
      },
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
