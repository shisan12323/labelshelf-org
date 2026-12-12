import type { RecipeItem } from "./nutrition-db";
import type { SheetTemplateId } from "./pdf-sheet";

export type LabelCategory = "food" | "candle" | "cosmetics" | "garment" | "compliance";
export type LabelJurisdiction =
  | "fda"
  | "eu"
  | "jp"
  | "uk"
  | "ca"
  | "au"
  | "astm"
  | "clp"
  | "inci"
  | "iso"
  | "compliance";

export interface LabelPresetConfig {
  productName: string;
  brandLine: string;
  netWeightText: string;
  batchCode: string;
  servingSizeG: number;
  servingSizeLabel: string;
  servingsPerContainer: number;
  items: RecipeItem[];
  // Candle fields
  candleWaxType?: string;
  candleBurnHours?: string;
  clpUfiCode?: string;
  clpSignalWord?: "WARNING" | "DANGER";
  clpHazards?: ("flammable" | "irritant" | "environment")[];
  clpStatements?: string[];
  // Cosmetics / INCI fields
  inciList?: string[];
  paoMonths?: number;
  cosmeticDirections?: string;
  // Garment care fields
  fiberComposition?: string;
  washTemp?: "30" | "40" | "60" | "hand" | "no_wash";
  bleachRule?: "any" | "non_chlorine" | "no_bleach";
  tumbleDryRule?: "low" | "normal" | "no_tumble";
  ironRule?: "low" | "medium" | "high" | "no_iron";
  dryCleanRule?: "any" | "no_dry_clean";
  countryOfOrigin?: string;
}

export interface LabelPreset {
  slug: string;
  category: LabelCategory;
  jurisdiction: LabelJurisdiction;
  sheetTemplate: SheetTemplateId;
  coreKeyword: string;
  subKeywords: string[];
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  ogImage: string;
  ogAlt: string;
  badgeText: string;
  defaultConfig: LabelPresetConfig;
  sections: Array<{ h2: string; body: string }>;
  checklist: string[];
  faqs: Array<{ q: string; a: string }>;
}

interface PresetSeed {
  slug: string;
  category: LabelCategory;
  jurisdiction: LabelJurisdiction;
  sheetTemplate: SheetTemplateId;
  coreKeyword: string;
  subKeywords: string[];
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badgeText: string;
  defaultConfig: LabelPresetConfig;
  sections: Array<{ h2: string; body: string }>;
  checklist: string[];
  faqs: Array<{ q: string; a: string }>;
}

function buildPreset(seed: PresetSeed): LabelPreset {
  return {
    ...seed,
    ogImage: `/og/labels/${seed.slug}.png`,
    ogAlt: `${seed.h1} — ${seed.badgeText} printable layout on LabelShelf`,
  };
}

export const LABEL_PRESETS: LabelPreset[] = [
  buildPreset({
    slug: "fda-nutrition-facts-label-maker",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "FDA nutrition facts label maker",
    subKeywords: ["2020 FDA nutrition panel", "USDA FoodData Central calculator", "US Big-9 allergens"],
    title: "FDA Nutrition Facts Label Maker — 2020 Vertical Format & 300 DPI PDF",
    metaDescription:
      "Create 2020 US FDA Nutrition Facts labels from USDA FoodData Central ingredients. Auto-calculate % Daily Values, added sugars, Big-9 allergens, and export 300 DPI Avery sticker sheets.",
    h1: "FDA Nutrition Facts Label Maker for Packaged Foods",
    subtitle:
      "Compute calories, added sugars, micronutrients, and % Daily Values using USDA FoodData Central records, then export print-ready 300 DPI Avery sheets.",
    badgeText: "US FDA 21 CFR 101.9",
    defaultConfig: {
      productName: "Maple Pecan Oat Granola",
      brandLine: "Hearth & Pantry Kitchen",
      netWeightText: "NET WT 12 OZ (340g)",
      batchCode: "LOT 26-0412",
      servingSizeG: 55,
      servingSizeLabel: "1/2 cup (55g)",
      servingsPerContainer: 6,
      items: [
        { ingredientId: "rolled-oats", grams: 180 },
        { ingredientId: "maple-syrup", grams: 55 },
        { ingredientId: "walnuts", grams: 45 },
        { ingredientId: "coconut-oil", grams: 25 },
        { ingredientId: "raw-almonds", grams: 25 },
        { ingredientId: "cinnamon-ceylon", grams: 6 },
        { ingredientId: "sea-salt", grams: 4 },
      ],
    },
    sections: [
      {
        h2: "Why Use an FDA Nutrition Facts Label Maker Built on 2020 Rules",
        body: "The current US FDA 21 CFR 101.9 format requires bold oversized calorie typography, a dedicated Added Sugars line with % Daily Value, and updated micronutrient declarations for Vitamin D, Calcium, Iron, and Potassium. LabelShelf computes every row straight from your batch weights in grams and applies the 2020 Reference Daily Values automatically.",
      },
      {
        h2: "Automatic USDA FoodData Central Calculation & Descending Ingredient Sort",
        body: "Enter each raw ingredient in grams from your kitchen batch sheet. The engine sums total batch weight, scales per-serving nutrition accurately, and sorts your ingredient statement in strict descending order by predominance of weight—preventing the most common cottage-food labeling citation.",
      },
      {
        h2: "US Big-9 Allergen Declaration Including Sesame",
        body: "Under FALCPA and the FASTER Act, packaged foods sold in the United States must clearly declare Milk, Eggs, Fish, Crustacean Shellfish, Tree Nuts, Peanuts, Wheat, Soybeans, and Sesame. LabelShelf inspects every selected ingredient and appends a crisp CONTAINS statement directly below the ingredient list.",
      },
      {
        h2: "Export 300 DPI Single Labels or Multi-Up Avery Sticker Sheets",
        body: "Once your panel is verified, download a crisp vector SVG for packaging printers or impose your Nutrition Facts block onto Avery 5160, 5163, or 5164 US Letter sheets at 300 DPI with optional cut guides.",
      },
    ],
    checklist: [
      "Serving size matches FDA Reference Amounts Customarily Consumed (RACC) in household + metric units.",
      "Added Sugars line reports both grams and % Daily Value based on the 50g daily reference.",
      "Vitamin D, Calcium, Iron, and Potassium appear below the heavy lower divider bar.",
      "Ingredients list is sorted in descending order of weight from heaviest to lightest.",
      "US Big-9 allergens (including Sesame) are declared in a CONTAINS line.",
    ],
    faqs: [
      {
        q: "Does this FDA nutrition facts label maker follow the 2020 format?",
        a: "Yes. It renders the enlarged Calories figure, bold Servings per Container line, Added Sugars %DV, and the four mandatory 2020 micronutrients: Vitamin D, Calcium, Iron, and Potassium.",
      },
      {
        q: "Where do the ingredient nutrition numbers come from?",
        a: "Built-in ingredients are curated from USDA FoodData Central, German BLS 4.0, and Japan MEXT tables, and you can also add custom supplier-spec ingredients.",
      },
      {
        q: "Can I print FDA labels on standard Avery sticker paper?",
        a: "Yes. Choose Avery 5163 (10-up) or Avery 5164 (6-up) in the sheet selector to generate an exact 300 DPI US Letter PDF.",
      },
      {
        q: "Are credits required to test my recipe calculation?",
        a: "Calculating nutrition, sorting ingredients, and checking allergens are completely free. A single credit unlocks unwatermarked 300 DPI print sheets and clean SVG downloads.",
      },
    ],
  }),

  buildPreset({
    slug: "eu-lmiv-nutrition-table-generator",
    category: "food",
    jurisdiction: "eu",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU LMIV nutrition table generator",
    subKeywords: ["Regulation 1169/2011", "Big-7 kJ kcal table", "EU 14 allergens bold"],
    title: "EU LMIV 1169/2011 Nutrition Table Generator — Big-7 & Bold Allergens",
    metaDescription:
      "Generate EU Regulation 1169/2011 (LMIV / INCO) Big-7 nutrition tables with kJ/kcal, salt conversion, bolded EU-14 allergens, and Avery L7160 A4 300 DPI PDF sheets.",
    h1: "EU LMIV 1169/2011 Nutrition Table Generator",
    subtitle:
      "Compute per-100g kJ/kcal energy, saturated fat, sugars, protein, and salt (sodium × 2.5) with automatic uppercase/bold EU-14 allergen emphasis.",
    badgeText: "EU Reg. 1169/2011",
    defaultConfig: {
      productName: "Artisan Hazelnut Cocoa Spread",
      brandLine: "Atelier du Garde-Manger",
      netWeightText: "Netto / Net e 220g",
      batchCode: "L260418",
      servingSizeG: 20,
      servingSizeLabel: "20g",
      servingsPerContainer: 11,
      items: [
        { ingredientId: "hazelnuts", grams: 110 },
        { ingredientId: "cane-sugar", grams: 65 },
        { ingredientId: "cocoa-powder", grams: 22 },
        { ingredientId: "sunflower-oil", grams: 18 },
        { ingredientId: "skimmed-milk-powder", grams: 15 },
        { ingredientId: "soy-lecithin", grams: 2 },
      ],
    },
    sections: [
      {
        h2: "EU LMIV Nutrition Table Generator for Regulation 1169/2011 Compliance",
        body: "European food law mandates the Big-7 tabular declaration per 100g or 100ml: Energy in both kJ and kcal, Fat, of which saturates, Carbohydrate, of which sugars, Protein, and Salt. LabelShelf formats every row in the exact mandatory sequence.",
      },
      {
        h2: "Automatic Sodium-to-Salt Conversion (× 2.5 Rule)",
        body: "Unlike US panels that report Sodium in milligrams, EU 1169/2011 requires Salt in grams calculated strictly as Sodium × 2.5. Our engine converts every ingredient automatically so your table never under-reports salt content.",
      },
      {
        h2: "Mandatory Bold & Uppercase Emphasis for All 14 EU Allergens",
        body: "Annex II of Regulation 1169/2011 requires all 14 major allergens—including Gluten, Milk, Nuts, Soybeans, Mustard, Celery, Lupin, Sesame, and Sulphites—to be typographically emphasized directly inside the descending ingredient paragraph.",
      },
      {
        h2: "Ready for European A4 Avery L7160 Sticker Sheets",
        body: "Export your finished EU nutrition block at 300 DPI onto Avery L7160 (21-up A4, 63.5 × 38.1 mm) sheets or download a standalone SVG for offset pouch printing.",
      },
    ],
    checklist: [
      "Energy displays both kJ and kcal per 100g on the top row.",
      "Salt is computed as Sodium × 2.5 and labeled as Salt / Salz / Sel.",
      "All EU-14 allergens are bolded directly within the ingredient statement.",
      "Ingredients are ordered from highest to lowest percentage by weight.",
      "Net quantity includes metric weight (g/ml) suitable for EU retail shelves.",
    ],
    faqs: [
      {
        q: "Does the EU LMIV generator include kJ and kcal?",
        a: "Yes. Every EU Big-7 table automatically displays both kilojoules (kJ) and kilocalories (kcal) per 100g.",
      },
      {
        q: "How are EU-14 allergens highlighted?",
        a: "Ingredients triggering any of the 14 Annex II allergens are automatically rendered in bold uppercase inside the ingredient list.",
      },
      {
        q: "Can I use German BLS 4.0 data for EU nutrition tables?",
        a: "Yes. Our database integrates official German Bundeslebensmittelschlüssel (BLS 4.0, CC BY 4.0) entries alongside USDA and MEXT records.",
      },
      {
        q: "Which A4 sticker sheet fits EU jars best?",
        a: "Avery L7160 (21 labels per A4 page, 63.5 × 38.1 mm) is pre-calibrated in our 300 DPI PDF sheet engine.",
      },
    ],
  }),

  buildPreset({
    slug: "german-naehrwerttabelle-bls-rechner",
    category: "food",
    jurisdiction: "eu",
    sheetTemplate: "avery-l7160",
    coreKeyword: "Nährwerttabelle BLS 4.0 Rechner",
    subKeywords: ["LMIV Nährwerttabelle erstellen", "Big-7 Tabelle kJ kcal", "Allergene fett markieren"],
    title: "Nährwerttabelle BLS 4.0 Rechner — LMIV 1169/2011 & Avery L7160 PDF",
    metaDescription:
      "Nährwerttabelle nach deutschem BLS 4.0 (CC BY 4.0) und EU LMIV 1169/2011 berechnen. Big-7 Werte je 100g, fettgedruckte Allergene und 300 DPI Avery L7160 A4 Etikettenbogen.",
    h1: "Nährwerttabelle BLS 4.0 Rechner für Manufakturen",
    subtitle:
      "Berechnen Sie rechtssichere Big-7 Nährwerte (Brennwert kJ/kcal, Fett, Zucker, Eiweiß, Salz) auf Basis des Bundeslebensmittelschlüssels BLS 4.0.",
    badgeText: "BLS 4.0 · DE / EU LMIV",
    defaultConfig: {
      productName: "Dinkel-Walnuss Knuspermüsli",
      brandLine: "Mühlenbäckerei Vorrat",
      netWeightText: "Füllmenge: 400 g",
      batchCode: "L-2604-DE",
      servingSizeG: 50,
      servingSizeLabel: "50 g",
      servingsPerContainer: 8,
      items: [
        { ingredientId: "spelt-flour", grams: 160 },
        { ingredientId: "rolled-oats", grams: 120 },
        { ingredientId: "raw-honey", grams: 60 },
        { ingredientId: "walnuts", grams: 45 },
        { ingredientId: "sunflower-oil", grams: 20 },
        { ingredientId: "sea-salt", grams: 2 },
      ],
    },
    sections: [
      {
        h2: "Nährwerttabelle BLS 4.0 Rechner mit offiziellen deutschen Referenzwerten",
        body: "Der Bundeslebensmittelschlüssel (BLS 4.0 unter CC BY 4.0) ist die anerkannte Referenz für deutsche Feinkost-Manufakturen, Hofkäsereien und Bäckereien. Wählen Sie Zutaten wie Dinkelmehl, Blütenhonig oder Vollmilch und erhalten Sie exakte Big-7 Werte je 100 g.",
      },
      {
        h2: "Automatische Zutatenliste nach Gewicht mit fettgedruckten Allergenen",
        body: "Die LMIV verlangt ein absteigend nach Gewichtsanteil sortiertes Zutatenverzeichnis. Glutenhaltiges Getreide, Schalenfrüchte, Milch, Soja oder Senf werden automatisch fett hervorgehoben.",
      },
      {
        h2: "Salzgehalt korrekt aus Natrium berechnen",
        body: "Anstelle von Natrium weist die deutsche Nährwerttabelle den Salzgehalt in Gramm (Natrium × 2,5) aus. LabelShelf übernimmt diese Umrechnung exakt für jedes Rezept.",
      },
      {
        h2: "Druckfertige Avery Zweckform L7160 A4 Etikettenbögen",
        body: "Exportieren Sie Ihre fertige Nährwerttabelle als skalierbare SVG-Vektorgrafik oder direkt als 300-DPI-PDF für Avery L7160 (21 Etiketten pro A4-Bogen).",
      },
    ],
    checklist: [
      "Brennwert in kJ und kcal je 100 g korrekt ausgewiesen.",
      "Pflichtangaben Big-7 in vorgegebener LMIV-Reihenfolge.",
      "Alle 14 Hauptallergene im Zutatenverzeichnis fett gedruckt.",
      "Zutaten absteigend nach dem Gewicht bei der Herstellung sortiert.",
      "Passgenauer A4-Export für Avery L7160 oder Einzeletikett.",
    ],
    faqs: [
      {
        q: "Welche Datenquelle nutzt der Nährwerttabelle BLS 4.0 Rechner?",
        a: "Wir binden geprüfte Nährwerte aus dem deutschen BLS 4.0 (CC BY 4.0) sowie ergänzend USDA FoodData Central und MEXT ein.",
      },
      {
        q: "Darf ich die berechnete Tabelle für kleine Manufaktur-Chargen drucken?",
        a: "Ja. Die Berechnung aus anerkannten Nährwertdatenbanken wie dem BLS ist gemäß Art. 31 Abs. 4 LMIV ausdrücklich als Methode zugelassen.",
      },
      {
        q: "Kann ich eigene Rohstoffe mit Lieferantenspezifikation eintragen?",
        a: "Ja, im Studio lassen sich beliebige eigene Zutaten mit individuellen Nährwerten pro 100 g hinzufügen.",
      },
      {
        q: "Welches Papierformat eignet sich für den Druck in Deutschland?",
        a: "Wählen Sie Avery L7160 (21-fach auf DIN A4) für präzise 300-DPI-Klebeetiketten.",
      },
    ],
  }),

  buildPreset({
    slug: "japan-shokuhin-hyoji-label-maker",
    category: "food",
    jurisdiction: "jp",
    sheetTemplate: "aone-28912",
    coreKeyword: "Japan food labeling act nutrition maker",
    subKeywords: ["食品表示法 栄養成分表示", "MEXT food composition", "A-One 28912 A4 PDF"],
    title: "Japan Food Labeling Act (食品表示法) Label Maker — MEXT & A-One 28912",
    metaDescription:
      "Create Japan Food Labeling Act (食品表示法) nutrition boxes using MEXT data. Auto-detect 8 mandatory + 20 recommended allergens and export A-One 28912 (12-up A4) 300 DPI PDF sheets.",
    h1: "Japan Food Labeling Act (食品表示法) Label Maker",
    subtitle:
      "Calculate 熱量, たんぱく質, 脂質, 炭水化物, and 食塩相当量 from Japan MEXT tables with automatic 8 mandatory + 20 recommended allergen checks.",
    badgeText: "Japan 食品表示法 · MEXT",
    defaultConfig: {
      productName: "宇治抹茶とくるみの焼き菓子 (Matcha Walnut Financers)",
      brandLine: "京都パントリー工房",
      netWeightText: "内容量 180g (6個入)",
      batchCode: "賞味期限 2027.06.30",
      servingSizeG: 30,
      servingSizeLabel: "1個(30g)当たり",
      servingsPerContainer: 6,
      items: [
        { ingredientId: "butter-unsalted", grams: 60 },
        { ingredientId: "cane-sugar", grams: 50 },
        { ingredientId: "whole-egg", grams: 50 },
        { ingredientId: "wheat-flour-all-purpose", grams: 35 },
        { ingredientId: "almond-flour", grams: 30 },
        { ingredientId: "walnuts", grams: 20 },
        { ingredientId: "matcha-powder", grams: 8 },
      ],
    },
    sections: [
      {
        h2: "Japan Food Labeling Act Nutrition Maker Backed by MEXT Tables",
        body: "Japan's Consumer Affairs Agency (CAA) requires five mandatory nutrition values on packaged foods: 熱量 (kcal), たんぱく質 (Protein), 脂質 (Fat), 炭水化物 (Carbohydrate), and 食塩相当量 (Salt Equivalent). LabelShelf pulls official MEXT values and computes both per-100g and per-serving figures.",
      },
      {
        h2: "8 Mandatory Allergens (特定原材料8品目) Including Walnut (くるみ)",
        body: "Following Japan's updated allergen regulation adding Walnut (くるみ) to the mandatory tier, LabelShelf flags all 8 mandatory allergens (小麦, そば, 卵, 乳成分, 落花生, えび・かに, くるみ) alongside the 20 recommended allergens (大豆, アーモンド, ごま, りんご, etc.).",
      },
      {
        h2: "Standard 一括表示 Box Layout for Baked Goods, Tea & Confectionery",
        body: "Render a clean Japanese black-bordered box with 名称, 原材料名 sorted in descending weight order, 内容量, and 栄養成分表示 (推定値) ready for retail or farmers' market bags.",
      },
      {
        h2: "Native Support for Japan A-One 28912 (12-Up A4) Label Sheets",
        body: "Print directly onto standard Japanese A-One 28912 sheets (86.4 × 42.3 mm, 2×6 layout on A4) at 300 DPI without wrestling with spreadsheet margins.",
      },
    ],
    checklist: [
      "Displays 熱量, たんぱく質, 脂質, 炭水化物, and 食塩相当量 in CAA order.",
      "Flags all 8 mandatory Japanese allergens including くるみ (walnut).",
      "Separates 20 recommended allergens clearly for consumer transparency.",
      "Sorts 原材料名 in descending weight order.",
      "Exports directly to A-One 28912 (12-up A4) 300 DPI PDF.",
    ],
    faqs: [
      {
        q: "Does this support Japan's updated 8 mandatory allergens including walnut?",
        a: "Yes. くるみ (walnut) is classified under the 8 mandatory allergens (特定原材料8品目) alongside wheat, buckwheat, egg, milk, peanut, shrimp, and crab.",
      },
      {
        q: "How is 食塩相当量 (Salt Equivalent) calculated?",
        a: "Salt equivalent is computed using the official sodium (mg) × 2.54 / 1000 formula rounded cleanly for food labeling.",
      },
      {
        q: "Are MEXT food composition ingredients included?",
        a: "Yes. Japanese staples such as 米粉, そば粉, 宇治抹茶, こいくちしょうゆ, and 白ごま are pre-loaded from MEXT tables.",
      },
      {
        q: "Can I print onto A-One 28912 label paper?",
        a: "Yes. Select A-One 28912 (12-up A4) in the sheet export menu to generate a calibrated 300 DPI A4 PDF.",
      },
    ],
  }),

  buildPreset({
    slug: "uk-traffic-light-nutrition-label",
    category: "food",
    jurisdiction: "uk",
    sheetTemplate: "avery-l7160",
    coreKeyword: "UK traffic light nutrition label",
    subKeywords: ["FSA front-of-pack lozenges", "UK Reference Intakes", "Natasha's Law allergens"],
    title: "UK Traffic Light Nutrition Label Maker — Front-of-Pack & Back Table",
    metaDescription:
      "Build UK FSA front-of-pack traffic light nutrition lozenges (Green/Amber/Red) with Reference Intake % and Natasha's Law bold allergen statements on A4 Avery L7160 sheets.",
    h1: "UK Traffic Light Nutrition Label Maker",
    subtitle:
      "Auto-color Fat, Saturates, Sugars, and Salt lozenges using official UK Department of Health thresholds plus bold PPDS allergen emphasis.",
    badgeText: "UK FSA · Natasha's Law",
    defaultConfig: {
      productName: "Cheddar & Mustard Sourdough Cracker",
      brandLine: "Cotswold Bakehouse",
      netWeightText: "150g e",
      batchCode: "BBE 14 OCT 2027",
      servingSizeG: 30,
      servingSizeLabel: "Per 30g portion",
      servingsPerContainer: 5,
      items: [
        { ingredientId: "wheat-flour-all-purpose", grams: 120 },
        { ingredientId: "cheddar-cheese", grams: 55 },
        { ingredientId: "butter-unsalted", grams: 30 },
        { ingredientId: "mustard-seed", grams: 6 },
        { ingredientId: "sea-salt", grams: 3 },
      ],
    },
    sections: [
      {
        h2: "UK Traffic Light Nutrition Label Thresholds Calculated Automatically",
        body: "UK front-of-pack nutrition lozenges color-code Fat, Saturates, Sugars, and Salt as Green (Low), Amber (Medium), or Red (High) based on official per-100g Department of Health criteria. LabelShelf evaluates each nutrient automatically as you adjust recipe weights.",
      },
      {
        h2: "Natasha's Law PPDS Allergen Compliance",
        body: "Prepacked for Direct Sale (PPDS) foods in the UK require full ingredient lists with all 14 allergens emphasized in bold. Our descending-weight formatter highlights cereals containing gluten, milk, mustard, sesame, and nuts automatically.",
      },
      {
        h2: "Reference Intake (% RI) Calculation Per Portion",
        body: "Alongside kJ and kcal energy, each traffic light lozenge displays the adult Reference Intake percentage per portion (8400 kJ / 2000 kcal baseline) for fast shopper comparison.",
      },
      {
        h2: "Print Clean UK A4 Sticker Sheets at 300 DPI",
        body: "Export vibrant, high-contrast color traffic light labels on Avery L7160 (21-up A4) sheets or standalone vector SVG files for bakery bags and deli tubs.",
      },
    ],
    checklist: [
      "Green/Amber/Red lozenges follow official UK per-100g thresholds.",
      "Energy displays kJ, kcal, and % Reference Intake per portion.",
      "All 14 UK allergens are bolded in the descending ingredient list.",
      "Salt is calculated from sodium × 2.5 and shown in grams.",
      "A4 Avery L7160 layout aligns cleanly on UK desktop printers.",
    ],
    faqs: [
      {
        q: "How are Green, Amber, and Red colors assigned?",
        a: "Thresholds follow UK Department of Health guidance per 100g: e.g., Total Fat <= 3g Green, > 17.5g Red; Sugars <= 5g Green, > 22.5g Red; Salt <= 0.3g Green, > 1.5g Red.",
      },
      {
        q: "Does this cover Natasha's Law for bakery and cafe items?",
        a: "Yes. It outputs the full descending ingredient statement with all 14 mandatory UK allergens bolded.",
      },
      {
        q: "Can I export both front traffic light lozenges and back nutrition values?",
        a: "Yes. The UK mode renders the traffic light strip directly above the complete per-100g nutrition table and bolded allergen list.",
      },
      {
        q: "Is A4 printing supported out of the box?",
        a: "Yes, Avery L7160 (21-up A4) is selected by default for UK and European sheets.",
      },
    ],
  }),

  buildPreset({
    slug: "canada-bilingual-nutrition-facts",
    category: "food",
    jurisdiction: "ca",
    sheetTemplate: "avery-5163",
    coreKeyword: "Canada bilingual nutrition facts label",
    subKeywords: ["CFIA Valeur nutritive", "English French food label", "Health Canada % DV"],
    title: "Canada Bilingual Nutrition Facts / Valeur nutritive Label Maker",
    metaDescription:
      "Design Health Canada / CFIA bilingual English & French Nutrition Facts (Valeur nutritive) labels with % Daily Value, Contains/Contient allergens, and 300 DPI Avery 5163 sheets.",
    h1: "Canada Bilingual Nutrition Facts / Valeur nutritive Maker",
    subtitle:
      "Generate side-by-side English and French CFIA nutrition tables with Calcium, Iron, Potassium, and bilingual allergen declarations.",
    badgeText: "CFIA · EN / FR Bilingual",
    defaultConfig: {
      productName: "Maple Almond Butter / Beurre d'amande à l'érable",
      brandLine: "Laurentian Pantry",
      netWeightText: "250 g",
      batchCode: "LOT CA-2604",
      servingSizeG: 15,
      servingSizeLabel: "1 tbsp (15 g) / 1 c. à soupe (15 g)",
      servingsPerContainer: 16,
      items: [
        { ingredientId: "raw-almonds", grams: 210 },
        { ingredientId: "maple-syrup", grams: 35 },
        { ingredientId: "sea-salt", grams: 2 },
      ],
    },
    sections: [
      {
        h2: "Canada Bilingual Nutrition Facts / Valeur nutritive Formatting",
        body: "Prepackaged foods sold across Canada require both English and French nutrition labeling under Health Canada and CFIA regulations. LabelShelf pairs every nutrient row—Fat / Lipides, Carbohydrate / Glucides, Sugars / Sucres, Protein / Protéines—in a compact bilingual table.",
      },
      {
        h2: "Updated Health Canada Daily Values & Potassium Declaration",
        body: "Health Canada's modernized nutrition table highlights Potassium, Calcium, and Iron in milligrams alongside updated % Daily Value benchmarks for sugars and sodium.",
      },
      {
        h2: "Bilingual Contains / Contient Priority Allergen Notice",
        body: "Automatically detect Canadian priority allergens—including Peanuts, Tree Nuts, Sesame, Milk, Eggs, Soy, Wheat, and Mustard—and format a clean bilingual Contains / Contient statement.",
      },
      {
        h2: "Print on US Letter Avery 5163 & 5164 Sheets",
        body: "Canadian specialty producers use standard North American Letter label sheets. Export 300 DPI Avery 5163 (10-up) or Avery 5164 (6-up) PDFs with razor-sharp hairlines.",
      },
    ],
    checklist: [
      "Dual headings: Nutrition Facts / Valeur nutritive.",
      "Metric serving size shown in both English and French.",
      "Includes Potassium, Calcium, and Iron in mg and % DV.",
      "Descending ingredient list with bilingual priority allergen alert.",
      "Calibrated for North American Letter Avery 5163 / 5164 sheets.",
    ],
    faqs: [
      {
        q: "Does this label include both English and French nutrient names?",
        a: "Yes. Every line pairs the official Health Canada English and French terms side by side.",
      },
      {
        q: "Are Canadian priority allergens like mustard and sesame detected?",
        a: "Yes. Our ingredient database tracks sesame, mustard, sulphites, nuts, milk, eggs, soy, and wheat.",
      },
      {
        q: "Can I adjust serving size in grams for jars and pouches?",
        a: "Yes. Update serving size in grams and household measure anytime; all per-serving values recalculate live.",
      },
      {
        q: "What resolution is the exported PDF?",
        a: "All single and multi-up PDF exports render at 300 DPI for crisp small-font print legibility.",
      },
    ],
  }),

  buildPreset({
    slug: "candle-warning-label-astm-maker",
    category: "candle",
    jurisdiction: "astm",
    sheetTemplate: "avery-5160",
    coreKeyword: "ASTM F2417 candle warning label maker",
    subKeywords: ["candle bottom safety sticker", "fire safety pictograms", "Avery 5160 candle labels"],
    title: "Candle Warning Label Maker (ASTM F2417) — Safety Icons & 300 DPI PDF",
    metaDescription:
      "Create US ASTM F2417 compliant candle warning labels with flame safety pictograms, burn instructions, wax weight, and 300 DPI Avery 5160 (30-up) sticker sheet PDFs.",
    h1: "ASTM F2417 Candle Warning Label Maker",
    subtitle:
      "Generate crisp bottom-of-jar candle safety stickers with standard warning triangles, trim-wick rules, and Avery 5160 multi-up PDF imposition.",
    badgeText: "US ASTM F2417",
    defaultConfig: {
      productName: "Cedarwood & Fig Soy Candle",
      brandLine: "Amber & Wick Studio",
      netWeightText: "NET WT 8 OZ (226g)",
      batchCode: "BATCH CW-09",
      servingSizeG: 100,
      servingSizeLabel: "Vessel",
      servingsPerContainer: 1,
      items: [],
      candleWaxType: "100% Natural Soy Wax · Cotton Wick",
      candleBurnHours: "45–50 Hour Burn Time",
      clpSignalWord: "WARNING",
      clpHazards: ["flammable"],
      clpStatements: [
        "Burn within sight. Keep away from flammable objects.",
        "Keep away from children and pets.",
        "Trim wick to 1/4 inch (6mm) before every lighting.",
        "Do not burn for more than 4 hours at a time.",
        "Stop use when 1/2 inch of wax remains.",
      ],
    },
    sections: [
      {
        h2: "ASTM F2417 Candle Warning Label Requirements Made Simple",
        body: "US retailers and insurance underwriters expect every container candle to carry an ASTM F2417 safety label on the underside of the vessel. LabelShelf includes the bold WARNING header, triangular flame-alert pictogram, and the three core safety rules in high-contrast typography.",
      },
      {
        h2: "Customizable Burn Time, Wax Type & Maker Contact Line",
        body: "Add your studio name, wax blend (soy, beeswax, coconut-apricot), net weight in ounces and grams, and batch code so every tin or tumbler is traceable and retail-ready.",
      },
      {
        h2: "Compact Geometry Built for 2-Inch & 2.625-Inch Jar Bases",
        body: "Small apothecary jars leave limited flat space underneath. Our layout balances minimum legal font legibility with tight margins so warnings stay crisp even on 4 oz travel tins.",
      },
      {
        h2: "30-Up Avery 5160 Sticker Sheet Export at 300 DPI",
        body: "Print 30 candle warning labels per US Letter sheet using Avery 5160 or switch to Avery 5163 for larger 3-wick ceramic vessels.",
      },
    ],
    checklist: [
      "Includes bold WARNING signal word and ASTM safety alert triangle.",
      "Lists burn within sight, keep away from combustibles, and keep away from children/pets.",
      "Specifies 1/4 inch (6mm) wick trimming and 4-hour max burn window.",
      "Displays net weight in both US ounces and metric grams.",
      "Fits cleanly onto Avery 5160 (30-up) jar bottom stickers.",
    ],
    faqs: [
      {
        q: "Are ASTM F2417 candle warning labels required to sell candles in the US?",
        a: "While voluntary at the federal level, ASTM F2417 is the industry standard required by virtually all US retail stockists, marketplaces, and product liability insurers.",
      },
      {
        q: "Can I edit the burn instructions for wood wicks or wax melts?",
        a: "Yes. Every warning bullet, wax description, and net weight line is editable live in the workbench.",
      },
      {
        q: "Which Avery sheet works best for candle bottom stickers?",
        a: "Avery 5160 (30-up, 2.625 × 1 in) fits most 8 oz jars and tins; Avery 5163 (10-up) works well for large 3-wick vessels.",
      },
      {
        q: "Does the export include crisp vector icons?",
        a: "Yes. Both SVG and 300 DPI PDF exports render razor-sharp hazard triangles and icons.",
      },
    ],
  }),

  buildPreset({
    slug: "eu-clp-candle-hazard-label",
    category: "candle",
    jurisdiction: "clp",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU CLP candle hazard label maker",
    subKeywords: ["GHS07 GHS09 pictograms", "UFI code candle sticker", "H317 H412 statements"],
    title: "EU CLP Candle Hazard Label Maker — GHS Pictograms, UFI & A4 PDF",
    metaDescription:
      "Create EU/UK CLP Regulation 1272/2008 candle labels with red-diamond GHS pictograms, UFI code, H/P hazard statements, fragrance allergens, and Avery L7160 A4 300 DPI PDFs.",
    h1: "EU CLP Candle Hazard Label Maker",
    subtitle:
      "Combine red-bordered GHS hazard diamonds (Irritant, Environment, Flammable), UFI code, and H/P precautionary statements on A4 sheets.",
    badgeText: "EU / UK CLP 1272/2008",
    defaultConfig: {
      productName: "Bergamot & Cypress Scented Candle",
      brandLine: "Maison Cire & Botanique",
      netWeightText: "Net 200g e",
      batchCode: "UFI: 4K9P-802M-700A-V19X",
      servingSizeG: 100,
      servingSizeLabel: "Candle",
      servingsPerContainer: 1,
      items: [],
      candleWaxType: "Rapeseed & Coconut Wax Blend",
      candleBurnHours: "Contains: Linalool, Limonene, Citral.",
      clpUfiCode: "4K9P-802M-700A-V19X",
      clpSignalWord: "WARNING",
      clpHazards: ["irritant", "environment"],
      clpStatements: [
        "H317: May cause an allergic skin reaction.",
        "H412: Harmful to aquatic life with long lasting effects.",
        "P102: Keep out of reach of children.",
        "P302+P352: IF ON SKIN: Wash with plenty of soap and water.",
        "P501: Dispose of contents/container in accordance with local regulations.",
      ],
    },
    sections: [
      {
        h2: "EU CLP Candle Hazard Label Compliance for Scented Wax Products",
        body: "Any scented candle sold in the European Union or Great Britain containing fragrance oils above CLP thresholds must carry a Classification, Labelling and Packaging (EC 1272/2008) label with official red-bordered diamond pictograms.",
      },
      {
        h2: "Toggle Red-Bordered GHS02, GHS07 & GHS09 Pictograms",
        body: "Select the exact hazard diamonds indicated on your fragrance oil SDS—Exclamation Mark (GHS07 Irritant/Sensitiser), Aquatic Environment (GHS09), or Flame (GHS02)—rendered in crisp print-safe red and black.",
      },
      {
        h2: "UFI Code, Signal Word & H/P Statement Formatting",
        body: "Display your 16-character Unique Formula Identifier (UFI), Signal Word (WARNING or DANGER), EUH208 sensitiser list, and H/P statements in a compact, legally legible block.",
      },
      {
        h2: "Calibrated for Avery L7160 A4 Candle Base Labels",
        body: "Print 21 CLP labels per A4 page using Avery L7160 (63.5 × 38.1 mm) at 300 DPI with red diamond borders crisp enough for retail inspection.",
      },
    ],
    checklist: [
      "Red-bordered GHS diamond pictograms placed on a white background.",
      "Signal word (WARNING / DANGER) matches fragrance SDS classification.",
      "Lists H-statements, P-statements, and EUH208 fragrance allergens.",
      "Includes UFI code and supplier name/contact line.",
      "Prints 21-up on Avery L7160 A4 sheets at 300 DPI.",
    ],
    faqs: [
      {
        q: "Where do I get the H-statements and pictograms for my candle?",
        a: "Your fragrance oil supplier provides a Safety Data Sheet (SDS) or 10% CLP template listing the exact GHS diamonds, H-statements, and allergens for your wax load.",
      },
      {
        q: "Does LabelShelf print the diamond borders in official CLP red?",
        a: "Yes. All GHS hazard diamonds render with true high-contrast red borders and black symbols.",
      },
      {
        q: "Can I include a UFI code on the CLP label?",
        a: "Yes. Enter your 16-character UFI code and it prints prominently in the identification block.",
      },
      {
        q: "Does this work for wax melts and reed diffusers too?",
        a: "Yes. You can toggle the Flammable (GHS02) diamond for reed diffusers or Irritant/Environment for wax melts.",
      },
    ],
  }),

  buildPreset({
    slug: "cosmetics-inci-label-generator",
    category: "cosmetics",
    jurisdiction: "inci",
    sheetTemplate: "avery-l7160",
    coreKeyword: "cosmetics INCI label generator",
    subKeywords: ["EU 1223/2009 cosmetic label", "PAO 12M jar symbol", "batch code net weight e"],
    title: "Cosmetics INCI Label Generator — EU 1223/2009, PAO 12M & 300 DPI PDF",
    metaDescription:
      "Create EU 1223/2009 & US FDA cosmetics INCI labels with descending botanical/INCI names, PAO 12M open-jar SVG icon, batch number, e-mark net weight, and 300 DPI sticker sheets.",
    h1: "Cosmetics INCI Label Generator",
    subtitle:
      "Format compliant INCI ingredient lists with Period After Opening (PAO 12M/6M/24M) jar symbols, batch numbers, and net weight marks.",
    badgeText: "EU 1223/2009 · FDA INCI",
    defaultConfig: {
      productName: "Botanical Calendula Hand Balm",
      brandLine: "Verdant Apothecary",
      netWeightText: "e 60 ml / 2.0 fl oz",
      batchCode: "BATCH VB-2604",
      servingSizeG: 60,
      servingSizeLabel: "Jar",
      servingsPerContainer: 1,
      items: [],
      paoMonths: 12,
      cosmeticDirections: "Massage a small amount into clean hands until absorbed. External use only.",
      inciList: [
        "Butyrospermum Parkii (Shea) Butter",
        "Olea Europaea (Olive) Fruit Oil",
        "Cera Alba (Beeswax)",
        "Calendula Officinalis Flower Extract",
        "Tocopherol (Vitamin E)",
        "Lavandula Angustifolia Oil",
        "Linalool*",
        "Limonene*",
      ],
    },
    sections: [
      {
        h2: "Cosmetics INCI Label Generator for EU 1223/2009 & US MoCRA",
        body: "Cosmetic products sold in the EU, UK, and US must list ingredients using standardized International Nomenclature of Cosmetic Ingredients (INCI) names in descending order of concentration above 1%. LabelShelf keeps your INCI paragraph clean and legible.",
      },
      {
        h2: "Crisp Vector PAO (Period After Opening) Open-Jar Symbol",
        body: "Choose 6M, 12M, 18M, or 24M and LabelShelf draws a sharp SVG Period After Opening jar icon alongside your batch number and estimated net weight symbol (e).",
      },
      {
        h2: "Highlight Natural Essential Oil Allergens Clearly",
        body: "Include asterisked fragrance allergens such as Linalool, Limonene, or Geraniol at the end of your INCI string so both EU CPSR assessors and customers see full disclosure.",
      },
      {
        h2: "Print-Ready 300 DPI Sheets for Tins, Tubes & Dropper Bottles",
        body: "Export single vector SVGs for die-cut waterproof vinyl printing or impose 21-up Avery L7160 / 30-up Avery 5160 sheets for small-batch apothecary runs.",
      },
    ],
    checklist: [
      "Ingredients listed under standardized INCI nomenclature.",
      "Vector PAO open-jar icon displays shelf life after opening (e.g., 12M).",
      "Includes Batch / Lot code for traceability.",
      "Net weight shown in metric (ml/g) and optional US fl oz.",
      "Clear usage directions and external-use precaution.",
    ],
    faqs: [
      {
        q: "Can I change the PAO jar icon from 12M to 6M or 24M?",
        a: "Yes. Adjust the PAO months control in the workbench and the vector jar symbol updates immediately.",
      },
      {
        q: "Does this format work for both EU and US cosmetic labels?",
        a: "Yes. It combines standardized INCI naming with dual metric/fl oz net weight and batch tracking.",
      },
      {
        q: "How should I order ingredients below 1%?",
        a: "Ingredients above 1% must be listed in descending order by weight; ingredients at or below 1% may follow in any order, followed by colorants.",
      },
      {
        q: "Can I export clean SVG files for waterproof roll-label printers?",
        a: "Yes. Unlocking a clean export provides both 300 DPI PDF sheets and a scalable vector SVG.",
      },
    ],
  }),

  buildPreset({
    slug: "handmade-soap-label-maker",
    category: "cosmetics",
    jurisdiction: "inci",
    sheetTemplate: "avery-5163",
    coreKeyword: "handmade soap label maker",
    subKeywords: ["cold process soap INCI", "cigar band soap label", "soap net weight batch code"],
    title: "Handmade Soap Label Maker — Cold-Process INCI, PAO & 300 DPI PDF",
    metaDescription:
      "Design cold-process and melt-and-pour handmade soap labels with saponified INCI names (Sodium Olivate, Sodium Cocoate), PAO 12M icon, net weight, and 300 DPI Avery sheets.",
    h1: "Handmade Soap Label Maker for Cold-Process Bars",
    subtitle:
      "Format saponified INCI oil declarations, fragrance allergens, batch numbers, and net weight for soap cigar bands and boxes.",
    badgeText: "Cold-Process INCI",
    defaultConfig: {
      productName: "Olive & French Green Clay Bar Soap",
      brandLine: "Loom & Lather Soapery",
      netWeightText: "NET WT 4.5 OZ (e 125g)",
      batchCode: "CURED LOT S-2604",
      servingSizeG: 125,
      servingSizeLabel: "Bar",
      servingsPerContainer: 1,
      items: [],
      paoMonths: 12,
      cosmeticDirections: "Lather with warm water and rinse clean. Keep bar dry between uses on a draining dish.",
      inciList: [
        "Sodium Olivate (Saponified Olive Oil)",
        "Sodium Cocoate (Saponified Coconut Oil)",
        "Aqua (Water)",
        "Sodium Shea Butterate",
        "Glycerin",
        "Montmorillonite (French Green Clay)",
        "Rosmarinus Officinalis Leaf Oil",
        "Limonene*",
      ],
    },
    sections: [
      {
        h2: "Handmade Soap Label Maker Built for Saponified INCI Names",
        body: "Cold-process soap makers selling in the EU, UK, and US retail boutiques need accurate post-saponification INCI terms like Sodium Olivate, Sodium Cocoate, and Glycerin. LabelShelf pre-loads a real cold-process soap structure you can adapt in seconds.",
      },
      {
        h2: "Net Weight, Batch Traceability & PAO Icon in One Balanced Block",
        body: "Keep your soap cigar band or kraft box uncluttered while displaying every required detail: product identity, net weight in ounces and grams, cure batch code, and vector PAO jar symbol.",
      },
      {
        h2: "Essential Oil Allergen Disclosure for Sensitive Skin",
        body: "Clearly mark naturally occurring essential oil components (Limonene, Linalool, Citral) at the end of your INCI list to satisfy CPSR safety assessments.",
      },
      {
        h2: "Print 10-Up Avery 5163 or 6-Up Avery 5164 Soap Labels",
        body: "Avery 5163 (4 × 2 in) fits the back of standard 3.5-inch soap bars and boxes cleanly at 300 DPI.",
      },
    ],
    checklist: [
      "Lists saponified INCI names in descending order.",
      "Displays dual net weight (oz and g) measured after curing.",
      "Includes batch/lot number for good manufacturing practice (GMP).",
      "Shows PAO open-jar icon and care instructions.",
      "Fits cleanly on Avery 5163 (4 × 2 in) soap box labels.",
    ],
    faqs: [
      {
        q: "Should I list raw oils or saponified INCI names on handmade soap?",
        a: "In the EU/UK, post-saponification INCI names (e.g., Sodium Olivate) are standard. In the US, cosmetic soaps use INCI names while true soap exemptions can use common oil names—you can type either in the INCI editor.",
      },
      {
        q: "When should I weigh handmade soap bars for the net weight?",
        a: "Always state the minimum net weight after the 4–6 week cure period so bars never fall under stated weight on the shelf.",
      },
      {
        q: "Can I print these labels on kraft sticker paper?",
        a: "Yes. Export a 300 DPI Avery 5163 PDF and print onto matte kraft or waterproof vinyl Letter sheets.",
      },
      {
        q: "Does it include the open-jar PAO icon?",
        a: "Yes, a crisp vector PAO icon (default 12M) is built directly into the layout.",
      },
    ],
  }),

  buildPreset({
    slug: "garment-care-wash-label-iso",
    category: "garment",
    jurisdiction: "iso",
    sheetTemplate: "avery-l7160",
    coreKeyword: "ISO 3758 garment care wash label",
    subKeywords: ["laundry care symbols SVG", "textile fiber composition tag", "wash bleach iron icons"],
    title: "Garment Care & Wash Label Maker — ISO 3758 SVG Symbols & PDF",
    metaDescription:
      "Create ISO 3758 garment care and laundry wash labels with vector SVG wash, bleach, tumble dry, iron, and dry clean symbols plus fiber composition % and country of origin.",
    h1: "ISO 3758 Garment Care & Wash Label Maker",
    subtitle:
      "Combine official ISO 3758 laundry care symbols (wash temperature, bleach, tumble dry, iron, dry clean) with textile fiber percentages.",
    badgeText: "ISO 3758 · Textile Care",
    defaultConfig: {
      productName: "Heavyweight Organic Linen Overshirt",
      brandLine: "Atelier Warp & Weft",
      netWeightText: "RN 14820 · Size M",
      batchCode: "STYLE OW-04",
      servingSizeG: 100,
      servingSizeLabel: "Garment",
      servingsPerContainer: 1,
      items: [],
      fiberComposition: "70% Organic Linen, 30% Combed Cotton",
      washTemp: "30",
      bleachRule: "no_bleach",
      tumbleDryRule: "no_tumble",
      ironRule: "medium",
      dryCleanRule: "any",
      countryOfOrigin: "Made in Portugal",
    },
    sections: [
      {
        h2: "ISO 3758 Garment Care Wash Label Symbols in Pure Vector SVG",
        body: "Apparel brands selling across Europe, North America, and Japan rely on the five standardized ISO 3758 laundry care pictograms: Wash Tub, Bleach Triangle, Tumble Dry Square, Iron, and Dry Clean Circle. LabelShelf renders all five in exact stroke weights.",
      },
      {
        h2: "Mandatory Fiber Composition % & Country of Origin",
        body: "Both the US FTC Textile Rules and EU Regulation 1007/2011 require generic fiber names listed in descending order by weight (e.g., 70% Linen, 30% Cotton) alongside Country of Origin.",
      },
      {
        h2: "Instant Toggle for Delicate Knits, Linen & Wool",
        body: "Switch between 30°C, 40°C, 60°C, Hand Wash, or Do Not Wash, plus non-chlorine bleach, low tumble dry, and iron heat dots—watching the vector symbols update live.",
      },
      {
        h2: "Export Vector SVG for Satin Ribbon Printers or Hang-Tag Sheets",
        body: "Download a crisp SVG to send directly to woven/printed satin care-label factories, or export 300 DPI sticker sheets for hang tags and polybag care cards.",
      },
    ],
    checklist: [
      "Displays all 5 ISO 3758 care symbols in standard left-to-right order.",
      "Fiber percentages sum to 100% in descending weight order.",
      "Includes Country of Origin and style/RN identifier.",
      "Vector SVG paths stay razor-sharp on narrow 25mm satin tape.",
      "Supports hang-tag sticker sheet printing at 300 DPI.",
    ],
    faqs: [
      {
        q: "What order must ISO 3758 laundry symbols appear in?",
        a: "The standard sequence is Wash, Bleach, Tumble Dry, Iron, and Professional Dry Clean from left to right—enforced automatically by LabelShelf.",
      },
      {
        q: "Can I send the exported SVG to a woven care-label manufacturer?",
        a: "Yes. The SVG uses clean monochrome vector strokes ideal for thermal-transfer satin ribbon and woven label production.",
      },
      {
        q: "Does it support Hand Wash and Do Not Tumble Dry symbols?",
        a: "Yes. All wash temperatures (30/40/60/Hand/No Wash), bleach, tumble dry, iron heat levels, and dry clean toggles are built in.",
      },
      {
        q: "Can I include multi-fiber blends like linen-cotton or wool-nylon?",
        a: "Yes. Type any fiber composition string directly in the garment panel.",
      },
    ],
  }),

  buildPreset({
    slug: "coffee-roaster-bag-label-maker",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5164",
    coreKeyword: "coffee roaster bag label maker",
    subKeywords: ["specialty coffee bag sticker", "roast date net weight label", "Avery 5164 coffee bag"],
    title: "Coffee Roaster Bag Label Maker — Net Weight, Nutrition & Avery 5164",
    metaDescription:
      "Create specialty coffee roaster bag labels with net weight (12 oz / 340g), batch roast date, ingredient statement, optional FDA nutrition block, and 300 DPI Avery 5164 sheets.",
    h1: "Coffee Roaster Bag Label Maker",
    subtitle:
      "Design clean back-of-bag compliance stickers for whole bean and ground coffee pouches, aligned to Avery 5164 (6-up) and 5163 sheets.",
    badgeText: "Coffee Roastery · FDA",
    defaultConfig: {
      productName: "Ethiopia Yirgacheffe Washed Whole Bean",
      brandLine: "Copper Kettle Coffee Roasters",
      netWeightText: "NET WT 12 OZ (340g)",
      batchCode: "ROASTED 2026-12-08",
      servingSizeG: 15,
      servingSizeLabel: "2 tbsp (15g) ground",
      servingsPerContainer: 22,
      items: [{ ingredientId: "coffee-beans-roasted", grams: 340 }],
    },
    sections: [
      {
        h2: "Coffee Roaster Bag Label Maker for Small-Batch Micro-Roasters",
        body: "Even when plain roasted coffee qualifies for FDA nutrition exemptions, wholesale grocers and flavored coffee blends frequently require a clean Nutrition Facts panel, dual oz/g net weight, and clear roast-batch coding.",
      },
      {
        h2: "Zero-Friction Flavored & Blended Coffee Nutrition Calculation",
        body: "Selling cinnamon-infused cold brew concentrates or mocha blends? Add cocoa, cane sugar, or spice ingredients in grams to calculate accurate per-serving calories and allergen notices.",
      },
      {
        h2: "Batch & Roast Date Stamp Area Built In",
        body: "Track single-origin lots and roast dates directly in the label footer so specialty coffee bags stay compliant across wholesale accounts.",
      },
      {
        h2: "Sized for Gusseted 12 oz & 250g Coffee Pouches",
        body: "Export 6-up Avery 5164 (4 × 3.33 in) or 10-up Avery 5163 (4 × 2 in) sheets at 300 DPI for fast in-house thermal or laser bag labeling.",
      },
    ],
    checklist: [
      "Dual net weight declaration: 12 OZ (340g) or 250g.",
      "Single-ingredient 100% Arabica declaration or flavored blend list.",
      "Roast date / lot number clearly printed for freshness tracking.",
      "Clean monochrome print contrast on kraft or matte black pouches.",
      "Avery 5164 (6-up) 300 DPI sheet alignment.",
    ],
    faqs: [
      {
        q: "Do plain roasted coffee beans require a Nutrition Facts panel?",
        a: "Plain unflavored coffee with insignificant nutrients is generally exempt under FDA rules, though many grocers still request a standard panel—and flavored or sweetened coffee drinks require one.",
      },
      {
        q: "What sticker sheet fits 12 oz coffee bags best?",
        a: "Avery 5164 (4 × 3.33 in, 6 per sheet) is the standard size for front or back gusseted coffee bag labels.",
      },
      {
        q: "Can I switch this template to EU LMIV for 250g European coffee bags?",
        a: "Yes. Switch the jurisdiction selector to EU LMIV and select Avery L7160 A4 in one click.",
      },
      {
        q: "Can I save multiple single-origin SKUs?",
        a: "Yes. Save each roast SKU to your LabelShelf library to update roast dates in seconds.",
      },
    ],
  }),

  buildPreset({
    slug: "bakery-bread-allergen-label",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "bakery bread allergen label maker",
    subKeywords: ["cottage food bakery label", "sourdough ingredient sticker", "wheat milk egg allergens"],
    title: "Bakery & Bread Allergen Label Maker — Cottage Food Nutrition & PDF",
    metaDescription:
      "Build bakery and cottage food bread labels with USDA flour/butter nutrition, descending ingredients, automatic Wheat/Milk/Egg/Sesame allergen alerts, and 300 DPI Avery sheets.",
    h1: "Bakery & Bread Allergen Label Maker",
    subtitle:
      "Calculate loaf and pastry nutrition from flour, butter, eggs, and seeds while automatically flagging Wheat, Milk, Eggs, and Sesame.",
    badgeText: "Cottage Bakery · Big-9",
    defaultConfig: {
      productName: "Country Sesame Sourdough Boule",
      brandLine: "Stonehearth Micro-Bakery",
      netWeightText: "NET WT 24 OZ (680g)",
      batchCode: "BAKED 2026-12-09",
      servingSizeG: 50,
      servingSizeLabel: "1 slice (50g)",
      servingsPerContainer: 14,
      items: [
        { ingredientId: "wheat-flour-all-purpose", grams: 360 },
        { ingredientId: "filtered-water", grams: 240 },
        { ingredientId: "whole-wheat-flour", grams: 90 },
        { ingredientId: "sourdough-starter", grams: 80 },
        { ingredientId: "sesame-seeds", grams: 24 },
        { ingredientId: "sea-salt", grams: 12 },
      ],
    },
    sections: [
      {
        h2: "Bakery Bread Allergen Label Maker Built for Cottage Food Laws",
        body: "Home bakers and micro-bakeries must declare full ingredients in descending weight order and highlight major allergens—especially Wheat, Milk, Eggs, Tree Nuts, and Sesame (added as the 9th US major allergen). LabelShelf automates both.",
      },
      {
        h2: "Accurate Flour, Hydration & Starter Weight Accounting",
        body: "Enter your exact baker's formula in grams—including bread flour, whole wheat, water, sourdough levain, and sea salt—to compute accurate per-slice calories, fiber, and sodium.",
      },
      {
        h2: "Instant Switch Between US FDA, UK Natasha's Law & EU LMIV",
        body: "Whether you sell sourdough at a US farmers' market or brioche at a UK cafe under Natasha's Law, toggle jurisdictions without re-entering a single gram of your dough formula.",
      },
      {
        h2: "Fast 10-Up Avery 5163 Printing for Morning Bake Runs",
        body: "Export 300 DPI Avery 5163 (4 × 2 in) sheets to seal paper bread bags cleanly before market open.",
      },
    ],
    checklist: [
      "Wheat and Sesame automatically flagged in the CONTAINS statement.",
      "Dough ingredients sorted strictly by weight from flour and water down to salt.",
      "Per-slice serving size (50g) matches standard bread RACC.",
      "Bake date / batch code included for freshness.",
      "Ready for Avery 5163 (10-up) bread bag seals.",
    ],
    faqs: [
      {
        q: "Does this detect sesame as a major US allergen?",
        a: "Yes. Sesame is automatically flagged under US Big-9, EU-14, and Japan allergen rules.",
      },
      {
        q: "Should I include water in my bread recipe weights?",
        a: "Yes, entering your dough water weight ensures accurate per-100g moisture dilution and realistic per-slice calories.",
      },
      {
        q: "Can I use this for cookies, muffins, and cinnamon rolls too?",
        a: "Yes. Butter, eggs, cane sugar, cocoa, and nuts are all built into the 85+ ingredient database.",
      },
      {
        q: "Do my credits expire between seasonal bake sales?",
        a: "No. One-time credit packs never expire.",
      },
    ],
  }),

  buildPreset({
    slug: "honey-jar-nutrition-label",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5160",
    coreKeyword: "honey jar nutrition label maker",
    subKeywords: ["raw honey FDA label", "beekeeper jar sticker", "single ingredient honey sugars"],
    title: "Honey Jar Nutrition Label Maker — Beekeeper FDA & EU 300 DPI PDF",
    metaDescription:
      "Create compliant raw honey jar nutrition labels with 1 tbsp (21g) serving size, single-ingredient total sugars formatting, net weight (oz/g), and 300 DPI Avery 5160/5163 PDFs.",
    h1: "Honey Jar Nutrition Label Maker for Beekeepers",
    subtitle:
      "Format pure wildflower or infused honey jars with accurate 21g tablespoon nutrition, net weight, and compact jar-friendly sticker sheets.",
    badgeText: "Apiary · Raw Honey",
    defaultConfig: {
      productName: "Raw Wildflower Clover Honey",
      brandLine: "Meadowbrook Apiary",
      netWeightText: "NET WT 16 OZ (1 LB / 454g)",
      batchCode: "HARVEST 2026-08",
      servingSizeG: 21,
      servingSizeLabel: "1 tbsp (21g)",
      servingsPerContainer: 22,
      items: [{ ingredientId: "raw-honey", grams: 454 }],
    },
    sections: [
      {
        h2: "Honey Jar Nutrition Label Maker with Standard 21g Serving Size",
        body: "FDA defines the standard honey serving size as 1 tablespoon (21g). LabelShelf pre-loads raw honey values (64 kcal, 17g sugars per 21g serving) so small apiaries can produce clean back-of-jar labels in under two minutes.",
      },
      {
        h2: "Supports Infused, Hot Chili & Cinnamon Whipped Honey Blends",
        body: "Making hot honey or cinnamon creamed honey? Add spices or fruit extracts in grams to update your ingredient order and nutrition facts automatically.",
      },
      {
        h2: "Dual Weight Format (oz / lb / g) for Hex & Muth Jars",
        body: "Honey is sold strictly by weight, never fluid volume. Our preset formats net weight in ounces, pounds, and metric grams for retail compliance.",
      },
      {
        h2: "Compact Avery 5160 & 5163 Sticker Sheet Printing",
        body: "Print 30 labels per sheet on Avery 5160 for 4 oz and 8 oz hex jars, or switch to Avery 5163 for 1 lb glass jars.",
      },
    ],
    checklist: [
      "Serving size set to 1 tbsp (21g) standard honey RACC.",
      "Net weight declared by weight (oz / g), not fluid ounces.",
      "Single-ingredient honey clearly states Raw Wildflower Honey.",
      "Harvest batch code included for apiary traceability.",
      "Compact typography fits curved 8 oz and 16 oz honey jars.",
    ],
    faqs: [
      {
        q: "Should honey be labeled in fluid ounces or weight ounces?",
        a: "Always by weight (NET WT OZ / g). Honey is denser than water, so 12 fl oz of jar volume holds roughly 16 oz (1 lb) of honey by weight.",
      },
      {
        q: "Can I add an infant honey warning note?",
        a: "Yes. You can include 'Do not feed honey to infants under one year' in your brand/batch note line.",
      },
      {
        q: "Does this work for European honey jars too?",
        a: "Yes. Toggle to EU LMIV to output per-100g kJ/kcal Big-7 values and print on Avery L7160 A4 sheets.",
      },
      {
        q: "Are the PDF sheets crisp enough for small hex jars?",
        a: "Yes. Every PDF sheet is rendered at 300 DPI for sharp barcode-grade legibility.",
      },
    ],
  }),

  buildPreset({
    slug: "olive-oil-bottle-label-eu",
    category: "food",
    jurisdiction: "eu",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU olive oil bottle label maker",
    subKeywords: ["extra virgin olive oil LMIV", "100ml oil nutrition table", "harvest lot bottle sticker"],
    title: "Olive Oil Bottle Label Maker (EU LMIV) — Big-7 Table & A4 PDF",
    metaDescription:
      "Generate EU Regulation 1169/2011 extra virgin olive oil bottle labels with 3700 kJ / 884 kcal Big-7 nutrition table, harvest lot, and 300 DPI Avery L7160 A4 sticker sheets.",
    h1: "EU Olive Oil Bottle Label Maker",
    subtitle:
      "Format extra virgin and herb-infused olive oil bottles with exact EU LMIV Big-7 energy, saturated fat, and harvest lot metadata.",
    badgeText: "EU Olive Oil · LMIV",
    defaultConfig: {
      productName: "Cold-Extracted Extra Virgin Olive Oil",
      brandLine: "Tenuta Ulivo Antico",
      netWeightText: "500 ml e",
      batchCode: "HARVEST LOT 26/11",
      servingSizeG: 15,
      servingSizeLabel: "15 ml",
      servingsPerContainer: 33,
      items: [{ ingredientId: "extra-virgin-olive-oil", grams: 460 }],
    },
    sections: [
      {
        h2: "EU Olive Oil Bottle Label Maker with Accurate 884 kcal / 3699 kJ Values",
        body: "Extra virgin olive oil labels under EU 1169/2011 require exact energy in kJ and kcal, total fat, and saturated fatty acids. LabelShelf uses official BLS 4.0 olive oil composition data so your back label passes import and retail audits.",
      },
      {
        h2: "Supports Infused Garlic, Chili & Citrus Olive Oils",
        body: "Blending cold-pressed olive oil with dried garlic, rosemary, or lemon peel? Add your botanicals in grams to generate the descending ingredient statement automatically.",
      },
      {
        h2: "Clean Vertical Back-Label Proportions for 250ml & 500ml Dorica Bottles",
        body: "Tall glass oil bottles need narrow, crisp nutrition boxes that wrap without wrinkling. Export vector SVGs or 21-up Avery L7160 A4 sheets ready for oil-resistant matte polyester stock.",
      },
      {
        h2: "Export Ready for US FDA & Japan Markets in One Click",
        body: "Exporting estate olive oil to the US or Japan? Switch the jurisdiction tab to FDA (1 tbsp / 14g) or Japan 食品表示法 without re-entering your bottle details.",
      },
    ],
    checklist: [
      "Displays kJ and kcal per 100g/100ml accurately.",
      "Reports Total Fat and Saturated Fat clearly.",
      "Includes Harvest Lot and metric volume (500 ml e).",
      "High-contrast typography suited for oil-resistant matte stock.",
      "Supports Avery L7160 A4 and standalone SVG export.",
    ],
    faqs: [
      {
        q: "Why does olive oil show 0g carbohydrate, protein, and salt?",
        a: "Pure extra virgin olive oil is 100% lipid, so Big-7 tables accurately declare 0g for carbs, sugars, protein, and salt.",
      },
      {
        q: "Can I print onto waterproof / oil-proof label sheets?",
        a: "Yes. Export the 300 DPI Avery L7160 PDF and feed oil-resistant matte polyester A4 sheets through your laser printer.",
      },
      {
        q: "Can I add garlic or chili infusion ingredients?",
        a: "Yes. Add any herb or spice ingredient from the database and it sorts into the ingredient line automatically.",
      },
      {
        q: "Does this include harvest lot tracking?",
        a: "Yes, edit the batch/lot field to display your estate harvest code.",
      },
    ],
  }),

  buildPreset({
    slug: "jam-preserve-jar-label-maker",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "jam and preserve jar label maker",
    subKeywords: ["fruit jam nutrition calculator", "pectin added sugars FDA", "cottage jam jar sticker"],
    title: "Jam & Preserve Jar Label Maker — Added Sugars, Pectin & 300 DPI PDF",
    metaDescription:
      "Calculate fruit jam, marmalade, and preserve nutrition facts including Added Sugars %DV, lemon juice, and pectin. Export 300 DPI Avery 5163 & L7160 jar sticker sheets.",
    h1: "Jam & Preserve Jar Label Maker",
    subtitle:
      "Distinguish natural fruit sugars from cane added sugars accurately for strawberry jam, raspberry preserves, and citrus marmalades.",
    badgeText: "Jams & Preserves",
    defaultConfig: {
      productName: "Small-Batch Strawberry Lemon Preserve",
      brandLine: "Orchard Copper Pot",
      netWeightText: "NET WT 9 OZ (255g)",
      batchCode: "BATCH JP-2606",
      servingSizeG: 20,
      servingSizeLabel: "1 tbsp (20g)",
      servingsPerContainer: 13,
      items: [
        { ingredientId: "strawberries", grams: 220 },
        { ingredientId: "cane-sugar", grams: 140 },
        { ingredientId: "lemon-juice", grams: 15 },
        { ingredientId: "pectin-fruit", grams: 6 },
      ],
    },
    sections: [
      {
        h2: "Jam & Preserve Jar Label Maker That Separates Fruit vs. Added Sugars",
        body: "FDA 2020 rules require jam makers to report both Total Sugars and Includes Xg Added Sugars. LabelShelf tracks natural fruit sugars from berries separately from cane sugar or honey so your Added Sugars %DV is accurate.",
      },
      {
        h2: "Exact 1 Tablespoon (20g) Serving Size & Descending Ingredients",
        body: "Pre-loaded with the standard 20g preserve serving size, the studio automatically orders strawberries, cane sugar, lemon juice, and fruit pectin from heaviest to lightest.",
      },
      {
        h2: "Switch Seamlessly to EU Fruit-Content & LMIV Tables",
        body: "Selling artisanal confiture in France or Germany? Toggle to EU LMIV mode to output per-100g kJ/kcal Big-7 values ready for Avery L7160 A4 sheets.",
      },
      {
        h2: "Print 300 DPI Jar Stickers Without Smudged Fine Print",
        body: "Export 10-up Avery 5163 or 30-up Avery 5160 sheets at 300 DPI sized for 4 oz, 8 oz, and 12 oz mason jars.",
      },
    ],
    checklist: [
      "Separates natural fruit sugars from Added Sugars accurately.",
      "Standard 1 tbsp (20g) serving size pre-configured.",
      "Ingredients sorted strictly by weight (fruit first).",
      "Flags apple-derived pectin or citrus allergens when required.",
      "Exports to Avery 5163, 5160, or L7160 at 300 DPI.",
    ],
    faqs: [
      {
        q: "How does LabelShelf calculate Added Sugars in fruit jam?",
        a: "Natural sugars inside strawberries or raspberries count only toward Total Sugars, while cane sugar, brown sugar, and honey also increment Added Sugars and %DV.",
      },
      {
        q: "Can I account for moisture evaporation during jam boiling?",
        a: "Yes. Reduce the fruit weight slightly or set total yield servings to reflect your cooked jar net weight.",
      },
      {
        q: "Does this work for sugar-free erythritol or chia jams?",
        a: "Yes. Chia seeds and erythritol are built directly into our nutrition database.",
      },
      {
        q: "Which sheet size fits 8 oz mason jars best?",
        a: "Avery 5163 (4 × 2 in) wraps neatly across the smooth back panel of 8 oz and 12 oz mason jars.",
      },
    ],
  }),

  buildPreset({
    slug: "chocolate-bar-nutrition-label",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "chocolate bar nutrition label maker",
    subKeywords: ["bean to bar FDA label", "cacao butter soy lecithin", "milk tree nut allergens"],
    title: "Chocolate Bar Nutrition Label Maker — Bean-to-Bar FDA & EU PDF",
    metaDescription:
      "Calculate bean-to-bar dark and milk chocolate nutrition facts from cocoa mass, cocoa butter, cane sugar, and milk powder. Auto-bold Milk, Soy & Tree Nuts on 300 DPI Avery sheets.",
    h1: "Chocolate Bar Nutrition Label Maker for Bean-to-Bar Makers",
    subtitle:
      "Compute 70% dark, milk, and inclusion bar macros from cocoa mass, cocoa butter, and nuts with automatic Milk, Soy, and Tree Nut alerts.",
    badgeText: "Bean-to-Bar · Confectionery",
    defaultConfig: {
      productName: "70% Single-Origin Sea Salt Dark Chocolate",
      brandLine: "Cacao & Hearth Confectionery",
      netWeightText: "NET WT 2.5 OZ (70g)",
      batchCode: "BATCH CH-704",
      servingSizeG: 35,
      servingSizeLabel: "1/2 bar (35g)",
      servingsPerContainer: 2,
      items: [
        { ingredientId: "cocoa-mass", grams: 42 },
        { ingredientId: "cane-sugar", grams: 21 },
        { ingredientId: "cocoa-butter", grams: 7 },
        { ingredientId: "sea-salt", grams: 0.6 },
      ],
    },
    sections: [
      {
        h2: "Chocolate Bar Nutrition Label Maker for Craft Chocolatiers",
        body: "Bean-to-bar makers blend precise ratios of roasted cocoa mass, pressed cocoa butter, cane sugar, and inclusions. LabelShelf computes saturated fat, dietary fiber, iron, and added sugars accurately from your exact melanger batch.",
      },
      {
        h2: "Automatic Allergen Detection for Milk, Soy Lecithin & Nut Inclusions",
        body: "Add skimmed milk powder, soy lecithin, hazelnuts, or almonds and LabelShelf immediately updates your US CONTAINS statement or EU bolded allergen list.",
      },
      {
        h2: "Exact 30g–40g Bar Serving Sizes & Dual-Market Export",
        body: "Match the FDA 30g confectionery RACC or 1/2-bar serving rule, then switch to EU LMIV or Japan 食品表示法 when shipping to international chocolate shops.",
      },
      {
        h2: "Clean Back-of-Bar Stickers on Avery 5163 & L7160 Sheets",
        body: "Print 300 DPI sticker sheets sized to seal folded foil-and-paper chocolate bar wrappers cleanly.",
      },
    ],
    checklist: [
      "Accurate cocoa mass & cocoa butter saturated fat calculation.",
      "Separates cocoa fiber and iron micronutrients automatically.",
      "Auto-flags Milk, Soy Lecithin, Almonds, Walnuts, and Hazelnuts.",
      "Descending weight ingredient order matches melanger formula.",
      "300 DPI PDF sheets for paper wrapper back seals.",
    ],
    faqs: [
      {
        q: "Does the database include both 100% cocoa mass and pure cocoa butter?",
        a: "Yes. Both 100% Unsweetened Cocoa Mass and Pure Cocoa Butter are pre-loaded from USDA FoodData Central.",
      },
      {
        q: "What if my dark chocolate is made on shared equipment with milk or nuts?",
        a: "You can include a precautionary statement in the brand/footer note while keeping actual ingredients strictly accurate.",
      },
      {
        q: "Can I generate EU LMIV nutrition tables for European chocolate bars?",
        a: "Yes. Toggle to EU LMIV mode for per-100g kJ/kcal Big-7 formatting.",
      },
      {
        q: "Can I export an SVG for my printed cardstock bar sleeve?",
        a: "Yes. Clean SVG export drops straight into Adobe Illustrator, Affinity Designer, or Inkscape.",
      },
    ],
  }),

  buildPreset({
    slug: "craft-beer-can-nutrition-label",
    category: "food",
    jurisdiction: "eu",
    sheetTemplate: "avery-l7160",
    coreKeyword: "craft beer can nutrition label maker",
    subKeywords: ["TTB serving facts beer", "EU beer energy kJ kcal", "barley gluten allergen"],
    title: "Craft Beer Can Nutrition & Energy Label Maker — EU & TTB 300 DPI PDF",
    metaDescription:
      "Create craft beer, cider, and NA beverage nutrition labels with kJ/kcal energy, carbohydrates, malted barley GLUTEN bolding, and 300 DPI sticker sheets.",
    h1: "Craft Beer Can Nutrition & Energy Label Maker",
    subtitle:
      "Format energy, carbohydrate, and bolded BARLEY MALT (GLUTEN) declarations for craft beer cans, bottles, and non-alcoholic brews.",
    badgeText: "Brewery · Gluten Alert",
    defaultConfig: {
      productName: "Cascade Hopped Amber Ale (0.5% NA)",
      brandLine: "Copper Tun Microbrewery",
      netWeightText: "330 ml e · 11.2 FL OZ",
      batchCode: "CAN LOT B-2612",
      servingSizeG: 330,
      servingSizeLabel: "1 can (330 ml)",
      servingsPerContainer: 1,
      items: [
        { ingredientId: "filtered-water", grams: 295 },
        { ingredientId: "barley-malt", grams: 32 },
        { ingredientId: "hops-pellets", grams: 3 },
      ],
    },
    sections: [
      {
        h2: "Craft Beer Can Nutrition Label Maker for EU & Non-Alcoholic Brews",
        body: "Non-alcoholic beers and EU-distributed craft beverages increasingly require transparent kJ/kcal energy, carbohydrate, and sugar declarations alongside mandatory gluten allergen emphasis.",
      },
      {
        h2: "Automatic Bold Emphasis for Malted Barley & Wheat Gluten",
        body: "Malted barley, wheat, and oats trigger automatic GLUTEN emphasis under EU 1169/2011 and US wheat declarations, keeping taproom cans audit-ready.",
      },
      {
        h2: "Per-100ml & Per-Can (330ml / 355ml / 473ml) Scaling",
        body: "Set your exact can fill volume to calculate single-can calories and carbohydrates for 12 oz, 16 oz, or 330 ml cans.",
      },
      {
        h2: "Export Crisp Vector SVG for Can Sleeve Artwork",
        body: "Download a monochrome vector SVG ready to place directly onto waterproof BOPP can wrap layouts or print Avery sheets for small-run crowlers.",
      },
    ],
    checklist: [
      "Emphasizes MALTED BARLEY (GLUTEN) automatically.",
      "Displays kJ and kcal energy cleanly per 100ml and per can.",
      "Supports 330ml, 355ml (12 oz), and 473ml (16 oz) vessels.",
      "Includes batch/canning date code.",
      "Exports vector SVG for waterproof can-wrap printers.",
    ],
    faqs: [
      {
        q: "Does this flag malted barley as a gluten allergen?",
        a: "Yes. Malted Barley automatically triggers bold GLUTEN emphasis in EU/UK modes.",
      },
      {
        q: "Can I use this for kombucha, hop water, and non-alcoholic beer?",
        a: "Yes. Both FDA 2020 and EU LMIV modes handle non-alcoholic craft beverages cleanly.",
      },
      {
        q: "Can I export an SVG to place on my full-wrap can label?",
        a: "Yes. Clean vector SVG export integrates cleanly into print-house can label templates.",
      },
      {
        q: "Can I print crowler stickers in-house?",
        a: "Yes. Choose Avery 5164 (6-up) or Avery L7160 (21-up A4) for instant taproom crowler sheets.",
      },
    ],
  }),

  buildPreset({
    slug: "dietary-supplement-facts-maker",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "dietary supplement facts label maker",
    subKeywords: ["protein powder nutrition label", "collagen vitamin C panel", "US supplement sticker"],
    title: "Dietary Supplement & Protein Facts Label Maker — 300 DPI PDF",
    metaDescription:
      "Create protein powder, collagen, and botanical supplement labels with exact scoop serving weights, amino/protein %DV, allergen checks, and 300 DPI Avery sticker sheets.",
    h1: "Dietary Supplement & Protein Facts Label Maker",
    subtitle:
      "Calculate scoop-level calories, protein, calcium, iron, and allergens for whey, pea protein, collagen, and matcha blends.",
    badgeText: "Nutrition & Blends",
    defaultConfig: {
      productName: "Pure Grass-Fed Whey & Matcha Blend",
      brandLine: "Botanical Peak Nutrition",
      netWeightText: "NET WT 16 OZ (454g)",
      batchCode: "LOT SUP-2609",
      servingSizeG: 30,
      servingSizeLabel: "1 level scoop (30g)",
      servingsPerContainer: 15,
      items: [
        { ingredientId: "whey-protein-isolate", grams: 380 },
        { ingredientId: "matcha-powder", grams: 45 },
        { ingredientId: "erythritol", grams: 24 },
        { ingredientId: "vitamin-c-ascorbic", grams: 5 },
      ],
    },
    sections: [
      {
        h2: "Dietary Supplement & Protein Facts Label Maker for Small Brands",
        body: "Protein blends, collagen peptides, and superfood powders require exact per-scoop macronutrient and micronutrient declarations. Enter your master blend weights in grams to generate a compliant panel instantly.",
      },
      {
        h2: "Built-In Whey, Pea Protein, Collagen & Matcha Records",
        body: "Formulate dairy-based whey isolate or plant-based pea protein blends using verified USDA records, plus custom ingredient slots for proprietary botanicals or vitamins.",
      },
      {
        h2: "Zero-Error Milk & Soy Allergen Verification",
        body: "Whey isolate automatically triggers a US Milk allergen alert, while pea protein and collagen blends remain cleanly dairy-free unless dairy ingredients are added.",
      },
      {
        h2: "300 DPI Tub & Pouch Sticker Sheets",
        body: "Print 10-up Avery 5163 or 6-up Avery 5164 sheets for sample pouches, or export vector SVGs for full-wrap supplement canisters.",
      },
    ],
    checklist: [
      "Per-scoop serving weight (e.g., 30g) and servings per tub calculated.",
      "Protein, Calcium, Iron, and Potassium %DV computed automatically.",
      "Milk or Soy allergens flagged cleanly when present.",
      "Lot / batch code printed for recall traceability.",
      "Supports vector SVG and 300 DPI Avery sheet PDFs.",
    ],
    faqs: [
      {
        q: "Can I add custom herbal extracts or vitamins not in the database?",
        a: "Yes. Use the Custom Ingredient form inside the workbench to add any botanical or micronutrient with custom values.",
      },
      {
        q: "Does this support both whey and vegan pea protein powders?",
        a: "Yes. Both Whey Protein Isolate and Yellow Pea Protein Isolate are built into the database.",
      },
      {
        q: "Can I print labels for 100g sample pouches?",
        a: "Yes. Avery 5163 (4 × 2 in) fits stand-up sample pouches cleanly.",
      },
      {
        q: "Are my saved supplement formulas private?",
        a: "Yes. Saved formulas are tied strictly to your authenticated account in Cloudflare D1.",
      },
    ],
  }),

  buildPreset({
    slug: "pet-food-guaranteed-analysis-label",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "pet food guaranteed analysis label maker",
    subKeywords: ["dog treat nutrition label", "AAFCO ingredient order", "crude protein fat calculator"],
    title: "Pet Food & Dog Treat Label Maker — Nutrition & Ingredient Order PDF",
    metaDescription:
      "Create handmade dog treat and small-batch pet food labels with crude protein, fat, fiber percentages, descending ingredient lists, and 300 DPI Avery 5163 sticker sheets.",
    h1: "Pet Food & Dog Treat Label Maker",
    subtitle:
      "Calculate protein, fat, fiber, and calorie content per treat from oats, peanut butter, pumpkin, and dehydrated chicken with descending weight order.",
    badgeText: "US AAFCO · Pet Food & Treats",
    defaultConfig: {
      productName: "Peanut & Oat Crunchy Dog Biscuits",
      brandLine: "Bramble Paw Bakery",
      netWeightText: "NET WT 8 OZ (227g)",
      batchCode: "BATCH PT-2610",
      servingSizeG: 15,
      servingSizeLabel: "1 biscuit (15g)",
      servingsPerContainer: 15,
      items: [
        { ingredientId: "rolled-oats", grams: 130 },
        { ingredientId: "roasted-peanuts", grams: 55 },
        { ingredientId: "chicken-meal-pet", grams: 30 },
        { ingredientId: "whole-egg", grams: 25 },
      ],
    },
    sections: [
      {
        h2: "Pet Food & Dog Treat Label Maker for Small-Batch Pet Bakeries",
        body: "State feed regulators and AAFCO guidelines expect dog treat makers to report accurate calorie content (kcal/kg and kcal/treat), protein/fat/fiber percentages, and ingredients sorted strictly by weight.",
      },
      {
        h2: "Real Pet-Safe Ingredients Including Oats, Peanuts & Chicken Protein",
        body: "Use verified nutrition values for rolled oats, dry roasted peanuts, dehydrated chicken protein, salmon, and eggs to compute reliable crude macro percentages before lab testing.",
      },
      {
        h2: "Clear Per-Treat Calories for Responsible Feeding Guides",
        body: "Set your single biscuit weight in grams to display exact kcal per treat right on the pouch.",
      },
      {
        h2: "Print 300 DPI Stand-Up Pouch Stickers on Avery 5163",
        body: "Generate 10-up Avery 5163 or 6-up Avery 5164 sheets at 300 DPI for farmers' market and boutique pet shop bags.",
      },
    ],
    checklist: [
      "Calculates per-100g percentages for protein, fat, and fiber.",
      "Computes exact kcal per treat for feeding instructions.",
      "Sorts ingredients strictly in descending order by weight.",
      "Includes net weight and batch lot code.",
      "Exports 300 DPI Avery 5163 / 5164 pouch stickers.",
    ],
    faqs: [
      {
        q: "How do I read Crude Protein % from the per-100g nutrition output?",
        a: "Grams of protein per 100g equals the exact percentage of protein by weight—same for fat and dietary fiber.",
      },
      {
        q: "Can I add pumpkin puree or sweet potato as custom ingredients?",
        a: "Yes. Add any custom ingredient with its per-100g macros right in the workbench.",
      },
      {
        q: "Does this sort pet treat ingredients by weight automatically?",
        a: "Yes. Every ingredient is automatically ordered from heaviest to lightest.",
      },
      {
        q: "Which sticker sheet works best for dog treat bags?",
        a: "Avery 5163 (4 × 2 in) or Avery 5164 (4 × 3.33 in) fits kraft stand-up treat pouches cleanly.",
      },
    ],
  }),

  buildPreset({
    slug: "spice-blend-jar-label-maker",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5160",
    coreKeyword: "spice blend jar label maker",
    subKeywords: ["BBQ rub nutrition sticker", "seasoning jar Avery 5160", "mustard celery sesame alert"],
    title: "Spice Blend & Seasoning Jar Label Maker — Allergens & Avery 5160 PDF",
    metaDescription:
      "Design spice blend, BBQ rub, and seasoning jar labels with descending ingredient lists, sodium calculation, Mustard/Celery/Sesame allergen alerts, and 300 DPI Avery 5160 sheets.",
    h1: "Spice Blend & Seasoning Jar Label Maker",
    subtitle:
      "Calculate sodium per 1/4 tsp serving, sort spices by weight, and flag Mustard, Celery, or Sesame allergens for compact spice jars.",
    badgeText: "Spices & Rubs",
    defaultConfig: {
      productName: "Smoked Paprika & Mustard BBQ Rub",
      brandLine: "Ember & Mortar Spices",
      netWeightText: "NET WT 3.5 OZ (100g)",
      batchCode: "LOT SP-2605",
      servingSizeG: 2,
      servingSizeLabel: "1/2 tsp (2g)",
      servingsPerContainer: 50,
      items: [
        { ingredientId: "smoked-paprika", grams: 35 },
        { ingredientId: "brown-sugar", grams: 25 },
        { ingredientId: "sea-salt", grams: 18 },
        { ingredientId: "garlic-powder", grams: 10 },
        { ingredientId: "black-pepper", grams: 7 },
        { ingredientId: "mustard-seed", grams: 5 },
      ],
    },
    sections: [
      {
        h2: "Spice Blend Jar Label Maker with Accurate Sodium Calculation",
        body: "Dry rubs and seasoning blends often contain 15%–40% sea salt. LabelShelf computes exact milligrams of sodium per 1/2 teaspoon serving so your Nutrition Facts panel stays accurate.",
      },
      {
        h2: "Mustard, Celery & Sesame Allergen Screening for US & EU",
        body: "Mustard seed and dried celery are mandatory EU-14 allergens, while sesame is a US Big-9 allergen. Our ingredient engine detects all three automatically across jurisdictions.",
      },
      {
        h2: "Compact Typography Designed for 2 oz & 4 oz Glass Spice Jars",
        body: "Narrow spice tins and glass jars require clean hierarchy without overflowing margins. Print 30-up Avery 5160 labels at 300 DPI for crisp wraparound application.",
      },
      {
        h2: "Save Your Entire Spice Line in One Cloud Library",
        body: "Store every rub, curry powder, and dukkah blend in your LabelShelf library to re-print fresh lot codes whenever a new batch is blended.",
      },
    ],
    checklist: [
      "Accurate sodium calculation from fine sea salt percentage.",
      "Sorts spices strictly in descending weight order.",
      "Flags Mustard, Celery, and Sesame across EU and US rules.",
      "Compact layout sized for 2 oz and 4 oz spice jars.",
      "Exports 30-up Avery 5160 PDF at 300 DPI.",
    ],
    faqs: [
      {
        q: "Are single spices exempt from FDA nutrition panels?",
        a: "Plain single spices with negligible nutrients are often exempt, but blended rubs containing salt, sugar, or sesame typically need a compliant nutrition and allergen label.",
      },
      {
        q: "Does it flag mustard seed for European spice labels?",
        a: "Yes. Mustard seed is bolded automatically in EU LMIV and UK modes.",
      },
      {
        q: "Can I adjust serving size down to 1g or 2g?",
        a: "Yes. Serving size supports fractional teaspoons down to 1g.",
      },
      {
        q: "Which Avery sheet fits small spice jars?",
        a: "Avery 5160 (2.625 × 1 in, 30 per sheet) is ideal for standard spice jars and tins.",
      },
    ],
  }),

  buildPreset({
    slug: "essential-oil-clp-bottle-label",
    category: "candle",
    jurisdiction: "clp",
    sheetTemplate: "avery-l7160",
    coreKeyword: "essential oil CLP bottle label maker",
    subKeywords: ["10ml dropper CLP sticker", "flammable GHS02 GHS07", "aromatherapy hazard label"],
    title: "Essential Oil CLP Bottle Label Maker — GHS02/07/09 & 300 DPI PDF",
    metaDescription:
      "Create EU/UK CLP compliant 10ml and 30ml essential oil bottle labels with Flammable (GHS02), Irritant (GHS07), and Environment (GHS09) red diamonds, UFI, and Avery L7160 PDFs.",
    h1: "Essential Oil CLP Bottle Label Maker",
    subtitle:
      "Format compact GHS hazard diamonds, signal words, UFI codes, and H/P statements for 10ml, 30ml, and 50ml amber dropper bottles.",
    badgeText: "Aromatherapy · CLP",
    defaultConfig: {
      productName: "Sweet Orange Pure Essential Oil (Citrus sinensis)",
      brandLine: "Distilleria Botanica",
      netWeightText: "10 ml e · 0.33 fl oz",
      batchCode: "UFI: 8M2X-109Q-300C-P44K",
      servingSizeG: 10,
      servingSizeLabel: "Bottle",
      servingsPerContainer: 1,
      items: [],
      candleWaxType: "100% Cold-Pressed Citrus Sinensis Peel Oil",
      candleBurnHours: "Contains: d-Limonene (CAS 5989-27-5).",
      clpUfiCode: "8M2X-109Q-300C-P44K",
      clpSignalWord: "DANGER",
      clpHazards: ["flammable", "irritant", "environment"],
      clpStatements: [
        "H226: Flammable liquid and vapour.",
        "H315: Causes skin irritation. H317: May cause an allergic skin reaction.",
        "H410: Very toxic to aquatic life with long lasting effects.",
        "P210: Keep away from heat, sparks, open flames and hot surfaces.",
      ],
    },
    sections: [
      {
        h2: "Essential Oil CLP Bottle Label Maker for Aromatherapy Brands",
        body: "Pure essential oils such as sweet orange, tea tree, lavender, and eucalyptus are classified as hazardous mixtures under EU/UK CLP. LabelShelf packs all required red-bordered GHS pictograms and H/P phrases into compact dropper-bottle geometry.",
      },
      {
        h2: "Supports DANGER & WARNING Signal Words with Up to 3 GHS Diamonds",
        body: "Toggle Flammable (GHS02), Exclamation Mark (GHS07), and Aquatic Environment (GHS09) independently based on your supplier's official SDS.",
      },
      {
        h2: "UFI Code & Botanical Latin Name Identification",
        body: "Include the botanical species, CAS/allergen constituents, and 16-character UFI code cleanly alongside net volume.",
      },
      {
        h2: "Print 21-Up Avery L7160 A4 Labels on Oil-Resistant Stock",
        body: "Export 300 DPI Avery L7160 A4 PDFs sized to wrap neatly around 10ml and 30ml amber glass bottles.",
      },
    ],
    checklist: [
      "Red-bordered GHS02, GHS07, and GHS09 pictograms rendered sharply.",
      "Signal word set to DANGER or WARNING per SDS.",
      "Displays UFI code, H-statements, and P-statements.",
      "Includes botanical name and metric volume (10 ml e).",
      "Calibrated for Avery L7160 A4 oil-resistant sticker sheets.",
    ],
    faqs: [
      {
        q: "Do pure 10ml essential oils need CLP hazard labels in Europe?",
        a: "Yes. Essential oils sold for aromatherapy, diffusers, or room scenting fall under EU/UK CLP Regulation 1272/2008.",
      },
      {
        q: "Can I display three red GHS diamonds on one bottle label?",
        a: "Yes. LabelShelf automatically scales 1, 2, or 3 GHS diamonds cleanly side by side.",
      },
      {
        q: "What paper should I print essential oil labels on?",
        a: "Use oil-resistant matte polypropylene or polyester Avery L7160 A4 sheets so essential oil drips never smudge the text.",
      },
      {
        q: "Can I switch signal word between DANGER and WARNING?",
        a: "Yes, use the signal word toggle directly in the Candle & CLP panel.",
      },
    ],
  }),

  buildPreset({
    slug: "skincare-serum-inci-label",
    category: "cosmetics",
    jurisdiction: "inci",
    sheetTemplate: "avery-5160",
    coreKeyword: "skincare serum INCI label maker",
    subKeywords: ["30ml facial oil INCI", "PAO 6M serum sticker", "botanical skincare label"],
    title: "Skincare Serum & Facial Oil INCI Label Maker — PAO & 300 DPI PDF",
    metaDescription:
      "Design 30ml facial serum and botanical oil labels with EU 1223/2009 INCI ingredient declarations, PAO 6M/12M open-jar SVG icon, batch code, and 300 DPI sticker sheets.",
    h1: "Skincare Serum & Facial Oil INCI Label Maker",
    subtitle:
      "Format compact INCI ingredient blocks, 6M/12M PAO jar icons, and batch codes for 15ml and 30ml glass dropper serums.",
    badgeText: "Skincare · INCI",
    defaultConfig: {
      productName: "Rosehip & Squalane Night Facial Serum",
      brandLine: "Solstice Botanicals",
      netWeightText: "e 30 ml / 1.0 fl oz",
      batchCode: "LOT SER-2611",
      servingSizeG: 30,
      servingSizeLabel: "Dropper",
      servingsPerContainer: 1,
      items: [],
      paoMonths: 6,
      cosmeticDirections: "Apply 3–4 drops to clean damp skin each evening. Store away from direct sunlight.",
      inciList: [
        "Squalane",
        "Rosa Canina (Rosehip) Fruit Oil",
        "Simmondsia Chinensis (Jojoba) Seed Oil",
        "Tocopherol",
        "Pelargonium Graveolens Flower Oil",
        "Citronellol*",
        "Geraniol*",
      ],
    },
    sections: [
      {
        h2: "Skincare Serum INCI Label Maker for 15ml & 30ml Dropper Bottles",
        body: "Small serum bottles demand disciplined typography. LabelShelf arranges your product name, standardized INCI list, usage directions, batch code, and PAO jar symbol into a compact, refined block.",
      },
      {
        h2: "6M Short-Shelf-Life PAO Open-Jar Icon for Fresh Botanical Oils",
        body: "Cold-pressed rosehip and vitamin C serums often carry a 6-month Period After Opening. Set PAO to 6M and the vector jar symbol updates immediately.",
      },
      {
        h2: "Built for EU CPSR & US MoCRA Cosmetic Packaging Audits",
        body: "Keep INCI botanicals, Latin binomials, and fragrance allergens properly formatted for safety assessors and retail buyers.",
      },
      {
        h2: "Export Vector SVG or 30-Up Avery 5160 Sheets",
        body: "Print compact 30-up Avery 5160 sheets for small studio runs or export clean SVG files for custom roll-label printing.",
      },
    ],
    checklist: [
      "Standardized INCI names with Latin botanical binomials.",
      "PAO 6M open-jar SVG icon included.",
      "Dual 30 ml / 1.0 fl oz net content declaration.",
      "Batch / lot code for cosmetic GMP traceability.",
      "Compact proportions fit 30ml dropper bottles cleanly.",
    ],
    faqs: [
      {
        q: "Can I include both Latin and common names in parentheses?",
        a: "Yes. Entries like Rosa Canina (Rosehip) Fruit Oil satisfy both EU INCI and US FDA consumer clarity.",
      },
      {
        q: "How do I change PAO from 6M to 12M?",
        a: "Use the PAO months selector in the Cosmetics INCI panel.",
      },
      {
        q: "Does this support waterproof vinyl label printing?",
        a: "Yes. Export a 300 DPI PDF sheet or vector SVG to print on waterproof matte vinyl stock.",
      },
      {
        q: "Can I save multiple serum formulas in my account?",
        a: "Yes. Save each SKU to your LabelShelf library for instant batch-code reprints.",
      },
    ],
  }),

  buildPreset({
    slug: "avery-5160-nutrition-sheet-pdf",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5160",
    coreKeyword: "Avery 5160 nutrition label sheet PDF",
    subKeywords: ["30-up address size food sticker", "2.625 x 1 inch nutrition", "300 DPI US Letter PDF"],
    title: "Avery 5160 (30-Up) Nutrition Label Sheet PDF Generator — 300 DPI",
    metaDescription:
      "Impose FDA nutrition facts, ingredient lists, and allergen stickers onto exact Avery 5160 (30-up, 2.625 × 1 in) US Letter sheets at 300 DPI with zero margin drift.",
    h1: "Avery 5160 (30-Up) Nutrition Label Sheet PDF Generator",
    subtitle:
      "Impose 30 identical compliance labels per US Letter sheet (2.625 × 1 in) with exact 0.5-inch top and 0.1875-inch side margins.",
    badgeText: "Avery 5160 · 30-Up Letter",
    defaultConfig: {
      productName: "Cinnamon Honey Roasted Almonds",
      brandLine: "Pantry Roastery",
      netWeightText: "NET WT 4 OZ (113g)",
      batchCode: "LOT 5160-A",
      servingSizeG: 28,
      servingSizeLabel: "1 oz (28g)",
      servingsPerContainer: 4,
      items: [
        { ingredientId: "raw-almonds", grams: 92 },
        { ingredientId: "raw-honey", grams: 16 },
        { ingredientId: "cinnamon-ceylon", grams: 3 },
        { ingredientId: "sea-salt", grams: 2 },
      ],
    },
    sections: [
      {
        h2: "Avery 5160 Nutrition Label Sheet PDF with Exact Die-Cut Coordinates",
        body: "Standard word-processor templates frequently shift by 2–3 millimeters by row 8. LabelShelf builds your Avery 5160 PDF programmatically in exact PostScript points (189 × 72 pt per cell, 3 columns × 10 rows) so every row aligns.",
      },
      {
        h2: "Ideal for 2 oz–4 oz Sample Pouches, Spice Jars & Favor Tins",
        body: "Print 30 crisp labels on a single US Letter sheet to cut packaging cost per unit for farmers' market samplers and gift tins.",
      },
      {
        h2: "Optional Faint Cut Guides for Plain Sticker Paper",
        body: "Printing on full-sheet uncut sticker paper instead of pre-cut Avery 5160? Toggle cut guides on to slice clean rectangles with a paper trimmer.",
      },
      {
        h2: "Works Across Food, Candle, Soap & Skincare Modes",
        body: "Switch the studio mode at the top while keeping Avery 5160 (30-up) locked as your output sheet format.",
      },
    ],
    checklist: [
      "Exact US Letter dimensions (8.5 × 11 in) with 3 × 10 grid.",
      "0.5 in top margin, 0.1875 in left margin, 0.125 in horizontal pitch.",
      "300 DPI crisp bitmap embedding inside vector PDF.",
      "Print at 100% / Actual Size (no Fit-to-Page scaling).",
      "Compatible with Avery 5160, 8160, and 18160 sheets.",
    ],
    faqs: [
      {
        q: "Does this align with Avery 8160 and 18160 sheets too?",
        a: "Yes. Avery 5160, 8160 (inkjet), and 18160 share identical 2.625 × 1 inch 30-up die-cut geometry.",
      },
      {
        q: "What printer setting should I use so margins stay exact?",
        a: "Always choose Scale: 100% or Actual Size in your PDF viewer—never 'Fit to Printable Area'.",
      },
      {
        q: "Can I use Avery 5160 for candle warning labels too?",
        a: "Yes. Switch the studio tab to Candle Warning while keeping Avery 5160 selected.",
      },
      {
        q: "How many credits does a full 30-up PDF sheet cost?",
        a: "Just 1 credit unlocks the complete unwatermarked 300 DPI 30-up PDF sheet.",
      },
    ],
  }),

  buildPreset({
    slug: "avery-5163-shipping-food-label",
    category: "food",
    jurisdiction: "fda",
    sheetTemplate: "avery-5163",
    coreKeyword: "Avery 5163 food nutrition label sheet",
    subKeywords: ["4 x 2 inch nutrition sticker", "10-up US Letter PDF", "bakery pouch food label"],
    title: "Avery 5163 (10-Up, 4×2 in) Food & Nutrition Label Sheet PDF",
    metaDescription:
      "Create exact 10-up Avery 5163 (4 × 2 inch) food nutrition, ingredient, and allergen sticker sheets in 300 DPI PDF. Built for granola pouches, bread bags, and soap boxes.",
    h1: "Avery 5163 (10-Up) Food & Nutrition Label Sheet Maker",
    subtitle:
      "Generous 4 × 2 inch label cells (2 columns × 5 rows on US Letter) for full FDA Nutrition Facts panels, ingredient lists, and allergens.",
    badgeText: "Avery 5163 · 10-Up Letter",
    defaultConfig: {
      productName: "Artisan Rosemary Sea Salt Focaccia Crisps",
      brandLine: "Hearthstone Bakehouse",
      netWeightText: "NET WT 6 OZ (170g)",
      batchCode: "LOT 5163-B",
      servingSizeG: 30,
      servingSizeLabel: "1 oz (30g)",
      servingsPerContainer: 6,
      items: [
        { ingredientId: "wheat-flour-all-purpose", grams: 115 },
        { ingredientId: "extra-virgin-olive-oil", grams: 24 },
        { ingredientId: "filtered-water", grams: 25 },
        { ingredientId: "sea-salt", grams: 4 },
        { ingredientId: "dry-yeast", grams: 2 },
      ],
    },
    sections: [
      {
        h2: "Why Avery 5163 (4 × 2 in) Is the #1 Sheet for Packaged Food Makers",
        body: "Four inches wide by two inches tall gives every packaged food label breathing room for the full FDA Nutrition Facts table, descending ingredient paragraph, CONTAINS allergen notice, and bakery address line.",
      },
      {
        h2: "Exact 2 × 5 US Letter Geometry in PostScript Points",
        body: "Calibrated to 0.5-inch top margin, 0.156-inch side margins, and 0.188-inch center gutter so row 5 aligns just as accurately as row 1.",
      },
      {
        h2: "Ideal for Stand-Up Pouches, Mason Jars & Soap Boxes",
        body: "Use the same 10-up sheet format across your food pouches, handmade soap boxes, and large 3-wick candle vessels.",
      },
      {
        h2: "Instant 300 DPI PDF Download & Cloud Archiving",
        body: "Export clean 300 DPI sheets immediately and save your formula to reprint whenever inventory runs low.",
      },
    ],
    checklist: [
      "Exact 4 × 2 inch cell size (10 labels per US Letter sheet).",
      "Matches Avery 5163, 8163, and 5263 die-cut sheets.",
      "High-contrast 300 DPI typography for small ingredient lists.",
      "Optional cut guides for full-sheet sticker stock.",
      "Print at 100% Actual Size for zero drift.",
    ],
    faqs: [
      {
        q: "Does this match Avery 8163 inkjet sheets too?",
        a: "Yes. Avery 5163, 8163, and 5263 all use the exact same 2 × 5 (4 × 2 in) layout.",
      },
      {
        q: "Is 4 × 2 inches big enough for full FDA 2020 Nutrition Facts + ingredients?",
        a: "Yes. It is the most popular standard size among cottage food makers and specialty food startups.",
      },
      {
        q: "Can I print Canada bilingual labels on Avery 5163?",
        a: "Yes. Switch jurisdiction to Canada Bilingual while keeping Avery 5163 selected.",
      },
      {
        q: "Are cut lines optional?",
        a: "Yes, toggle cut guides off when printing on pre-die-cut Avery sheets.",
      },
    ],
  }),

  buildPreset({
    slug: "avery-l7160-a4-eu-label-sheet",
    category: "food",
    jurisdiction: "eu",
    sheetTemplate: "avery-l7160",
    coreKeyword: "Avery L7160 A4 EU label sheet PDF",
    subKeywords: ["21-up A4 63.5 x 38.1 mm", "EU LMIV sticker sheet", "CLP A4 print template"],
    title: "Avery L7160 (21-Up A4) EU Nutrition & CLP Label Sheet PDF",
    metaDescription:
      "Generate exact 21-up Avery L7160 A4 (63.5 × 38.1 mm) PDF sheets at 300 DPI for EU LMIV nutrition tables, German BLS labels, UK traffic light panels, and CLP candle warnings.",
    h1: "Avery L7160 (21-Up A4) EU Label Sheet PDF Maker",
    subtitle:
      "Millimeter-accurate 210 × 297 mm A4 imposition (3 × 7 grid, 63.5 × 38.1 mm cells) for European and UK compliance labels.",
    badgeText: "Avery L7160 · 21-Up A4",
    defaultConfig: {
      productName: "Bio Kürbiskern-Cracker",
      brandLine: "Alpenvorrat Manufaktur",
      netWeightText: "180 g e",
      batchCode: "L-7160-EU",
      servingSizeG: 30,
      servingSizeLabel: "30 g",
      servingsPerContainer: 6,
      items: [
        { ingredientId: "whole-wheat-flour", grams: 110 },
        { ingredientId: "pumpkin-seeds", grams: 45 },
        { ingredientId: "extra-virgin-olive-oil", grams: 20 },
        { ingredientId: "sea-salt", grams: 3 },
      ],
    },
    sections: [
      {
        h2: "Avery L7160 A4 EU Label Sheet PDF Calibrated in Millimeters",
        body: "Across Germany, France, Spain, and the UK, Avery L7160 (63.5 × 38.1 mm, 21 labels per A4 page) is the go-to sticker sheet for jars, pouches, and candle bases. LabelShelf computes exact millimeter-to-point coordinates (7.2 mm left, 15.1 mm top, 2.5 mm horizontal gap).",
      },
      {
        h2: "Unified A4 Imposition for LMIV, CLP, INCI & ISO Labels",
        body: "Produce 21-up A4 sheets for EU nutrition tables, red-diamond CLP candle warnings, cosmetics INCI jars, or garment care stickers from the same studio.",
      },
      {
        h2: "Zero US-Letter Scaling Errors on European Printers",
        body: "Unlike US-only tools that export Letter PDFs and shrink awkwardly on A4 trays, LabelShelf generates true 210 × 297 mm A4 documents.",
      },
      {
        h2: "300 DPI Print Sharpness for Small EU Font Minimums",
        body: "EU Regulation 1169/2011 sets strict x-height minimums (1.2 mm / 0.9 mm). Rendering at 300 DPI keeps bolded allergens and Big-7 numbers crisp on desktop laser and inkjet printers.",
      },
    ],
    checklist: [
      "True ISO A4 page size (210 × 297 mm).",
      "Exact 3 × 7 grid (63.5 × 38.1 mm cells, 21 labels per sheet).",
      "Compatible with Avery L7160, J8160, and Zweckform 3475.",
      "300 DPI resolution preserves 1.2 mm minimum EU x-height clarity.",
      "Supports EU LMIV, UK Traffic Light, CLP, and INCI modes.",
    ],
    faqs: [
      {
        q: "Does this fit Avery J8160 inkjet sheets as well?",
        a: "Yes. Avery L7160 (laser) and J8160 (inkjet) share the exact same 63.5 × 38.1 mm 21-up A4 dimensions.",
      },
      {
        q: "Is the PDF page size true A4 (210 × 297 mm)?",
        a: "Yes. Every A4 template is generated in exact ISO A4 dimensions.",
      },
      {
        q: "Can I print EU CLP candle labels on Avery L7160?",
        a: "Yes. Switch the studio tab to Candle / CLP while keeping Avery L7160 selected.",
      },
      {
        q: "How do I avoid printer margin shifts?",
        a: "Set your print dialog to A4 paper and Scale: 100% (Actual Size).",
      },
    ],
  }),

  buildPreset({
    slug: "a-one-28912-japan-label-sheet",
    category: "food",
    jurisdiction: "jp",
    sheetTemplate: "aone-28912",
    coreKeyword: "A-One 28912 Japan label sheet PDF",
    subKeywords: ["エーワン 28912 12面 A4", "食品表示ラベル PDF", "86.4 x 42.3 mm"],
    title: "A-One 28912 (12-Up A4) Japan Food Label Sheet PDF Maker",
    metaDescription:
      "Impose Japan Food Labeling Act (食品表示法) nutrition boxes onto exact A-One 28912 (12-up A4, 86.4 × 42.3 mm) 300 DPI PDF sheets with MEXT data and allergen checks.",
    h1: "A-One 28912 (12-Up A4) Japan Label Sheet PDF Maker",
    subtitle:
      "Calibrated 2 × 6 A4 imposition (86.4 × 42.3 mm) for Japanese 食品表示法 food boxes, baked goods, and craft packaging.",
    badgeText: "A-One 28912 · 12面 A4",
    defaultConfig: {
      productName: "黒ごまきなこサブレ (Black Sesame Cookies)",
      brandLine: "鎌倉パントリー",
      netWeightText: "内容量 120g",
      batchCode: "製造ロット JP-2612",
      servingSizeG: 20,
      servingSizeLabel: "1枚(20g)当たり",
      servingsPerContainer: 6,
      items: [
        { ingredientId: "wheat-flour-all-purpose", grams: 55 },
        { ingredientId: "butter-unsalted", grams: 35 },
        { ingredientId: "cane-sugar", grams: 22 },
        { ingredientId: "sesame-seeds", grams: 12 },
        { ingredientId: "whole-egg", grams: 10 },
      ],
    },
    sections: [
      {
        h2: "A-One 28912 Japan Label Sheet PDF with Exact 86.4 × 42.3 mm Grid",
        body: "A-One 28912 (and compatible 12-up A4 四辺余白付 sheets like 72212 / 31504) is the everyday staple of Japanese bakeries, tea roasters, and craft food makers. LabelShelf aligns 2 columns × 6 rows with exact 18.6 mm side and 21.6 mm top margins.",
      },
      {
        h2: "Full MEXT Nutrition Calculation & 8 Mandatory Allergen Check",
        body: "Calculate 熱量, たんぱく質, 脂質, 炭水化物, and 食塩相当量 automatically while highlighting 特定原材料8品目 (including 小麦, 卵, 乳成分, くるみ) and 推奨20品目 (ごま, 大豆).",
      },
      {
        h2: "Zero CJK Font Garbling in 300 DPI Export",
        body: "Because LabelShelf rasterizes your live Japanese typography onto a 300 DPI canvas before PDF imposition, every kanji and kana character prints identically across macOS, Windows, and iOS.",
      },
      {
        h2: "Instant Export for Farmers' Markets & E-Commerce Gift Boxes",
        body: "Generate a clean 12-up A4 PDF in seconds and print directly onto A-One matte or kraft A4 label paper.",
      },
    ],
    checklist: [
      "Exact A-One 28912 dimensions: 86.4 × 42.3 mm (2 × 6 on A4).",
      "Compatible with A-One 28912, 72212, and 31504 12-up sheets.",
      "Crisp Japanese kanji/kana rendering at 300 DPI.",
      "Auto-sorts 原材料名 by descending weight.",
      "Flags 8 mandatory + 20 recommended Japanese allergens.",
    ],
    faqs: [
      {
        q: "Does this also fit A-One 72212 and 31504 12-up sheets?",
        a: "Yes. Standard Japanese 12-up 四辺余白付 A4 sheets (86.4 × 42.3 mm) share identical margins and pitch.",
      },
      {
        q: "Will Japanese characters render cleanly in the downloaded PDF?",
        a: "Yes. Every label is rendered at 300 DPI so kanji, hiragana, and katakana print razor-sharp with zero missing-glyph boxes.",
      },
      {
        q: "Can I print English export labels on A-One 28912 too?",
        a: "Yes. Switch the jurisdiction to FDA or EU while keeping A-One 28912 as your sheet template.",
      },
      {
        q: "Is 1 credit enough for a full 12-up A4 PDF?",
        a: "Yes. 1 credit unlocks the unwatermarked 12-up 300 DPI PDF sheet.",
      },
    ],
  }),

  buildPreset({
    slug: "allergen-bolding-ingredient-checker",
    category: "food",
    jurisdiction: "eu",
    sheetTemplate: "avery-l7160",
    coreKeyword: "allergen bolding ingredient checker",
    subKeywords: ["US Big-9 EU-14 Japan 28", "descending weight sorter", "food allergen highlighter"],
    title: "Allergen Bolding & Descending Ingredient Checker — US, EU & Japan",
    metaDescription:
      "Automatically sort food ingredients in descending order by weight and bold or flag mandatory allergens across US Big-9, EU-14 LMIV, and Japan 8+20 rules in one click.",
    h1: "Allergen Bolding & Descending Ingredient Checker",
    subtitle:
      "Paste or pick your recipe weights to auto-sort ingredients heaviest-to-lightest and highlight every mandatory US, EU, and Japan allergen.",
    badgeText: "US Big-9 · EU-14 · JP 28",
    defaultConfig: {
      productName: "Sesame Soy Almond Trail Cluster",
      brandLine: "Cross-Border Pantry Lab",
      netWeightText: "NET WT 200g",
      batchCode: "AUDIT-2609",
      servingSizeG: 40,
      servingSizeLabel: "40g",
      servingsPerContainer: 5,
      items: [
        { ingredientId: "rolled-oats", grams: 80 },
        { ingredientId: "raw-almonds", grams: 45 },
        { ingredientId: "walnuts", grams: 30 },
        { ingredientId: "sesame-seeds", grams: 20 },
        { ingredientId: "soy-sauce", grams: 15 },
        { ingredientId: "raw-honey", grams: 25 },
      ],
    },
    sections: [
      {
        h2: "Allergen Bolding Ingredient Checker Across Three Major Jurisdictions",
        body: "Allergen rules diverge sharply across borders: Sesame is mandatory in the US, EU, and Canada; Lupin, Celery, Mustard, and Sulphites are mandatory in the EU/UK; Buckwheat and Walnut sit in Japan's mandatory 8. LabelShelf audits all three simultaneously.",
      },
      {
        h2: "Strict Descending-Weight Ingredient Ordering",
        body: "Every major food authority requires ingredients to be listed from highest weight percentage to lowest. Enter batch weights in any order and LabelShelf resorts the list live with exact percentage shares.",
      },
      {
        h2: "Automatic Bold Uppercase Formatting for EU LMIV & UK Labels",
        body: "Eliminate manual bolding mistakes in design tools. Every allergen-carrying ingredient is emphasized automatically right inside the formatted ingredient block.",
      },
      {
        h2: "Export Audited Ingredient & Nutrition Blocks at 300 DPI",
        body: "Once your allergen check passes, export a print-ready sticker sheet or clean vector SVG straight from the same screen.",
      },
    ],
    checklist: [
      "Audits US Big-9 (Milk, Eggs, Fish, Shellfish, Tree Nuts, Peanuts, Wheat, Soy, Sesame).",
      "Audits EU-14 Annex II allergens including Celery, Mustard, Lupin, Sulphites.",
      "Audits Japan 8 Mandatory (including Walnut & Buckwheat) + 20 Recommended.",
      "Sorts ingredients strictly from highest to lowest batch weight.",
      "Highlights allergens live in the printable label canvas.",
    ],
    faqs: [
      {
        q: "Which allergens are checked automatically?",
        a: "All 9 US FALCPA/FASTER allergens, all 14 EU LMIV Annex II allergens, and Japan's 8 mandatory + 20 recommended allergens.",
      },
      {
        q: "Does the checker sort my ingredients by weight automatically?",
        a: "Yes. Regardless of the order you add ingredients, the output list always sorts from heaviest to lightest.",
      },
      {
        q: "Can I test a recipe across US, EU, and Japan rules at once?",
        a: "Yes. The live allergen audit strip displays US Big-9, EU-14, and Japan allergen detections simultaneously.",
      },
      {
        q: "Is the allergen checker free to use?",
        a: "Yes. Calculating nutrition, sorting ingredients, and running allergen checks are completely free.",
      },
    ],
  }),

  buildPreset({
    slug: "canada-fop-nutrition-symbol-generator",
    category: "food",
    jurisdiction: "ca",
    sheetTemplate: "avery-5163",
    coreKeyword: "Canada FOP nutrition symbol generator 2026",
    subKeywords: ["Health Canada High In symbol maker", "CFIA 15% DV front of package label", "bilingual EN FR High in Élevé en nutrition label"],
    title: "Canada FOP Nutrition Symbol Generator (Jan 2026 CFIA Mandatory)",
    metaDescription: "Check Health Canada's mandatory Jan 1, 2026 Front-of-Package (FOP) ≥15% DV thresholds for Saturated Fat, Sugars & Sodium and generate bilingual EN/FR Nutrition Facts + Avery 5163 PDFs.",
    h1: "Canada FOP Nutrition Symbol & Bilingual Label Generator (2026)",
    subtitle: "Enforced by CFIA since January 1, 2026: calculate Saturated Fat, Sugars & Sodium %DV thresholds (≥15% DV) and build bilingual EN/FR Nutrition Facts labels locally.",
    badgeText: "CA · Mandatory Jan 1, 2026 FOP",
    defaultConfig: {
      productName: "Maple Sea Salt Oat Bites",
      brandLine: "Northern Pantry Kitchen · Toronto, ON",
      netWeightText: "Net 240 g",
      batchCode: "LOT CA-2026-FOP",
      servingSizeG: 40,
      servingSizeLabel: "2 bites (40 g)",
      servingsPerContainer: 6,
      items: [
        { ingredientId: "rolled-oats", grams: 120 },
        { ingredientId: "maple-syrup", grams: 55 },
        { ingredientId: "butter-unsalted", grams: 45 },
        { ingredientId: "sea-salt", grams: 3 },
      ],
    },
    sections: [
      {
        h2: "Health Canada Front-of-Package (FOP) Mandate Effective January 1, 2026",
        body: "As of January 1, 2026, the CFIA actively enforces Health Canada's Front-of-Package nutrition symbol regulations. Prepackaged foods reaching or exceeding 15% Daily Value (or 10% DV for small ≤30g reference amounts) for Saturated Fat, Sugars, or Sodium must display the standardized black-and-white magnifying glass 'High in / Élevé en' symbol.",
      },
      {
        h2: "Bilingual English & French Valeur Nutritive Built In",
        body: "Calculate exact %DV per serving from your recipe weights, detect Canadian Priority Allergens (including Sulphites, Mustard, and Sesame), and export 300 DPI Avery 5163 sticker sheets ready for retail.",
      },
    ],
    checklist: [
      "Audits Saturated Fat, Sugars, and Sodium %DV against Health Canada's 2026 ≥15% DV FOP threshold.",
      "Generates bilingual English & French Nutrition Facts / Valeur nutritive tables.",
      "Flags all Canadian Priority Allergens, Gluten sources, and Sulphites.",
      "Exports 300 DPI Avery 5163 US Letter sheets locally with zero subscription.",
    ],
    faqs: [
      { q: "When did Health Canada's FOP nutrition symbol become mandatory?", a: "The transition period ended December 31, 2025; full CFIA enforcement began on January 1, 2026 for all newly manufactured or imported prepackaged foods." },
      { q: "What triggers the 'High in / Élevé en' magnifying glass symbol?", a: "Reaching or exceeding 15% of the Daily Value per serving for Saturated Fat, Sugars, or Sodium (10% DV for small ≤30g servings; 30% DV for prepackaged main dishes)." },
      { q: "Are any foods exempt from the Canadian FOP symbol?", a: "Yes — single-ingredient meats, raw fruits/vegetables, plain milk, butter, sugar, honey, and certain small packages have conditional exemptions under FDR B.01.350." },
      { q: "Does this generate bilingual English and French panels?", a: "Yes. Switch to Canada Bilingual mode to print Nutrition Facts / Valeur nutritive side-by-side." },
    ],
  }),

  buildPreset({
    slug: "eu-2026-cosmetic-fragrance-allergen-label",
    category: "cosmetics",
    jurisdiction: "inci",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU 2026 cosmetic fragrance allergen INCI label maker",
    subKeywords: ["EU Regulation 2023/1545 80 fragrance allergens", "cosmetic INCI label July 2026 compliance", "leave-on 0.001% rinse-off 0.01% allergen label"],
    title: "EU 2026 Cosmetic Fragrance Allergen INCI Label Maker (Reg. 2023/1545)",
    metaDescription: "Comply with EU Regulation (EU) 2023/1545 mandatory from July 31, 2026 (80+ declarable fragrance allergens). Build descending INCI lists, PAO 12M symbols & A4 Avery L7160 PDFs.",
    h1: "EU 2026 Cosmetic Fragrance Allergen INCI Label Maker",
    subtitle: "Built for Commission Regulation (EU) 2023/1545 (mandatory July 31, 2026 for new EU cosmetics): list descending INCI + expanded fragrance allergens with vector PAO & batch code.",
    badgeText: "EU 2023/1545 · Mandatory July 31, 2026",
    defaultConfig: {
      productName: "Botanical Neroli & Camellia Face Oil",
      brandLine: "Atelier Verveine · EU RP: Paris 75008",
      netWeightText: "30 ml e · 1.0 fl oz",
      batchCode: "LOT EU-2608A",
      servingSizeG: 30,
      servingSizeLabel: "30 ml",
      servingsPerContainer: 1,
      items: [],
      inciList: [
        "Camellia Oleifera Seed Oil",
        "Squalane",
        "Rosa Canina Fruit Oil",
        "Tocopherol",
        "Citrus Aurantium Flower Oil",
        "Linalool",
        "Limonene",
        "Geraniol",
        "Linalyl Acetate",
        "Pinene",
      ],
      paoMonths: 12,
      cosmeticDirections: "Apply 3 drops to clean skin evening & morning. Contains regulated EU 2023/1545 fragrance allergens (>0.001% leave-on).",
    },
    sections: [
      {
        h2: "EU Regulation 2023/1545: From 24 to 80+ Fragrance Allergens (July 31, 2026)",
        body: "Effective July 31, 2026, all new cosmetic products placed on the EU market must declare the expanded list of ~80 fragrance allergens (including Linalyl Acetate, Pinene, Vanillin, Menthol, Camphor, and Citrus peel oils) whenever they exceed 0.001% in leave-on products or 0.01% in rinse-off products.",
      },
      {
        h2: "Clean Descending INCI, Vector PAO Open-Jar Icon & Avery L7160 Export",
        body: "Format your descending INCI ingredient declaration, EU Responsible Person contact line, nominal content 'e' mark, batch code, and 12M PAO vector icon at razor-sharp 300 DPI on A4 Avery L7160 sheets.",
      },
    ],
    checklist: [
      "Supports expanded EU Reg. 2023/1545 fragrance allergen disclosures (>0.001% leave-on / >0.01% rinse-off).",
      "Maintains strict descending INCI order above 1% with PAO open-jar vector icon.",
      "Includes EU Responsible Person (RP) address, nominal volume 'e', and traceable batch code.",
      "Exports 300 DPI waterproof-ready SVG and A4 Avery L7160 PDF sheets.",
    ],
    faqs: [
      { q: "When is the EU 2023/1545 expanded fragrance allergen rule enforced?", a: "Mandatory from July 31, 2026 for all new cosmetic products placed on the EU market; existing products have until July 31, 2028 to sell through." },
      { q: "What are the disclosure thresholds for leave-on vs. rinse-off cosmetics?", a: "0.001% (10 ppm) for leave-on products like serums, creams, and balms; 0.01% (100 ppm) for rinse-off soaps and shampoos." },
      { q: "Does this replace a Cosmetic Product Safety Report (CPSR) or CPNP filing?", a: "No. Obtain exact allergen percentages from your fragrance/essential oil IFRA/allergen certificate and verify your CPSR with a qualified safety assessor." },
      { q: "Can I print tiny dropper-bottle labels clearly?", a: "Yes. Vector SVG and 300 DPI PDF exports keep 5–6 pt INCI typography crisp on 15 ml and 30 ml dropper bottles." },
    ],
  }),

  buildPreset({
    slug: "australia-fsanz-nutrition-panel-maker",
    category: "food",
    jurisdiction: "au",
    sheetTemplate: "avery-l7160",
    coreKeyword: "Australia FSANZ nutrition information panel maker",
    subKeywords: ["FSANZ NIP generator per serving per 100g", "Australia PEAL plain English allergen label", "New Zealand food nutrition label PDF"],
    title: "Australia & NZ FSANZ Nutrition Information Panel Maker (PEAL Allergens)",
    metaDescription: "Generate Australia & New Zealand FSANZ Food Standards Code Nutrition Information Panels (NIP) with Energy in kJ, Per Serving & Per 100g columns, and PEAL bold allergens.",
    h1: "Australia & NZ FSANZ Nutrition Information Panel (NIP) Maker",
    subtitle: "Build Food Standards Australia New Zealand (FSANZ) compliant Nutrition Information Panels showing Energy (kJ), Protein, Fat, Sat Fat, Carbs, Sugars & Sodium per serving and per 100g.",
    badgeText: "AU / NZ · FSANZ & PEAL Allergens",
    defaultConfig: {
      productName: "Macadamia & Davidson Plum Granola",
      brandLine: "Byron Bay Provisions Pty Ltd",
      netWeightText: "Net 400 g",
      batchCode: "BEST BEFORE 12/2027",
      servingSizeG: 45,
      servingSizeLabel: "45 g",
      servingsPerContainer: 8.9,
      items: [
        { ingredientId: "rolled-oats", grams: 240 },
        { ingredientId: "raw-almonds", grams: 70 },
        { ingredientId: "raw-honey", grams: 60 },
        { ingredientId: "extra-virgin-olive-oil", grams: 25 },
      ],
    },
    sections: [
      {
        h2: "FSANZ Schedule 12 Nutrition Information Panel & Mandatory kJ Energy",
        body: "Under the Australia New Zealand Food Standards Code (Standard 1.2.8), prepackaged foods must display a Nutrition Information Panel (NIP) listing Servings per package, Serving size, and dual columns (Quantity per Serving and Quantity per 100g) with Energy declared in kilojoules (kJ).",
      },
      {
        h2: "PEAL Plain English Allergen Labelling & Bold Summary Statement",
        body: "FSANZ Plain English Allergen Labelling (PEAL) requires bolded allergen names inside the descending ingredient list plus a separate bold 'Contains:' summary statement directly underneath.",
      },
    ],
    checklist: [
      "Calculates dual-column Quantity per Serving and Quantity per 100g with mandatory kJ Energy.",
      "Includes all 7 mandatory FSANZ NIP lines: Energy (kJ), Protein, Total Fat, Saturated Fat, Carbs, Sugars, Sodium (mg).",
      "Formats descending ingredient lists with PEAL plain-English allergen emphasis.",
      "Exports 300 DPI A4 sticker sheets and vector SVG locally.",
    ],
    faqs: [
      { q: "Must Australian nutrition panels show kilojoules (kJ)?", a: "Yes. Under FSANZ Standard 1.2.8, Energy must always be stated in kilojoules (kJ); Calories (kcal) may only appear as optional supplementary info." },
      { q: "Does FSANZ use Sodium (mg) or Salt (g)?", a: "FSANZ Nutrition Information Panels report Sodium in milligrams (mg), not Salt in grams." },
      { q: "What is PEAL in Australian food labeling?", a: "Plain English Allergen Labelling (PEAL) mandates clear, standardized bold names (like 'wheat', 'milk', 'almond') in the ingredients and a separate bold 'Contains' statement." },
      { q: "Can I print directly onto A4 sticker sheets?", a: "Yes. Export 300 DPI A4 Avery L7160 or custom-size vector SVG files ready for Australian printers." },
    ],
  }),

  buildPreset({
    slug: "amazon-fba-fnsku-product-label-sheet",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-5160",
    coreKeyword: "Amazon FBA product & Avery 5160 label sheet maker",
    subKeywords: ["Amazon FBA 30-up Avery 5160 label PDF", "FBA food & supplement compliance sticker", "private label product batch & warning sheet"],
    title: "Amazon FBA Product & Compliance Label Sheet Maker (Avery 5160 30-Up)",
    metaDescription: "Generate 30-up Avery 5160 US Letter compliance, nutrition, lot/expiration, and prep warning label sheets at 300 DPI for Amazon FBA grocery, supplement & private-label sellers.",
    h1: "Amazon FBA Product & Compliance Label Sheet Maker (30-Up)",
    subtitle: "Create razor-sharp 300 DPI Avery 5160 (30-up) US Letter sheets for Amazon FBA grocery, supplements, lot/expiration stickers, and private-label packaging compliance.",
    badgeText: "Amazon FBA · Avery 5160 (30-Up)",
    defaultConfig: {
      productName: "Organic Matcha Ceremonial Tin",
      brandLine: "Kyoto Leaf Direct · FBA Lot Ready",
      netWeightText: "Net Wt 3.5 oz (100 g)",
      batchCode: "EXP 12/2027 · LOT FBA-88",
      servingSizeG: 2,
      servingSizeLabel: "1 tsp (2 g)",
      servingsPerContainer: 50,
      items: [
        { ingredientId: "matcha-powder", grams: 100 },
      ],
    },
    sections: [
      {
        h2: "Why Amazon FBA Grocery & Private-Label Sellers Use 30-Up Avery 5160 Sheets",
        body: "Amazon FBA fulfillment centers reject inbound grocery, supplement, and cosmetic shipments missing clear lot/expiration dates, net weight (oz + g), or FDA/EU compliance panels. Printing 30-up Avery 5160 sheets lets small sellers prep 300 units in 10 minutes on any laser or inkjet printer.",
      },
      {
        h2: "Exact 2.625 × 1 Inch US Letter Alignment at 300 DPI",
        body: "Every exported PDF is calibrated to standard 3 × 10 Avery 5160 margins with zero browser scaling drift when printed at 100% Actual Size.",
      },
    ],
    checklist: [
      "Exact 30-up Avery 5160 US Letter (2.625 × 1 in) print geometry at 300 DPI.",
      "Displays clear Expiration / Best-By date, Lot/Batch code, Net Weight (oz + g), and allergens.",
      "Zero browser header/footer distortion — pure pdf-lib vector output.",
      "100% browser-local with instant live preview and one-time credit exports.",
    ],
    faqs: [
      { q: "What sticker paper matches the 30-up FBA template?", a: "Standard Avery 5160 / 8160 / 5260 US Letter 30-up address labels (2.625 × 1 inch)." },
      { q: "How should I print to avoid label alignment drift?", a: "Always set your PDF viewer print scale to '100%' or 'Actual Size' (never 'Fit to Page')." },
      { q: "Can I include Expiration Date and Lot Number on every sticker?", a: "Yes. Enter your MM/DD/YYYY expiration date and batch code in the Batch/Lot field." },
      { q: "Is this suitable for Amazon FBA grocery and supplement prep?", a: "Yes. It pairs FDA Nutrition/Supplement facts and Big-9 allergen statements with crisp lot traceability." },
    ],
  }),

  buildPreset({
    slug: "eu-clp-2026-reed-diffuser-ufi-label",
    category: "candle",
    jurisdiction: "clp",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU CLP 2026 reed diffuser & wax melt UFI label maker",
    subKeywords: ["reed diffuser CLP label GHS02 GHS07", "wax melt CLP hazard label UFI code", "EU CLP 2026 small packaging label A4"],
    title: "EU CLP 2026 Reed Diffuser & Wax Melt UFI Label Maker (A4 PDF)",
    metaDescription: "Build EU/UK CLP Regulation 1272/2008 reed diffuser and wax melt labels with GHS02 Flammable / GHS07 / GHS09 red diamonds, 16-char UFI code, EUH208 sensitizers & A4 Avery L7160 PDF.",
    h1: "EU CLP 2026 Reed Diffuser & Wax Melt UFI Label Maker",
    subtitle: "Generate compliant EU/UK CLP hazard labels for reed diffusers, room sprays, and wax melts with red-bordered GHS pictograms, 16-char UFI code, and H/P statements on A4 sheets.",
    badgeText: "EU / UK CLP 2026 · Diffuser & Wax Melt",
    defaultConfig: {
      productName: "Fig Leaf & Vetiver Reed Diffuser (100 ml)",
      brandLine: "Nordic Scent Lab · EU Supplier +49 30 555019",
      netWeightText: "100 ml e",
      batchCode: "UFI: 8X2M-410P-900K-R74C",
      servingSizeG: 100,
      servingSizeLabel: "100 ml",
      servingsPerContainer: 1,
      items: [],
      candleWaxType: "Augeo Base + 20% Fragrance Oil",
      candleBurnHours: "Diffuser Liquid · Do Not Ignite",
      clpUfiCode: "8X2M-410P-900K-R74C",
      clpSignalWord: "WARNING",
      clpHazards: ["flammable", "irritant", "environment"],
      clpStatements: [
        "H226: Flammable liquid and vapour.",
        "H317: May cause an allergic skin reaction.",
        "H412: Harmful to aquatic life with long lasting effects.",
        "EUH208: Contains Linalool, Limonene, Coumarin. May produce an allergic reaction.",
        "P102: Keep out of reach of children. P210: Keep away from heat/open flames.",
      ],
    },
    sections: [
      {
        h2: "Why Reed Diffusers & Wax Melts Require Strict EU/UK CLP & UFI Labels",
        body: "Unlike pure soy candles at low fragrance loads, reed diffusers (15–25% fragrance in carrier base) frequently trigger GHS02 Flammable, GHS07 Irritant, and GHS09 Aquatic hazard classifications — requiring a mandatory 16-character UFI code registered in the ECHA PCN portal alongside supplier phone and full EU/UK address.",
      },
      {
        h2: "Vector Red-Bordered GHS Diamonds & A4 Avery L7160 Print Precision",
        body: "Print crisp ≥10×10 mm red-framed GHS diamonds, Signal Word, H/P statements, and EUH208 sensitizers onto A4 Avery L7160 sheets ready for 100 ml diffuser bottles and wax melt clamshells.",
      },
    ],
    checklist: [
      "Renders vector red-bordered GHS02 Flammable, GHS07 Irritant, and GHS09 Environment diamonds.",
      "Displays 16-character UFI code (XXXX-XXXX-XXXX-XXXX), Signal Word, and EUH208 sensitizers.",
      "Includes mandatory EU/UK supplier legal name, street address, and telephone number.",
      "Calibrated for A4 Avery L7160 (21-up) and 300 DPI waterproof vinyl label printing.",
    ],
    faqs: [
      { q: "Do reed diffusers need a UFI code in the EU?", a: "Yes — any reed diffuser or wax melt classified for physical or health hazards (such as H226 Flammable or H317 Skin Sensitiser) requires a PCN-submitted 16-character UFI code on the CLP label." },
      { q: "Where do I get the exact H/P statements for my fragrance oil?", a: "Copy them directly from Section 2 of your fragrance supplier's official Safety Data Sheet (SDS) calculated at your exact diffuser/wax base load percentage." },
      { q: "What is the minimum size of GHS pictograms on a 100 ml bottle?", a: "Standard CLP labels require pictograms ≥10×10 mm (and ≥16×16 mm where feasible); small-packaging rules apply below 125 ml." },
      { q: "Can I export vector SVG to send to a commercial sticker printer?", a: "Yes. LabelShelf exports both pure vector SVG and 300 DPI A4 Avery L7160 PDF sheets." },
    ],
  }),

  buildPreset({
    slug: "eu-gpsr-product-safety-label-maker",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU GPSR product safety label maker",
    subKeywords: ["Regulation EU 2023/988 label generator", "EU Responsible Person EURP packaging sticker", "Amazon EU GPSR compliance label"],
    title: "EU GPSR Product Safety Label Maker — Reg. (EU) 2023/988 & EURP SVG",
    metaDescription: "Generate EU General Product Safety Regulation (GPSR 2023/988) labels with Batch/Serial #, Manufacturer, EU Responsible Person (EURP), and 6-language EU safety warnings locally.",
    h1: "EU GPSR Product Safety & EURP Label Maker (Reg. 2023/988)",
    subtitle: "Mandatory for consumer goods sold on Amazon EU, Etsy & Shopify Europe: build traceability labels with Batch/Serial #, Manufacturer, EU Responsible Person (EURP) & 6-language warnings.",
    badgeText: "EU GPSR 2023/988 · Mandatory EU",
    defaultConfig: {
      productName: "Smart Desk Lamp Pro — Model SL-2026",
      brandLine: "EU RP: Apex Compliance GmbH · Berlin, DE",
      netWeightText: "BATCH: EU-2612-084",
      batchCode: "GPSR 2023/988",
      servingSizeG: 100,
      servingSizeLabel: "1 unit",
      servingsPerContainer: 1,
      items: [],
      clpSignalWord: "WARNING",
      clpHazards: ["irritant"],
      clpStatements: ["EU GPSR Art. 9 & Art. 16: Keep out of reach of small children. Follow enclosed safety manual."],
    },
    sections: [
      { h2: "Mandatory EU GPSR (Regulation 2023/988) Labeling for All EU Consumer Goods", body: "Under Regulation (EU) 2023/988, every non-food consumer product placed on the EU market must carry a type/batch/serial identifier, manufacturer postal & electronic contact, an EU Responsible Person (EURP), and localized safety warnings in the destination country's language." },
      { h2: "Instant 6-Language EU Safety Warnings & Print-Ready Vector SVG", body: "Toggle English, German, French, Spanish, Italian, and Polish warning blocks live in the GPSR builder above and download a razor-sharp SVG for your packaging artwork or Avery L7160 A4 sheets." },
    ],
    checklist: [
      "Includes Type / Batch / Serial Number traceability line (GPSR Art. 9).",
      "Highlights EU Responsible Person (EURP) postal address & email (GPSR Art. 16).",
      "Switches safety warnings across 6 EU languages (EN, DE, FR, ES, IT, PL).",
      "Exports vector SVG and 300 DPI A4 sticker sheets locally with zero upload.",
    ],
    faqs: [
      { q: "Who needs an EU GPSR product safety label?", a: "Any brand, Amazon EU, Etsy, or Shopify seller placing non-food consumer products onto the European Union market." },
      { q: "What must be printed on an EU GPSR packaging label?", a: "Product model/batch/serial number, manufacturer name/address/email, EU Responsible Person (EURP) details, and safety warnings in the local EU language." },
      { q: "Can I generate German, French, Spanish, Italian, and Polish GPSR warnings?", a: "Yes — click any of the 6 language buttons in the live GPSR builder above to update and export the SVG instantly." },
      { q: "Does LabelShelf appoint an EU Responsible Person for me?", a: "No. Enter your contracted EU Responsible Person's verified postal and electronic contact details." },
    ],
  }),

  buildPreset({
    slug: "osha-ghs-secondary-container-label",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-5163",
    coreKeyword: "OSHA GHS secondary container label generator",
    subKeywords: ["OSHA 29 CFR 1910.1200 spray bottle label", "HCS 2024 workplace chemical label SVG", "red diamond GHS secondary container sticker"],
    title: "OSHA GHS Secondary Container Label Generator (29 CFR 1910.1200)",
    metaDescription: "Create OSHA HCS 2024 (29 CFR 1910.1200) workplace secondary container & spray bottle labels with DANGER/WARNING banner, red-bordered GHS pictograms & SDS hazard statements.",
    h1: "OSHA GHS Secondary Container Label Generator (HCS 2024)",
    subtitle: "Legally required for workplace spray bottles, drums, and decanted chemicals under OSHA 29 CFR 1910.1200: generate DANGER/WARNING headers, red GHS diamonds & SDS warnings locally.",
    badgeText: "US OSHA · 29 CFR 1910.1200",
    defaultConfig: {
      productName: "Isopropyl Alcohol 70% (IPA)",
      brandLine: "Workplace Secondary Container · CAS 67-63-0",
      netWeightText: "32 fl oz (946 ml)",
      batchCode: "OSHA HCS 2024",
      servingSizeG: 100,
      servingSizeLabel: "Container",
      servingsPerContainer: 1,
      items: [],
      clpSignalWord: "DANGER",
      clpHazards: ["flammable", "irritant"],
      clpStatements: ["H225: Highly flammable liquid and vapor.", "H319: Causes serious eye irritation."],
    },
    sections: [
      { h2: "OSHA 29 CFR 1910.1200 Secondary Container Labeling Rules", body: "Whenever chemicals are transferred from an original manufacturer jug into a spray bottle, bucket, or secondary tank not consumed immediately by one worker, OSHA Hazard Communication Standard (HCS 2024) mandates a clear workplace label showing Product Identifier, Signal Word, GHS pictograms, and hazard warnings." },
      { h2: "Built for Warehouses, Janitorial Teams, Auto Shops, Labs & Commercial Kitchens", body: "Toggle DANGER/WARNING and GHS02 Flame / GHS07 Exclamation / GHS05 Corrosive red diamonds live, then print onto chemical-resistant Avery 5163 (4×2 in) polyester label sheets." },
    ],
    checklist: [
      "Includes bold DANGER (red) or WARNING (amber) OSHA HCS signal header.",
      "Renders red-bordered vector GHS02 Flame, GHS07 Exclamation, and GHS05 Corrosive diamonds.",
      "Displays chemical identifier, CAS #, and SDS Section 2 hazard & precautionary statements.",
      "Exports crisp vector SVG and 300 DPI Avery 5163 sheets locally.",
    ],
    faqs: [
      { q: "When is an OSHA secondary container label required?", a: "Whenever a hazardous chemical is poured into a secondary bottle or tank and is not under the continuous immediate control of the person who transferred it." },
      { q: "Where do I find the exact Signal Word and H-statements for my chemical?", a: "Copy them directly from Section 2 (Hazard Identification) of your supplier's official Safety Data Sheet (SDS)." },
      { q: "What sticker material should I print OSHA spray-bottle labels on?", a: "Use waterproof, chemical-resistant matte polyester or vinyl Avery 5163 (4 × 2 in) sheets so solvents don't smear the ink." },
      { q: "Is this free to preview and test print?", a: "Yes — preview live and download a free watermarked draft PDF right above with zero signup, or unlock clean 300 DPI Avery 5163 sheets and unwatermarked vector SVG with a one-time credit pack from $19." },
    ],
  }),

  buildPreset({
    slug: "france-epr-triman-packaging-label",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-l7160",
    coreKeyword: "France EPR Triman & Info-Tri packaging label maker",
    subKeywords: ["Loi AGEC Info-Tri sorting label France", "IDU Citeo Refashion Triman packaging block", "France recycling sorting label SVG"],
    title: "France EPR Triman & Info-Tri Packaging Label Maker (Loi AGEC)",
    metaDescription: "Build France AGEC Law EPR Triman & Info-Tri sorting blocks with your producer IDU (Citeo/Refashion), packaging/textile/paper streams, and downloadable vector SVG.",
    h1: "France EPR Triman & Info-Tri Packaging Label Maker (Loi AGEC)",
    subtitle: "Required on household consumer packaging, textiles, and paper sold in France under Loi AGEC: format Info-Tri sorting instructions, FR badge & your producer IDU locally.",
    badgeText: "FR · Loi AGEC EPR Triman",
    defaultConfig: {
      productName: "Packaging Info-Tri Block (FR)",
      brandLine: "IDU CITEO: FR248910_01ABCD",
      netWeightText: "Loi AGEC Art. L541-9-3",
      batchCode: "EPR-FR-2026",
      servingSizeG: 100,
      servingSizeLabel: "Pack",
      servingsPerContainer: 1,
      items: [],
      clpSignalWord: "WARNING",
      clpHazards: ["environment"],
      clpStatements: ["PENSEZ AU TRI ! Consigne pouvant varier localement : www.consignesdetri.fr"],
    },
    sections: [
      { h2: "France Loi AGEC Mandatory Triman & Info-Tri Sorting Rules", body: "Under France's Anti-Waste Law (Loi AGEC), household packaging, apparel/textiles, and paper inserts sold to French consumers (including via Amazon.fr and Shopify) must display Triman + Info-Tri sorting guidance and be backed by a valid French EPR Unique Identifier (IDU)." },
      { h2: "Fast Stream Switching for Packaging, Textiles & Paper", body: "Switch between Emballage, Textile (Refashion), and Papier streams in one click, insert your registered IDU, and download a clean vector SVG layout." },
    ],
    checklist: [
      "Formats French 'PENSEZ AU TRI !' Info-Tri block with FR country code and sorting stream.",
      "Includes Producer Unique Identifier (IDU) line for Citeo, Léko, or Refashion traceability.",
      "Supports Emballage, Textile, and Papier waste streams.",
      "Exports clean vector SVG ready to pair with official PRO Triman vector assets.",
    ],
    faqs: [
      { q: "Do cross-border e-commerce sellers shipping to France need EPR Triman?", a: "Yes. Any business selling packaged consumer goods to French end-consumers must register for French EPR (obtaining an IDU) and display Info-Tri / Triman sorting labels." },
      { q: "Where do I obtain my official French IDU number?", a: "Register with an accredited French Producer Responsibility Organization (PRO) such as Citeo, Léko, or Refashion." },
      { q: "Can I use this for Amazon.fr and Etsy France shipments?", a: "Yes — it formats clean sorting blocks ready for box stickers or packaging inserts." },
      { q: "Should I verify exact Triman dimensions with my PRO?", a: "Yes, always confirm final Triman pictogram dimensions against your PRO's official graphic charter." },
    ],
  }),

  buildPreset({
    slug: "eu-ce-ukca-compliance-product-label",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU CE & UKCA product compliance nameplate maker",
    subKeywords: ["CE marking UKCA WEEE rating plate SVG", "electronics compliance label generator", "product conformity sticker A4 PDF"],
    title: "EU CE & UKCA Product Compliance Nameplate Maker (WEEE SVG/PDF)",
    metaDescription: "Design clean EU CE, UK UKCA, and WEEE product rating nameplates with model number, electrical ratings, manufacturer address & origin in downloadable vector SVG and 300 DPI PDF.",
    h1: "EU CE & UKCA Product Compliance Nameplate Maker (WEEE)",
    subtitle: "Format clean product conformity rating plates carrying Model #, technical ratings, Manufacturer/Origin, and toggleable CE, UKCA & WEEE notices in vector SVG & 300 DPI PDF.",
    badgeText: "EU CE · UK UKCA · WEEE",
    defaultConfig: {
      productName: "Model NRD-400W · 220-240V~ 50/60Hz",
      brandLine: "Nordic Electronics GmbH · Berlin, DE",
      netWeightText: "CE · UKCA · WEEE",
      batchCode: "LOT 2026-CE01",
      servingSizeG: 100,
      servingSizeLabel: "Unit",
      servingsPerContainer: 1,
      items: [],
      clpSignalWord: "WARNING",
      clpHazards: ["irritant"],
      clpStatements: ["Affix CE / UKCA conformity marks only after completing Declaration of Conformity (DoC) testing."],
    },
    sections: [
      { h2: "EU CE & UK UKCA Rating Nameplate Essentials for Hardware & Consumer Goods", body: "Products sold in the EEA and Great Britain require a durable rating plate showing Model/Type, electrical or safety ratings, Manufacturer identity, and applicable conformity marks (CE, UKCA, WEEE) backed by a signed Declaration of Conformity." },
      { h2: "Toggle CE, UKCA & WEEE Blocks and Export Print-Ready Vector SVG", body: "Customize your nameplate text live above, toggle CE/UKCA/WEEE blocks, and download an infinitely scalable vector SVG for laser-etched plates or waterproof BOPP stickers." },
    ],
    checklist: [
      "Toggleable CE, UKCA, and WEEE 2012/19/EU compliance blocks.",
      "Displays Model #, voltage/wattage technical rating, manufacturer address, and Country of Origin.",
      "Pure vector SVG scales cleanly for tiny hardware housings or A4 Avery L7160 sheets.",
      "100% browser-local with zero product-spec server uploads.",
    ],
    faqs: [
      { q: "Can I affix a CE or UKCA mark without laboratory testing?", a: "No. You must complete applicable conformity assessments, compile a Technical File, and sign an EU/UK Declaration of Conformity before applying CE or UKCA marks." },
      { q: "What is the minimum height for a CE mark on a product?", a: "EU law generally requires the CE marking to be at least 5 mm tall unless product dimensions make that impossible." },
      { q: "Does the nameplate support WEEE disposal notices?", a: "Yes — toggle the WEEE block in the live builder above." },
      { q: "What file format is best for industrial silver polyester rating stickers?", a: "Export the pure vector SVG above so thermal-transfer or commercial printers render razor-sharp micro-text." },
    ],
  }),

  buildPreset({
    slug: "italy-conai-environmental-packaging-label",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-l7160",
    coreKeyword: "Italy CONAI environmental packaging label generator",
    subKeywords: ["PAP 21 LDPE 4 GL 70 Italy label", "etichettatura ambientale imballaggi D.Lgs 116/2020", "Amazon Italy CONAI recycling sticker SVG"],
    title: "Italy CONAI Environmental Packaging Label Maker (PAP 21 / LDPE 4 / GL 70)",
    metaDescription: "Generate mandatory Italy CONAI environmental packaging labels (Legislative Decree 116/2020) with Decision 97/129/EC codes (PAP 21, LDPE 4, GL 70, PET 1, ALU 41) & Italian sorting instructions in SVG/PDF.",
    h1: "Italy CONAI Environmental Packaging Label Generator (D.Lgs. 116/2020)",
    subtitle: "Build mandatory Italian recycling code blocks (PAP 21, PAP 20, LDPE 4, PP 5, PET 1, GL 70, ALU 41) with Raccolta Differenziata streams and municipal verification notice for Amazon.it & EU retail.",
    badgeText: "IT · CONAI Mandatory Law (D.Lgs. 116/2020)",
    defaultConfig: {
      productName: "CONAI Environmental Packaging Block",
      brandLine: "Verifica le disposizioni del tuo Comune",
      netWeightText: "PAP 21 · LDPE 4 · GL 70",
      batchCode: "IT-CONAI-2026",
      servingSizeG: 100,
      servingSizeLabel: "Pack",
      servingsPerContainer: 1,
      items: [],
      clpSignalWord: "WARNING",
      clpHazards: ["environment"],
      clpStatements: ["RACCOLTA DIFFERENZIATA · Verifica le disposizioni del tuo Comune."],
    },
    sections: [
      {
        h2: "Mandatory Italy CONAI Environmental Labelling (Legislative Decree 116/2020)",
        body: "All consumer and B2B packaging placed on the Italian market—including Amazon.it FBA, Shopify, and retail shipments—must display alphanumeric material identification codes under EU Decision 97/129/EC (e.g., PAP 21 for folding cartons, LDPE 4 for polybags, GL 70 for clear glass) plus Italian sorting instructions.",
      },
      {
        h2: "Multi-Component Packaging Matrix & Instant Vector SVG Export",
        body: "Toggle up to four packaging components (box, inner bag, bottle/jar, cap, tin) simultaneously in the live builder above. Each code automatically pairs with its Italian municipal collection stream (Carta, Plastica, Vetro, Metalli) and mandatory 'Verifica le disposizioni del tuo Comune' notice.",
      },
    ],
    checklist: [
      "Includes official EU Decision 97/129/EC alphanumeric codes (PAP 20/21, LDPE 4, PET 1, PP 5, GL 70, ALU 41, FE 40).",
      "Pairs every material component with its Italian Raccolta Differenziata collection stream.",
      "Displays the CONAI-recommended 'Verifica le disposizioni del tuo Comune' guidance line.",
      "Exports crisp vector SVG ready for box artwork, polybag stickers, or Avery L7160 A4 sheets.",
    ],
    faqs: [
      { q: "Is Italy CONAI environmental packaging labelling mandatory for cross-border sellers?", a: "Yes. Under Legislative Decree 116/2020 (effective since Jan 1, 2023 and actively enforced), every packaged product sold to Italian consumers—including cross-border e-commerce and Amazon.it FBA—must carry Decision 97/129/EC material codes and sorting guidance." },
      { q: "What is the difference between PAP 20 and PAP 21?", a: "PAP 20 identifies corrugated cardboard shipping boxes, while PAP 21 identifies non-corrugated paperboard folding cartons and inserts." },
      { q: "Can I include multiple packaging materials on one sticker?", a: "Yes. Toggle up to 4 components (e.g., Astuccio PAP 21 + Sacchetto LDPE 4 + Flacone GL 70 + Tappo PP 5) in the live CONAI builder above." },
      { q: "Does this work alongside French Triman and EU GPSR labels?", a: "Yes. Many EU sellers combine Italy CONAI, France Triman, and EU GPSR stickers on a single multilingual compliance panel." },
    ],
  }),

  buildPreset({
    slug: "eu-ppwr-dpp-digital-product-passport-label",
    category: "compliance",
    jurisdiction: "compliance",
    sheetTemplate: "avery-l7160",
    coreKeyword: "EU PPWR & Digital Product Passport DPP QR label generator",
    subKeywords: ["EU ESPR Digital Product Passport QR code", "EU PPWR Regulation 2025/40 packaging label", "GS1 Digital Link DPP sticker SVG"],
    title: "EU PPWR (2025/40) & ESPR Digital Product Passport (DPP) QR Label Maker",
    metaDescription: "Generate scannable GS1 Digital Link QR labels for the EU ESPR Digital Product Passport (batteries 2027, textiles, electronics) and EU PPWR Reg. 2025/40 packaging compliance in vector SVG.",
    h1: "EU PPWR (2025/40) & Digital Product Passport (DPP) QR Label Maker",
    subtitle: "Create print-ready GS1 Digital Link QR code labels for EU ESPR Digital Product Passports (batteries mandatory Feb 2027, textiles & electronics rollout) and EU PPWR (applicable Aug 12, 2026).",
    badgeText: "EU PPWR 2026 · ESPR DPP QR 2027",
    defaultConfig: {
      productName: "EU Digital Product Passport (DPP)",
      brandLine: "GS1 Digital Link · EU ESPR / PPWR",
      netWeightText: "GTIN-14 · DPP QR",
      batchCode: "DPP-2026-EU01",
      servingSizeG: 100,
      servingSizeLabel: "Unit",
      servingsPerContainer: 1,
      items: [],
      clpSignalWord: "WARNING",
      clpHazards: ["environment"],
      clpStatements: ["Scan QR for EU Digital Product Passport (ESPR Reg. 2024/1781) & PPWR packaging sorting data."],
    },
    sections: [
      {
        h2: "EU PPWR (Reg. 2025/40) & ESPR Digital Product Passport Timeline",
        body: "The EU Packaging and Packaging Waste Regulation (PPWR, Regulation 2025/40) applies from August 12, 2026, introducing strict recyclability, recycled-content, and harmonized sorting rules. In parallel, EU Battery Regulation 2023/1542 requires Digital Product Passport (DPP) QR codes from February 18, 2027, followed by ESPR (Reg. 2024/1781) product groups including textiles and electronics.",
      },
      {
        h2: "Real Scannable GS1 Digital Link QR Code Embedded in Vector SVG",
        body: "Enter your 14-digit GTIN and batch/serial number above to build an ISO/IEC 18004 scannable GS1 Digital Link URI (https://id.gs1.org/01/{GTIN}/21/{Serial}) or custom DPP resolver URL, paired with your PPWR packaging material code and recycled content disclosure.",
      },
    ],
    checklist: [
      "Encodes a real, scannable ISO/IEC 18004 QR code pointing to your GS1 Digital Link or custom DPP passport URL.",
      "Displays GTIN-14, Batch/Serial identifier, ESPR product category, and PPWR recycled-content percentage.",
      "Supports Battery Passport (Feb 2027), Apparel/Textiles (ESPR), Consumer Electronics, and PPWR Packaging.",
      "Pure vector SVG downloads locally with zero server uploads or tracking redirects.",
    ],
    faqs: [
      { q: "When does the EU PPWR (Regulation 2025/40) start applying?", a: "Regulation (EU) 2025/40 on Packaging and Packaging Waste enters general application on August 12, 2026, with harmonized EU sorting labels phasing in from 2028." },
      { q: "When are EU Digital Product Passport (DPP) QR codes mandatory?", a: "EV, LMT, and industrial batteries (>2 kWh) require a scannable Battery Passport QR code from February 18, 2027; ESPR delegated acts for textiles, iron/steel, and electronics roll out across 2026–2029." },
      { q: "Does the generated QR code actually scan on smartphones?", a: "Yes. LabelShelf encodes a genuine ISO/IEC 18004 Error-Correction Level M QR matrix directly into the SVG with no third-party redirector." },
      { q: "Can I use my own domain instead of id.gs1.org?", a: "Yes — enter any custom HTTPS Digital Product Passport resolver URL in the DPP URL field above." },
    ],
  }),
];

export const PRESET_BY_SLUG: Record<string, LabelPreset> = Object.fromEntries(
  LABEL_PRESETS.map((p) => [p.slug, p])
);

export function getPresetBySlug(slug: string): LabelPreset | undefined {
  return PRESET_BY_SLUG[slug];
}

export function getRelatedPresets(slug: string, count = 4): LabelPreset[] {
  const current = PRESET_BY_SLUG[slug];
  if (!current) return LABEL_PRESETS.slice(0, count);
  const sameCategory = LABEL_PRESETS.filter(
    (p) => p.slug !== slug && p.category === current.category
  );
  const others = LABEL_PRESETS.filter(
    (p) => p.slug !== slug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
