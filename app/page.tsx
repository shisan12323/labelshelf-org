import type { Metadata } from "next";
import { HOME_HREFLANG_LANGUAGES, I18N_DICT } from "@/lib/i18n";
import { HomeLandingView } from "@/components/HomeLandingView";

export const metadata: Metadata = {
  title: I18N_DICT.en.metaTitle,
  description: I18N_DICT.en.metaDescription,
  alternates: {
    canonical: "https://labelshelf.org/",
    languages: HOME_HREFLANG_LANGUAGES,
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
