import { LABEL_PRESETS } from "@/lib/label-presets";
import { NUTRITION_DATABASE } from "@/lib/nutrition-db";
import { SHEET_TEMPLATES } from "@/lib/pdf-sheet";

export function GET() {
  const sections = [
    "# LabelShelf (labelshelf.org) — Full Reference",
    "",
    `LabelShelf is a browser-native compliance label studio powered by ${NUTRITION_DATABASE.length} curated official ingredients from USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT Food Composition Database.`,
    "",
    "## Supported 300 DPI Sheet Imposition Formats",
    ...SHEET_TEMPLATES.map((s) => `- ${s.name}: ${s.dimensionsLabel} (${s.region}, ${s.perSheet}-up)`),
    "",
    "## Compliance Label Templates",
    ...LABEL_PRESETS.flatMap((p) => [
      `### ${p.h1} (https://labelshelf.org/labels/${p.slug})`,
      `Standard: ${p.badgeText} | Default Sheet: ${p.sheetTemplate}`,
      p.metaDescription,
      ...p.checklist.map((c) => `- ${c}`),
      "",
    ]),
  ];

  return new Response(sections.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
