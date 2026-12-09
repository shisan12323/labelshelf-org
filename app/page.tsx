import type { Metadata } from "next";
import { I18N_DICT } from "@/lib/i18n";
import { HomeLandingView } from "@/components/HomeLandingView";

export const metadata: Metadata = {
  title: I18N_DICT.en.metaTitle,
  description: I18N_DICT.en.metaDescription,
  alternates: {
    canonical: "https://labelshelf.org/",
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
    title: I18N_DICT.en.metaTitle,
    description: I18N_DICT.en.metaDescription,
    url: "https://labelshelf.org/",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "LabelShelf Compliance Label Studio" }],
  },
};

export default function HomePage() {
  return <HomeLandingView locale="en" />;
}
