import { EU_LOCALIZED_PAGES } from "@/lib/eu-localized-labels";
import { LOCALE_LABELS, NON_EN_LOCALES } from "@/lib/i18n";
import { LABEL_PRESETS } from "@/lib/label-presets";

export function GET() {
  const lines = [
    "# LabelShelf (labelshelf.org)",
    "",
    "> Compliance Nutrition, Candle Safety, Cosmetics INCI & Garment Care Label Studio with 300 DPI Avery & A-One Sheet Imposition.",
    "",
    "## Core Pages",
    "- [LabelShelf Home & Studio](https://labelshelf.org/): Interactive FDA, EU LMIV, Japan 食品表示法, ASTM/CLP, INCI & ISO 3758 label workbench.",
    "- [One-Time Credit Packs](https://labelshelf.org/pricing): Maker ($19/15), Kitchen ($39/60), Brand ($89/250) non-expiring credits.",
    "- [About & Nutrition Data Sources](https://labelshelf.org/about): USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT attribution.",
    "- [Contact](https://labelshelf.org/contact): support@labelshelf.org",
    "- [Full Site Reference (llms-full.txt)](https://labelshelf.org/llms-full.txt): Extended technical specification and compliance matrix.",
    "",
    "## Localized Landing Pages (13 Locales)",
    "- [English](https://labelshelf.org/)",
    ...NON_EN_LOCALES.map(
      (loc) => `- [${LOCALE_LABELS[loc].native} (${LOCALE_LABELS[loc].code})](https://labelshelf.org/${loc})`
    ),
    "",
    "## Europe & Nordic Native EU 1169/2011 Calculators (10 Languages)",
    ...EU_LOCALIZED_PAGES.map(
      (p) => `- [${p.countryNative} — ${p.h1}](https://labelshelf.org/${p.locale}/${p.slug}): ${p.subtitle}`
    ),
    "",
    `## ${LABEL_PRESETS.length} Compliance Label Templates`,
    ...LABEL_PRESETS.map((p) => `- [${p.h1}](https://labelshelf.org/labels/${p.slug}): ${p.subtitle}`),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
