import type { LabelPreset } from "@/lib/label-presets";
import { getLabelComplianceProfile } from "@/lib/country-label-compliance";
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
  workflowSpecs: Array<{ role: string; context: string; summary: string }>;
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
    workflowSpecs: Array<{ role: string; context: string; summary: string }>;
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
        outcome: "Enters exact gram weights in the Direct Editor or AI Recipe Parser, checks allergen flags, and prints Avery 5163 300 DPI sheets at home.",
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
    workflowSpecs: [
      {
        role: "Small-Batch Bakery & Pantry Makers",
        context: "FDA 2020 Nutrition Facts + Avery 5163",
        summary: "Converts ingredient weights into descending statements, bolds Big-9 allergens, and aligns 10-up 4×2 in sheets cleanly.",
      },
      {
        role: "EU Specialty Food Producers",
        context: "German BLS 4.0 & Avery L7160 A4",
        summary: "Computes dual kJ/kcal and Na×2.5 salt values per 100g and imposes 21-up A4 sticker sheets with exact millimeter margins.",
      },
      {
        role: "Japan Retail Confectionery Teams",
        context: "Japan Food Labeling Act + A-One 28912",
        summary: "Applies statutory 食塩相当量 (Na×2.54) math, flags 特定原材料8品目 allergens, and formats 12-up A-One A4 print PDFs.",
      },
    ],
    boundaries: [
      "Calculates theoretical nutrition from official USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT reference tables — does not replace laboratory bomb-calorimetry testing when cooking loss or fermentation drastically alters moisture.",
      "Does not issue GS1 / UPC / EAN retail barcodes or register products with national food safety agencies.",
      "Legal claim compliance checks (Low Sugar, High Protein) provide regulatory guidance; always confirm final packaging claims with a local food labeling consultant before large commercial runs.",
      "Custom proprietary spice blends or third-party glazes should have their supplier spec-sheet values entered manually in the Direct Label Editor.",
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
        outcome: "Selects CLP hazard pictograms and enters the fragrance UFI code in the Direct Editor to export razor-sharp A4 Avery L7160 print sheets.",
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
    workflowSpecs: [
      {
        role: "Artisan Candle Makers",
        context: "ASTM F2417 + Avery 5160",
        summary: "Renders legible flame-safety icons and wick-trim instructions sized cleanly for 2-inch round jar bottoms.",
      },
      {
        role: "UK & EU Wax Melt Studios",
        context: "UK/EU CLP Hazard & UFI",
        summary: "Generates crisp red-bordered GHS diamonds, 16-character UFI lines, and tidy H/P statement wrapping.",
      },
      {
        role: "Home Fragrance Brands",
        context: "Avery L7160 A4 Imposition",
        summary: "Exports 21-up A4 sheets and scalable vector SVGs aligned to matte polyester sticker stock on the first print.",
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
        outcome: "Re-uses saved INCI templates, swaps botanical oils, and exports clean print sheets in two minutes.",
        takeaway: "Removes layout bottlenecks before weekend craft markets.",
      },
    ],
    workflowSpecs: [
      {
        role: "Cold-Process Soap Ateliers",
        context: "INCI + 12M PAO + Avery 5163",
        summary: "Pairs descending INCI declarations with vector open-jar PAO icons and lot traceability for boutique bar wraps.",
      },
      {
        role: "Indie Skincare Formulators",
        context: "Vector SVG for Dropper Bottles",
        summary: "Maintains razor-sharp 5–6 pt micro-typography in pure vector SVG for 15 ml and 30 ml glass vials.",
      },
      {
        role: "Small-Batch Balm Producers",
        context: "A-One 28912 & Avery L7160 Sheets",
        summary: "Aligns waterproof BOPP and coated matte sticker sheets at 300 DPI without browser scaling drift.",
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
    workflowSpecs: [
      {
        role: "Independent Apparel Studios",
        context: "ISO 3758 Vector SVG Care Tags",
        summary: "Outputs press-ready vector care symbol rows ready for woven satin trim vendors without redraw fees.",
      },
      {
        role: "Knitwear & Boutique Designers",
        context: "Hang-Tag & Care Sticker Sheets",
        summary: "Formats fiber percentages, Country of Origin, and wash symbols cleanly onto 30-up and 21-up sheets.",
      },
      {
        role: "Private-Label Clothing Ops",
        context: "Multi-SKU Garment Care Archive",
        summary: "Keeps fabric blend presets and ISO 3758:2023 icon sequences consistent across seasonal collections.",
      },
    ],
    boundaries: [
      "Generates crisp ISO 3758 care symbol artwork and fiber-content text; does not verify textile fiber-blend lab tests or FTC RN numbers.",
      "Japan JIS L 0001 and US FTC care rules may require supplementary written text alongside symbols for specific fabrics.",
      "Does not manufacture or ship woven polyester/cotton sew-in labels; export the vector SVG to your garment trim vendor.",
      "Test heat-transfer or printable cotton-tape sizing on one sample before bulk printing.",
    ],
  },
  compliance: {
    subPhrase: "Statutory Regulatory, Barcode, EPR & Industrial Label Artwork",
    longtailPhrase: "300 DPI Avery 5160 / 5163 / L7160 Sheets & Vector SVG",
    scenePhrase: "Amazon FBA Sellers, EU Importers, Hardware Brands & Warehouse Safety Teams",
    personas: [
      {
        role: "Cross-Border Amazon EU & FBA Seller",
        badge: "FBA / GPSR / EPR Ready",
        scenario: "Needs compliant FNSKU 30-up barcodes, EU Responsible Person (EURP) stickers, France Triman, and Italy CONAI blocks before inbound shipment cutoff.",
        outcome: "Enters exact SKU, IDU, or EURP details in the dedicated compliance builder and exports 300 DPI Avery 5160 / L7160 sheets locally in 60 seconds.",
        takeaway: "Prevents costly warehouse rejections and marketplace listing suspensions without monthly label subscriptions.",
      },
      {
        role: "Hardware, Electronics & Consumer Goods Importer",
        badge: "CE · UKCA · WEEE · EU DPP",
        scenario: "Must affix official geometric CE/UKCA/WEEE nameplates or scannable GS1 Digital Link DPP QR codes across small-batch product runs.",
        outcome: "Toggles required statutory marks or encodes a live GS1 Digital Link QR matrix and exports pure vector SVG for thermal-transfer or box printing.",
        takeaway: "Delivers sharp, distortion-free vector compliance artwork ready for factories and fulfillment centers.",
      },
      {
        role: "Warehouse, Lab & Janitorial Safety Coordinator",
        badge: "OSHA HCS 2024 · 29 CFR 1910.1200",
        scenario: "Decants cleaning solvents and industrial chemicals into workplace spray bottles requiring immediate DANGER/WARNING banners and red GHS diamonds.",
        outcome: "Selects matching SDS Section 2 pictograms and hazard text to print chemical-resistant 10-up Avery 5163 polyester labels on demand.",
        takeaway: "Keeps secondary containers audit-ready without waiting on third-party print vendors.",
      },
    ],
    workflowSpecs: [
      {
        role: "Amazon FBA & EU E-Commerce Sellers",
        context: "ISO 15417 Code 128B · GPSR · Triman · CONAI",
        summary: "Generates scannable FNSKU sheets and mandatory EU packaging/traceability blocks locally with zero server upload.",
      },
      {
        role: "Hardware & Industrial Product Teams",
        context: "CE / UKCA / WEEE · GS1 Digital Link DPP QR",
        summary: "Renders official vector conformity symbols and ISO/IEC 18004 QR matrices that stay crisp at small nameplate sizes.",
      },
      {
        role: "Workplace Safety & Warehouse Managers",
        context: "OSHA 29 CFR 1910.1200 · Avery 5163 10-Up",
        summary: "Formats red-bordered GHS pictograms and SDS Section 2 statements directly onto waterproof 4×2 in sticker sheets.",
      },
    ],
    boundaries: [
      "Formats statutory regulatory artwork, ISO/IEC 15417 barcodes, and ISO/IEC 18004 QR carriers directly from the details you enter; does not act as an EU Responsible Person, PRO, or accredited test lab.",
      "Always verify CE/UKCA Declarations of Conformity, French PRO IDUs, Italian material codes, or SDS Section 2 hazard classifications with your supplier or compliance advisor.",
      "Does not submit registrations to ECHA, CITEO, CONAI, or government safety portals.",
      "Always test-scan one printed FNSKU barcode or DPP QR sample before applying labels to bulk retail or FBA shipments.",
    ],
  },
};

export function getLabelRichContent(preset: LabelPreset, index: number): LabelRichContent {
  const coreKeyword = preset.h1.split("—")[0].split("(")[0].trim();
  const profile = CAT_PROFILES[preset.category] || CAT_PROFILES.compliance;
  const compliance = getLabelComplianceProfile(preset);
  const isDedicated = DEDICATED_COMPLIANCE_SLUGS.has(preset.slug);
  const layoutVariant = (index % 5) as 0 | 1 | 2 | 3 | 4;

  const sheetMap: Record<string, string> = {
    "avery-5160": "Avery 5160 (30-Up, US Letter)",
    "avery-5163": "Avery 5163 (10-Up, 4×2 in)",
    "avery-5164": "Avery 5164 (6-Up, 3⅓×4 in)",
    "avery-l7160": "Avery L7160 (21-Up, EU A4)",
    "aone-28912": "A-One 28912 (12-Up, Japan A4)",
    single: "Single Die-Cut High-Res Proof",
  };
  const standardName = compliance.statuteBadge || preset.badgeText;
  const sheetName = sheetMap[preset.sheetTemplate] || "300 DPI Sticker Sheet";

  const isFoodEngine = preset.category === "food" && !isDedicated;
  const isNutritionDedicated =
    preset.slug === "australia-fsanz-nutrition-panel-maker" ||
    preset.slug === "pet-food-guaranteed-analysis-label" ||
    preset.slug === "dietary-supplement-facts-maker" ||
    preset.slug === "canada-fop-nutrition-symbol-generator";

  const dataBasisShort = isFoodEngine
    ? "USDA FDC · BLS 4.0 · MEXT"
    : preset.slug === "australia-fsanz-nutrition-panel-maker"
      ? "FSANZ Std. 1.2.8 · PEAL · CoOL"
      : preset.slug === "pet-food-guaranteed-analysis-label"
        ? "AAFCO Model Regs · FDA CVM"
        : preset.slug === "dietary-supplement-facts-maker"
          ? "FDA 21 CFR 101.36 · DSHEA"
          : preset.slug === "canada-fop-nutrition-symbol-generator"
            ? "Health Canada SOR/2022-168"
            : compliance.statuteBadge;

  const visuals = [
    {
      src: preset.ogImage,
      title: `${coreKeyword} — Live Studio Layout`,
      caption: `Pre-configured for ${standardName} with ${sheetName} imposition ready for instant browser export.`,
      alt: `${preset.h1} live studio layout and compliance label preview on LabelShelf`,
    },
    {
      src: "/og/about.png",
      title: isFoodEngine ? "Verified Open Composition Reference Tables" : `${compliance.jurisdiction} Statutory Spec`,
      caption: isFoodEngine
        ? "Backed by US USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT nutrition datasets."
        : compliance.databaseAttribution,
      alt: `${preset.h1} statutory specification and compliance reference architecture`,
    },
    {
      src: "/og/pricing.png",
      title: "300 DPI Multi-Up Avery / A-One Sheet & Vector SVG",
      caption: "Download free watermarked proofs anytime, or unlock clean 300 DPI sticker sheets with permanent one-time credits from $19.",
      alt: `${preset.h1} 300 DPI Avery and A-One print sheet export options`,
    },
  ];

  const baseSteps = isDedicated
    ? [
        {
          num: "01",
          title: `Enter ${preset.badgeText} Compliance Details`,
          detail: `Fill in your product identifier, regulatory codes, and required ${standardName} fields in the dedicated live builder above — your draft auto-saves locally in your browser.`,
        },
        {
          num: "02",
          title: `Inspect Live Vector Proof & Text Fit`,
          detail: `Verify every statutory header, pictogram, barcode/QR matrix, and legal notice in real time with automatic word-boundary wrapping and zero cloud uploads.`,
        },
        {
          num: "03",
          title: `Export ${sheetName} PDF or Vector SVG`,
          detail: `Download a free watermarked draft PDF to verify printer alignment, then unlock clean unwatermarked 300 DPI print sheets and pure vector SVG with permanent one-time credits.`,
        },
      ]
    : [
        {
          num: "01",
          title: `Configure ${coreKeyword} Fields Directly`,
          detail: `Start immediately in the Direct Label Editor above—pre-loaded with ${preset.defaultConfig.productName} and ${standardName} formatting—or paste a kitchen recipe into AI Recipe Parser for food labels.`,
        },
        {
          num: "02",
          title: `Verify Statutory Rules & Live Proof`,
          detail: `Inspect live calculations, descending declarations, allergen or hazard flags, and compliance boundaries while your draft auto-saves locally in your browser.`,
        },
        {
          num: "03",
          title: `Export ${sheetName} PDF or Vector SVG`,
          detail: `Test sheet alignment using a free watermarked draft PDF, then unlock clean unwatermarked 300 DPI print sheets and scalable vector SVG with permanent one-time credits.`,
        },
      ];

  const capabilities: [string, string, string, string, string, string] = isDedicated
    ? [
        `Purpose-built ${standardName} vector artwork engine tailored specifically for ${coreKeyword}`,
        `Automatic word-boundary text wrapping across legal notices, addresses, and regulatory statements`,
        `Exact millimeter-calibrated 300 DPI ${sheetName} sheet imposition via client-side pdf-lib`,
        `Infinitely scalable pure Vector SVG export for commercial roll printers, cartons, and polyester stock`,
        `Automatic local browser draft saving so your compliance work stays intact through checkout`,
        `100% browser-local rendering with zero server upload of product specs, batch codes, or supplier data`,
      ]
    : [
        `Pre-configured ${standardName} template ready for immediate ${coreKeyword} edits`,
        isFoodEngine
          ? `Real-time macro, energy (kJ/kcal), and US Big-9 / EU-14 / Japan allergen detection from USDA, BLS 4.0 & MEXT`
          : `Authentic statutory vector pictograms, descending declarations, and print-legible micro-typography`,
        `Exact millimeter-calibrated 300 DPI ${sheetName} imposition via client-side pdf-lib`,
        `Pure Vector SVG export ready for commercial die-cut roll printers and packaging agencies`,
        `Automatic local browser draft persistence plus optional Cloud Library formula storage`,
        `Zero recurring SaaS subscription — permanent one-time credit packs starting at $19`,
      ];

  const inScope: [string, string, string, string] = [
    `Browser-local ${standardName} label rendering and live visual proofing`,
    isDedicated
      ? `Dedicated statutory field inputs, vector symbols/barcodes/QR matrices, and clean line wrapping`
      : `Automatic descending ingredient/declaration ordering and statutory highlight formatting`,
    `Exact 300 DPI multi-up ${sheetName} PDF sheets with optional cut guides`,
    `Scalable pure vector SVG export and permanent one-time credit packs from $19`,
  ];

  const extraFaqs: Array<{ q: string; a: string }> = [
    {
      q: `Can I test ${coreKeyword} before buying credits?`,
      a: `Yes. Live proofing is 100% free with zero signup, and you can download a free watermarked draft PDF to test printer alignment on ${sheetName} before unlocking clean 300 DPI sheets or vector SVG.`,
    },
    {
      q: `Are my ${coreKeyword} inputs saved automatically if I check out?`,
      a: `Yes. Every field change is auto-saved locally in your browser so you return straight back to this page with your completed label ready to export.`,
    },
  ];

  const mergedFaqs = [...preset.faqs, ...extraFaqs].slice(0, 6);

  const customPersonas = isNutritionDedicated
    ? [
        {
          role:
            preset.slug === "australia-fsanz-nutrition-panel-maker"
              ? "Australian & NZ Artisan Food Brand"
              : preset.slug === "pet-food-guaranteed-analysis-label"
                ? "Small-Batch Dog Treat & Pet Bakery"
                : preset.slug === "dietary-supplement-facts-maker"
                  ? "DTC Supplement & Botanical Capsule Brand"
                  : "Canadian Packaged Food Producer",
          badge: standardName,
          scenario: `Needs compliant ${coreKeyword} packaging artwork formatted cleanly to statutory panel rules without hiring a regulatory agency.`,
          outcome: `Configures exact values in the dedicated ${preset.badgeText} builder above and exports 300 DPI ${sheetName} PDFs or vector SVG in minutes.`,
          takeaway: "Ships compliant retail packaging faster with zero monthly SaaS fee.",
        },
        {
          role: "Private-Label & Marketplace Grocery Seller",
          badge: `${sheetName}`,
          scenario: `Needs batch-ready ${coreKeyword} stickers printed cleanly on ${sheetName} or thermal rolls without browser alignment drift.`,
          outcome: `Verifies layout with a free watermarked draft PDF, then exports 300 DPI multi-up sheets and pure vector SVG locally.`,
          takeaway: "Cuts prep time across seasonal SKU launches with permanent one-time credits.",
        },
        {
          role: "Co-Packer & Packaging Operations Coordinator",
          badge: "Local Auto-Saved Proofing",
          scenario: `Updates statutory declarations, lot codes, and allergen or disclaimer lines across multiple retail SKUs before print deadlines.`,
          outcome: `Relies on browser-local vector rendering and automatic draft persistence to deliver audit-ready artwork with zero cloud uploads.`,
          takeaway: "Keeps proprietary formulations and compliance proofs under full internal control.",
        },
      ]
    : profile.personas;

  const customWorkflowSpecs = isNutritionDedicated
    ? [
        {
          role:
            preset.slug === "pet-food-guaranteed-analysis-label"
              ? "Small-Batch Pet Treat & Feed Makers"
              : preset.slug === "dietary-supplement-facts-maker"
                ? "Dietary Supplement & Powder Brands"
                : preset.slug === "australia-fsanz-nutrition-panel-maker"
                  ? "AU & NZ Packaged Food Producers"
                  : "Canadian Retail & Specialty Food Brands",
          context: standardName,
          summary: `Formats mandatory ${standardName} panels directly in your browser and exports clean 300 DPI ${sheetName} PDFs and vector SVG.`,
        },
        {
          role: "Private-Label & Amazon Grocery Sellers",
          context: `${sheetName} + Vector SVG`,
          summary: "Maintains razor-sharp statutory lines, allergen summaries, and cut margins without browser print distortion.",
        },
        {
          role: "In-House Packaging & Compliance Teams",
          context: "Local Auto-Saved Drafts",
          summary: "Updates seasonal SKUs and batch runs in minutes with permanent one-time credit packs from $19.",
        },
      ]
    : profile.workflowSpecs;

  return {
    layoutVariant,
    coreKeyword,
    subPhrase: isDedicated ? `${standardName} Vector Artwork & Print Sheets` : profile.subPhrase,
    longtailPhrase: profile.longtailPhrase,
    scenePhrase: isDedicated ? (isNutritionDedicated ? "Specialty Food, Supplement & Pet Brand Producers" : CAT_PROFILES.compliance.scenePhrase) : profile.scenePhrase,
    trustBadges: [
      `${standardName}`,
      `${sheetName}`,
      `Free Live Proof & Watermarked Draft`,
      `One-Time Credits From $19 (No Subscription)`,
    ],
    whyHeading: `Why ${coreKeyword} Matters for ${isDedicated && !isNutritionDedicated ? "Cross-Border & Industrial Sellers" : "Small-Batch Brands"}`,
    whyLead: `${preset.h1} pre-loads ${standardName} rules and ${sheetName} geometry so you move from raw compliance inputs to press-ready 300 DPI stickers in under three minutes.`,
    whyParagraphs: [
      preset.sections[0]?.body || preset.subtitle,
      preset.sections[1]?.body ||
        `Every label exports locally via client-side vector rendering and pdf-lib sheet imposition—keeping proprietary SKUs, formulas, and supplier specs private inside your browser.`,
    ],
    specTitle: `${coreKeyword} — Compliance & Print Specification`,
    specMetrics: [
      { label: "Regulatory Standard", value: standardName },
      { label: "Specification Basis", value: dataBasisShort },
      { label: "Default Sheet", value: sheetName },
      { label: "Output Formats", value: "300 DPI PDF + Vector SVG" },
    ],
    visualsHeading: `${coreKeyword} Visual Proofs & Print Sheet Preview`,
    visualsIntro: `Inspect how ${coreKeyword} formats ${standardName} layouts for ${sheetName} sticker sheets and scalable vector packaging artwork.`,
    visuals,
    stepsHeading: `How to Create ${coreKeyword} in 3 Steps`,
    steps: baseSteps,
    capabilitiesHeading: `Key ${coreKeyword} Capabilities`,
    capabilities,
    scopeHeading: `${coreKeyword} Scope & Compliance Boundaries`,
    inScopeTitle: "Included in This Label Studio",
    inScope,
    outScopeTitle: "Regulatory Boundaries & Maker Responsibilities",
    outScope: isDedicated && !isNutritionDedicated ? CAT_PROFILES.compliance.boundaries : profile.boundaries,
    personasHeading: `Who Uses ${coreKeyword} — Real Packaging Workflows`,
    personas: customPersonas,
    reviewsHeading: `Verified Packaging & Compliance Fit for ${coreKeyword}`,
    workflowSpecs: customWorkflowSpecs,
    pricingHeading: `Simple One-Time Print Credits for ${coreKeyword}`,
    pricingSub: `Preview live and download watermarked draft PDFs free with zero signup. Unlock clean 300 DPI ${sheetName} PDFs and unwatermarked vector SVGs using permanent one-time credits from $19.`,
    faqHeading: `${coreKeyword} — Frequently Asked Questions`,
    faqs: mergedFaqs,
    noticeHeading: "Independent Packaging Utility Notice",
    noticeBody: compliance.legalBoundary,
  };
}
