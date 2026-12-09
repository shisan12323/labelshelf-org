import { LABEL_PRESETS } from "@/lib/label-presets";

export function GET() {
  const lines = [
    "# LabelShelf (labelshelf.org)",
    "",
    "> Compliance Nutrition, Candle Safety, Cosmetics INCI & Garment Care Label Studio with 300 DPI Avery & A-One Sheet Imposition.",
    "",
    "## Core Pages",
    "- [LabelShelf Home & Studio](https://labelshelf.org/): Interactive FDA, EU LMIV, Japan 食品表示法, ASTM/CLP, INCI & ISO 3758 label workbench.",
    "- [One-Time Credit Packs](https://labelshelf.org/pricing): Maker ($9/30), Kitchen ($24/100), Brand ($59/300) non-expiring credits.",
    "- [About & Nutrition Data Sources](https://labelshelf.org/about): USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT attribution.",
    "- [Contact](https://labelshelf.org/contact): support@labelshelf.org",
    "",
    "## Localized Landing Pages",
    "- [Deutsch](https://labelshelf.org/de)",
    "- [Français](https://labelshelf.org/fr)",
    "- [日本語](https://labelshelf.org/ja)",
    "- [Español](https://labelshelf.org/es)",
    "- [Português](https://labelshelf.org/pt)",
    "",
    "## 28 Compliance Label Templates",
    ...LABEL_PRESETS.map((p) => `- [${p.h1}](https://labelshelf.org/labels/${p.slug}): ${p.subtitle}`),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
