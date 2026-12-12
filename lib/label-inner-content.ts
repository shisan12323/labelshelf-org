import type { LabelPreset } from "@/lib/label-presets";
import { DEDICATED_COMPLIANCE_SLUGS } from "@/lib/dedicated-compliance-slugs";

export interface LabelRichContent {
  layoutVariant: 0 | 1 | 2 | 3 | 4;
  coreKeyword: string;
  subPhrase: string;
  longtailPhrase: string;
  scenePhrase: string;
  trustBadges: [string, string, string, string];
  whyHeading: string;
  whyLead: string;
  whyParagraphs: [string, string];
  specTitle: string;
  specMetrics: Array<{ label: string; value: string }>;
  visualsHeading: string;
  visualsIntro: string;
  visuals: Array<{ src: string; title: string; caption: string; alt: string }>;
  stepsHeading: string;
  steps: Array<{ num: string; title: string; detail: string }>;
  capabilitiesHeading: string;
  capabilities: [string, string, string, string, string, string];
  scopeHeading: string;
  inScopeTitle: string;
  inScope: [string, string, string, string];
  outScopeTitle: string;
  outScope: [string, string, string, string];
  personasHeading: string;
  personas: Array<{ role: string; badge: string; scenario: string; outcome: string; takeaway: string }>;
  reviewsHeading: string;
  reviews: Array<{ author: string; role: string; context: string; quote: string }>;
  pricingHeading: string;
  pricingSub: string;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  noticeHeading: string;
  noticeBody: string;
}

const CAT_PROFILES: Record<
  LabelPreset["category"],
  {
    subPhrase: string;
    longtailPhrase: string;
    scenePhrase: string;
    personas: Array<{ role: string; badge: string; scenario: string; outcome: string; takeaway: string }>;
    reviews: Array<{ author: string; role: string; context: string; quote: string }>;
    boundaries: [string, string, string, string];
  }
> = {
  food: {
    subPhrase: "USDA / BLS 4.0 / MEXT Nutrition Calculation & Allergen Bolding",
    longtailPhrase: "300 DPI Avery & A-One Compliance Sticker Sheets",
    scenePhrase: "Cottage Bakeries, Specialty Pantries & Small-Batch Food Makers",
    personas: [
      {
        role: "Cottage Bakery & Granola Founder",
        badge: "FDA 2020 & Allergens",
        scenario: "Prepares four seasonal granola SKUs for local farm shops and farmers markets without spending $1,500 on a commercial food lab.",
        outcome: "Pastes each kitchen recipe into AI Smart Mode, checks FDA Low Sugar / Source of Fiber thresholds, and prints Avery 5163 300 DPI sheets at home.",
        takeaway: "Gets retail-ready compliance stickers onto every jar the same afternoon.",
      },
      {
        role: "German Feinkost & Jam Producer",
        badge: "EU LMIV 1169/2011 · BLS 4.0",
        scenario: "Needs Big-7 Nährwerttabelle per 100g calculated from German BLS 4.0 data with EU-14 allergens automatically capitalized in the ingredient list.",
        outcome: "Computes kJ/kcal and salt from exact gram weights and exports an EU A4 Avery L7160 21-up PDF sheet.",
        takeaway: "Eliminates manual Excel conversion errors when adjusting fruit or nut ratios.",
      },
      {
        role: "Japanese Patisserie & Tea Brand",
        badge: "食品表示法 · MEXT",
        scenario: "Packages matcha financiers and honey jars for department-store pop-ups requiring Japanese 栄養成分表示 and mandatory allergen declarations.",
        outcome: "Switches jurisdiction to Japan MEXT, verifies descending ingredient order, and exports A-One 28912 A4 sticker PDFs.",
        takeaway: "Turns complex food-labeling rules into a repeatable 3-minute batch workflow.",
      },
    ],
    reviews: [
      {
        author: "Hannah S.",
        role: "Founder, Hearth & Crumb Bakery",
        context: "FDA 2020 Nutrition Facts + Avery 5163",
        quote: "Pasting my notes app recipe into AI Smart Mode converted cups and eggs into grams instantly and caught walnut allergen bolding automatically.",
      },
      {
        author: "Matthias W.",
        role: "Artisan Jam Maker, Bavaria",
        context: "German BLS 4.0 & Avery L7160 A4",
        quote: "Finally a modern replacement for old German recipe calculators — clean kJ/kcal math and the 21-up A4 PDF lined up with our L7160 stickers on the first print.",
      },
      {
        author: "Aoi T.",
        role: "Specialty Confectionery, Kyoto",
        context: "Japan Food Labeling Act + A-One 28912",
        quote: "Having MEXT nutrient math, Japanese allergen flags, and A-One 28912 imposition in one browser tab saved our pop-up launch.",
      },
    ],
    boundaries: [
      "Calculates theoretical nutrition from official USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT reference tables — does not replace laboratory bomb-calorimetry testing when cooking loss or fermentation drastically alters moisture.",
      "Does not issue GS1 / UPC / EAN retail barcodes or register products with national food safety agencies.",
      "Legal claim compliance checks (Low Sugar, High Protein) provide regulatory guidance; always confirm final packaging claims with a local food labeling consultant before large commercial runs.",
      "Custom proprietary spice blends or third-party glazes should have their supplier spec-sheet values entered manually in Classic Mode.",
    ],
  },
  candle: {
    subPhrase: "ASTM F2417 & EU CLP 1272/2008 Candle Warning Labels",
    longtailPhrase: "300 DPI Jar Bottom Safety & Hazard Sticker Sheets",
    scenePhrase: "Soy Wax Candle Makers, Apothecary Studios & Home Fragrance Brands",
    personas: [
      {
        role: "Independent Soy Candle Maker",
        badge: "US ASTM F2417 Bottom Labels",
        scenario: "Ships hand-poured 8oz amber jars via Etsy and wholesale boutiques requiring clear burn-safety pictograms and wick-trim warnings on jar bases.",
        outcome: "Configures wax type, burn hours, and mandatory safety bullets once, then prints crisp 300 DPI Avery 5160 / 5163 sticker sheets.",
        takeaway: "Meets retail wholesale insurance requirements without hiring a packaging agency.",
      },
      {
        role: "European Fragrance & Wax Melt Studio",
        badge: "EU / UK CLP 1272/2008",
        scenario: "Must display exact CLP signal words (WARNING / DANGER), GHS07/GHS09 hazard diamonds, H/P statements, and UFI codes on every scented tin.",
        outcome: "Selects CLP hazard pictograms and enters the fragrance UFI code in Classic Mode to export razor-sharp A4 Avery L7160 print sheets.",
        takeaway: "Keeps every seasonal scent drop aligned with EU/UK CLP visibility rules.",
      },
      {
        role: "Boutique Gift Box Curator",
        badge: "Multi-SKU Batch Printing",
        scenario: "Prints small runs of 20–50 warning labels per scent batch without paying minimum-order fees at commercial roll printers.",
        outcome: "Saves each fragrance SKU in the LabelShelf Cloud Library and re-exports multi-up sheets whenever inventory runs low.",
        takeaway: "Cuts label waste on limited-edition holiday collections.",
      },
    ],
    reviews: [
      {
        author: "Lauren D.",
        role: "Owner, Cedar & Ember Candles",
        context: "ASTM F2417 + Avery 5160",
        quote: "Crisp 300 DPI warning icons that stay readable even on 2-inch jar bottoms. Zero subscription fees made it a no-brainer.",
      },
      {
        author: "Sophie B.",
        role: "Wax Melt Brand, Bristol",
        context: "UK/EU CLP Hazard & UFI",
        quote: "Clean red-bordered GHS diamonds and tidy H/P statement wrapping — printed straight onto our A4 matte sticker paper.",
      },
      {
        author: "Felix H.",
        role: "Home Fragrance Studio, Cologne",
        context: "Avery L7160 A4 Imposition",
        quote: "Saved us hours of aligning vector diamonds in Canva. Every sheet cut aligns accurately.",
      },
    ],
    boundaries: [
      "Formats ASTM F2417 and EU/UK CLP label artwork from the hazard pictograms, UFI code, and H/P statements you select; does not parse proprietary fragrance SDS sheets automatically into PCN portal submissions.",
      "Always verify fragrance oil percentage thresholds against your supplier's Safety Data Sheet (SDS) before choosing GHS02/GHS07/GHS09 pictograms.",
      "Does not register UFI codes with the ECHA Poison Centres portal.",
      "Use heat-resistant matte polyester or vinyl sticker stock for candle jar bases.",
    ],
  },
  cosmetics: {
    subPhrase: "EU 1223/2009 & US FDA Cosmetics INCI Labeling",
    longtailPhrase: "Cold-Process Soap, Balm & Serum Sticker Sheets",
    scenePhrase: "Artisan Soapmakers, Botanical Skincare & Indie Beauty Studios",
    personas: [
      {
        role: "Cold-Process Artisan Soapmaker",
        badge: "INCI Descending & PAO Jar",
        scenario: "Sells olive-oil and shea-butter bars at boutiques that require exact INCI botanical names, allergens (Linalool/Limonene), batch codes, and net weight.",
        outcome: "Enters descending INCI ingredients, chooses 12M PAO open-jar icon, and prints 300 DPI wrap-around labels on Avery 5163 sheets.",
        takeaway: "Delivers apothecary-clean compliance typography on every bar.",
      },
      {
        role: "Small-Batch Botanical Serum Brand",
        badge: "EU 1223/2009 Ready",
        scenario: "Needs compact, sharp 6pt-legible INCI back labels with usage directions, lot number, and PAO symbol for 30ml dropper bottles.",
        outcome: "Exports crisp vector SVG for roll printers or multi-up A4 Avery L7160 PDFs for in-house sample batches.",
        takeaway: "Maintains uniform cosmetic compliance across an entire skincare line.",
      },
      {
        role: "Indie Bath Salt & Balm Studio",
        badge: "Rapid Seasonal SKUs",
        scenario: "Launches monthly limited-edition essential-oil blends needing fast lot-number and INCI updates.",
        outcome: "Clones saved recipes from the Cloud Library, swaps botanical oils, and exports clean print sheets in two minutes.",
        takeaway: "Removes layout bottlenecks before weekend craft markets.",
      },
    ],
    reviews: [
      {
        author: "Nadia K.",
        role: "Founder, Botanical Soap Atelier",
        context: "INCI + 12M PAO + Avery 5163",
        quote: "The PAO open-jar icon and clean INCI typography look straight out of a boutique European pharmacy.",
      },
      {
        author: "Elena M.",
        role: "Indie Skincare Formulator",
        context: "Vector SVG for Dropper Bottles",
        quote: "Vector SVG output stayed razor sharp at tiny dropper-bottle dimensions where raster tools turned blurry.",
      },
      {
        author: "Rika O.",
        role: "Handmade Balm Studio, Tokyo",
        context: "A-One 28912 A4 Sticker PDF",
        quote: "Easy lot-code edits and exact A-One A4 margins saved us from testing five wasted sticker sheets.",
      },
    ],
    boundaries: [
      "Formats INCI lists, PAO open-jar symbols, batch codes, and directions; does not perform EU Cosmetic Product Safety Reports (CPSR) or CPNP portal notifications.",
      "Formulators must confirm accurate INCI nomenclature and fragrance-allergen thresholds above 0.001% (leave-on) or 0.01% (rinse-off).",
      "Does not make medical or therapeutic claims; cosmetic labels must stay strictly within cosmetic statutory definitions.",
      "Choose waterproof BOPP or coated matte adhesive paper for bathroom and oil-contact containers.",
    ],
  },
  garment: {
    subPhrase: "ISO 3758 International Wash & Fiber Care Labels",
    longtailPhrase: "300 DPI Printable Apparel Care & Satin Tag Artwork",
    scenePhrase: "Independent Clothing Labels, Knitwear Makers & Seamstresses",
    personas: [
      {
        role: "Independent Linen Apparel Designer",
        badge: "ISO 3758 Care Icons",
        scenario: "Prepares woven/printed satin neck and side-seam care tags displaying exact fiber percentages, country of origin, and five international wash symbols.",
        outcome: "Selects 30°C wash, no bleach, no tumble, medium iron, and dry-clean rules to render crisp vector ISO 3758 icons ready for tag printers.",
        takeaway: "Ensures international buyers understand garment care across US, EU, and Japan.",
      },
      {
        role: "Small-Batch Knitwear & Scarf Maker",
        badge: "Hand-Wash & Hang Tags",
        scenario: "Attaches care cards and adhesive fiber-content tags to hand-dyed merino wool and alpaca pieces.",
        outcome: "Exports 300 DPI multi-up Avery 5160 / L7160 sheets for kraft hang-tag stickers in minutes.",
        takeaway: "Protects delicate knitwear from customer wash-damage returns.",
      },
      {
        role: "Custom Merch & Tote Studio",
        badge: "Fiber Content & Lot Compliance",
        scenario: "Adds required fiber composition and Made-In origin declarations for retail boutique wholesale orders.",
        outcome: "Generates clean high-contrast monochrome vector SVG tags ready for screen-printing or heat-transfer vinyl.",
        takeaway: "Meets FTC and EU textile labeling clarity rules cleanly.",
      },
    ],
    reviews: [
      {
        author: "Beatriz F.",
        role: "Founder, Lisbon Linen Studio",
        context: "ISO 3758 Vector SVG Care Tags",
        quote: "Our woven label supplier accepted the vector SVG immediately with zero redraw fees.",
      },
      {
        author: "Chloe R.",
        role: "Knitwear Designer",
        context: "Hand-Wash Care Hang Tag Stickers",
        quote: "Clean icons, crisp fiber percentages, and instant 30-up sticker sheets for our boutique hang tags.",
      },
      {
        author: "Kenji W.",
        role: "Streetwear Brand Ops",
        context: "Multi-SKU Garment Care Archive",
        quote: "Saving each fabric blend in our library makes re-issuing care tags across new drops fast and repeatable.",
      },
    ],
    boundaries: [
      "Generates crisp ISO 3758 care symbol artwork and fiber-content text; does not verify textile fiber-blend lab tests or FTC RN numbers.",
      "Japan JIS L 0001 and US FTC care rules may require supplementary written text alongside symbols for specific fabrics.",
      "Does not manufacture or ship woven polyester/cotton sew-in labels; export the vector SVG to your garment trim vendor.",
      "Test heat-transfer or printable cotton-tape sizing on one sample before bulk printing.",
    ],
  },
};

export function getLabelRichContent(preset: LabelPreset, index: number): LabelRichContent {
  const coreKeyword = preset.h1.split("—")[0].split("(")[0].trim();
  const profile = CAT_PROFILES[preset.category];
  const layoutVariant = (index % 5) as 0 | 1 | 2 | 3 | 4;
  const jurisMap: Record<string, string> = {
    fda: "US FDA 2020 (21 CFR 101)",
    eu: "EU LMIV 1169/2011 (Big-7)",
    jp: "Japan Food Labeling Act (食品表示法)",
    uk: "UK FSA Traffic Light + Natasha's Law",
    ca: "Canada CFIA Bilingual EN/FR",
    astm: "US ASTM F2417 Candle Safety",
    clp: "EU / UK CLP 1272/2008 Hazard",
    inci: "EU 1223/2009 & US FDA INCI",
    iso3758: "ISO 3758 International Care",
  };
  const standardName = jurisMap[preset.jurisdiction] || preset.badgeText;

  const extraFaqs = [
    {
      q: `How does AI Smart Mode convert my written recipe into a ${coreKeyword}?`,
      a: `Paste your raw kitchen notes (including household units like cups, tablespoons, large eggs, or milliliters) into the AI Smart Mode tab. LabelShelf converts every unit into exact gram weights, matches official USDA, German BLS 4.0, and Japan MEXT records, ranks ingredients descending by weight, bolds mandatory allergens, and audits FDA / EU LMIV claim thresholds before letting you fine-tune in Classic Manual Mode.`,
    },
    {
      q: `Which printable sticker sheets work out of the box with ${coreKeyword}?`,
      a: `Every export supports single-label 300 DPI SVG/PNG plus exact multi-up PDF imposition for US Letter Avery 5160 (30-up), Avery 5163 (10-up), Avery 5164 (6-up), European A4 Avery L7160 (21-up), and Japanese A4 A-One 28912 (12-up).`,
    },
  ];

  const allFaqs = [...preset.faqs, ...extraFaqs].slice(0, 6);

  const isDedicated = DEDICATED_COMPLIANCE_SLUGS.has(preset.slug);

  return {
    layoutVariant,
    coreKeyword,
    subPhrase: profile.subPhrase,
    longtailPhrase: profile.longtailPhrase,
    scenePhrase: profile.scenePhrase,
    trustBadges: isDedicated
      ? [
          preset.badgeText,
          "Live Scannable Vector Artwork",
          "300 DPI Avery & Thermal PDF Sheets",
          "One-Time Packs From $19",
        ]
      : [
          standardName,
          "87 Official USDA / BLS 4.0 / MEXT Records",
          "Live Allergen & Claims Audit",
          "300 DPI Avery & A-One PDF Sheets",
        ],
    whyHeading: `Why Small-Batch Makers Choose Our ${coreKeyword} Over Legacy Calculators`,
    whyLead: `Outdated nutrition calculators lock you into cluttered desktop tables, skip mandatory allergen bolding, or charge $99/month subscriptions just to print one batch of stickers. LabelShelf pairs official open nutrition tables with 300 DPI print-sheet imposition.`,
    whyParagraphs: [
      `Built specifically for ${profile.scenePhrase.toLowerCase()}, our ${coreKeyword} engine removes spreadsheet math and formatting guesswork. Whether you paste a plain-language recipe into AI Smart Mode or weigh exact grams in Classic Manual Mode, LabelShelf calculates per-100g and per-serving profiles, sorts ingredients descending by weight, and highlights mandatory allergens automatically.`,
      `When your layout is verified, export directly as vector SVG or multi-up 300 DPI PDF calibrated for Avery 5160, 5163, 5164, European Avery L7160 A4, and Japanese A-One 28912 A4 sticker paper — backed by permanent one-time credit packs.`,
    ],
    specTitle: `${coreKeyword} Print & Regulatory Spec`,
    specMetrics: [
      { label: "Regulatory Standard", value: standardName },
      { label: "Nutrition Database", value: "USDA FDC · BLS 4.0 · MEXT" },
      { label: "Allergen Rules", value: "US Big-9 · EU-14 · JP 8+20" },
      { label: "Print Imposition", value: "300 DPI SVG + Avery / A-One PDF" },
    ],
    visualsHeading: `${coreKeyword} Visual Examples & Print Sheet Blueprints`,
    visualsIntro: `Inspect how this ${coreKeyword} renders mandatory label typography, descending allergen ranking, and exact 300 DPI multi-up sticker sheet margins.`,
    visuals: [
      {
        src: `/img-ls/${preset.slug}/label.webp`,
        title: `${coreKeyword} High-Contrast Specimen`,
        caption: `Print-sharp black-bordered typography calibrated for ${standardName} legibility.`,
        alt: `${coreKeyword} compliance nutrition and product label print specimen`,
      },
      {
        src: `/img-ls/${preset.slug}/allergens.webp`,
        title: `Descending Weight & Allergen Highlighting`,
        caption: `Automatic gram-weight sorting with mandatory US Big-9, EU-14 LMIV, and Japan allergen emphasis.`,
        alt: `${coreKeyword} descending ingredient weight ranking and allergen bolding engine`,
      },
      {
        src: `/img-ls/${preset.slug}/sheet.webp`,
        title: `300 DPI Avery & A-One Sticker Sheet Layout`,
        caption: `Exact US Letter & A4 die-cut imposition for Avery 5160, 5163, 5164, L7160, and A-One 28912.`,
        alt: `${coreKeyword} 300 DPI multi-up sticker sheet PDF imposition layout`,
      },
    ],
    stepsHeading: `How to Create a Compliant ${coreKeyword} in 3 Steps`,
    steps: [
      {
        num: "01",
        title: `Paste Your Recipe in AI Smart Mode or Pick Ingredients`,
        detail: `Paste any kitchen formula (cups, eggs, mL, grams) into AI Smart Mode for automatic unit conversion and claims auditing, or use Classic Manual Mode to search official USDA / BLS 4.0 / MEXT ingredients or Candle/INCI/Care controls.`,
      },
      {
        num: "02",
        title: `Verify Per-100g Math, Allergens & Legal Claims`,
        detail: `Check the live calculated label box, review bolded mandatory allergens, and inspect FDA / EU LMIV threshold indicators (Low Sugar, Source of Protein, Source of Fiber, Low Sodium).`,
      },
      {
        num: "03",
        title: `Export 300 DPI Avery / A-One PDF Sheet or Vector SVG`,
        detail: `Choose your exact sticker sheet template (Avery 5160, 5163, 5164, L7160 A4, or A-One 28912), download your unwatermarked 300 DPI print PDF or SVG, and save the formula to your Cloud Library.`,
      },
    ],
    capabilitiesHeading: `What You Can Calculate & Print with ${profile.subPhrase}`,
    capabilities: [
      `Calculate per-100g, per-serving, kJ/kcal, and FDA 2020 % Daily Values from 87 curated USDA, BLS 4.0, and MEXT records.`,
      `Convert messy kitchen recipes (eggs, cups, tbsp, mL) into exact gram weights via AI Smart Mode.`,
      `Automatically sort ingredients in descending weight order and bold mandatory US Big-9, EU-14, and Japan allergens.`,
      `Audit nutrition claims (Low Sugar, High Protein, Source of Fiber, Low Sodium) against statutory thresholds.`,
      `Switch directly across Food, ASTM/CLP Candle Warnings, Cosmetics/Soap INCI, and ISO 3758 Garment Care labels.`,
      `Export 300 DPI vector SVG and exact multi-up PDF sheets for Avery 5160/5163/5164/L7160 and Japan A-One 28912.`,
    ],
    scopeHeading: `In Scope vs. Honest Boundaries for ${profile.longtailPhrase}`,
    inScopeTitle: `Included in This ${coreKeyword} Studio`,
    inScope: [
      `Pre-loaded ${standardName} layout with instant live SVG rendering on desktop and mobile.`,
      `Dual AI Smart Mode (natural-language recipe parser + claims check) and Classic Manual Mode.`,
      `Built-in USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT reference database.`,
      `Permanent one-time credit packs for unwatermarked 300 DPI print sheets and recipe cloud backups.`,
    ],
    outScopeTitle: `Honest Scope & When You Need Something Else`,
    outScope: profile.boundaries,
    personasHeading: `Who Uses ${profile.scenePhrase} Every Week`,
    personas: profile.personas,
    reviewsHeading: `What Makers & Brands Say About Our ${coreKeyword}`,
    reviews: profile.reviews,
    pricingHeading: `One-Time Credit Packs for ${profile.longtailPhrase} — No Subscriptions`,
    pricingSub: `Calculate nutrition, check allergens, and test layouts for free. Buy a one-time credit pack only when you print clean 300 DPI Avery / A-One PDF sheets or save recipes — credits never expire.`,
    faqHeading: `${coreKeyword} — Frequently Asked Questions`,
    faqs: allFaqs,
    noticeHeading: `Regulatory & Open-Database Attribution Notice`,
    noticeBody: `LabelShelf incorporates official open nutrition values from USDA FoodData Central, German Bundeslebensmittelschlüssel (BLS 4.0, CC BY 4.0), and Japan MEXT Food Composition Tables. Makers remain legally responsible for verifying final packaging compliance, cooking-yield moisture loss, and local food/cosmetic/CLP regulations.`,
  };
}
