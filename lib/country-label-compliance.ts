import type { LabelPreset } from "@/lib/label-presets";

export interface LabelComplianceProfile {
  jurisdiction: string;
  statuteBadge: string;
  heading: string;
  summary: string;
  mandatoryRules: Array<{ tag: string; title: string; detail: string }>;
  typographyPrintSpec: string;
  databaseAttribution: string;
  legalBoundary: string;
}

export function getLabelComplianceProfile(preset: LabelPreset): LabelComplianceProfile {
  const s = preset.slug;
  const j = preset.jurisdiction;

  if (s === "eu-gpsr-product-safety-label-maker") {
    return {
      jurisdiction: "European Union (EU) — General Product Safety Regulation",
      statuteBadge: "Reg. (EU) 2023/988 (GPSR) · Art. 9 & Art. 16 EURP",
      heading: "EU GPSR (Regulation 2023/988) Product Safety & EURP Labeling Rules",
      summary:
        "All non-food consumer products placed on the EU market—including Amazon EU, Etsy, and Shopify shipments—must carry a batch/serial identifier, manufacturer postal and electronic contact, an EU Responsible Person (EURP), and localized safety warnings in the destination country's official language.",
      mandatoryRules: [
        { tag: "GPSR Art. 9", title: "Type, Batch or Serial Traceability", detail: "Identify each SKU or batch clearly on the product or packaging for rapid recall traceability." },
        { tag: "GPSR Art. 16", title: "EU Responsible Person (EURP)", detail: "Display your EU-based Responsible Person name, street address, and email/electronic contact." },
        { tag: "6 EU Langs", title: "Destination-Country Safety Warnings", detail: "Render warnings in EN, DE, FR, ES, IT, or PL directly inside the live GPSR builder." },
        { tag: "300 DPI A4", title: "Avery L7160 & Vector SVG Output", detail: "Export 21-up A4 sticker sheets or crisp vector SVG artwork with zero cloud upload." },
      ],
      typographyPrintSpec: "EU A4 Avery L7160 (21-up) · High-contrast vector SVG & 300 DPI PDF.",
      databaseAttribution: "EU GPSR Reg. (EU) 2023/988 statutory traceability & EURP block layout.",
      legalBoundary: "LabelShelf formats GPSR packaging artwork; sellers remain responsible for appointing a valid EU Responsible Person and compiling technical safety documentation.",
    };
  }

  if (s === "osha-ghs-secondary-container-label") {
    return {
      jurisdiction: "United States (US) — OSHA Hazard Communication Standard",
      statuteBadge: "OSHA 29 CFR 1910.1200 · HCS 2024 · UN GHS",
      heading: "US OSHA HCS 2024 (29 CFR 1910.1200) Secondary Container Labeling Rules",
      summary:
        "Workplace spray bottles, decanted jugs, and secondary tanks holding hazardous chemicals must carry a clear OSHA HCS 2024 label displaying the chemical identifier, DANGER or WARNING signal banner, red-bordered GHS pictograms, and Section 2 SDS hazard statements.",
      mandatoryRules: [
        { tag: "29 CFR 1910", title: "DANGER / WARNING Signal Header", detail: "High-contrast red DANGER or amber WARNING header synced directly with your chemical's SDS." },
        { tag: "UN GHS", title: "Authentic Vector Red-Bordered Diamonds", detail: "Toggle GHS02 Flame, GHS07 Exclamation, and GHS05 Corrosive pictograms in crisp vector geometry." },
        { tag: "SDS Sec. 2", title: "CAS Number & Hazard Statements", detail: "Display exact CAS #, department identifier, and H/P statements wrapped cleanly without clipping." },
        { tag: "Avery 5163", title: "10-Up 4×2 in Chemical-Resistant Sheet", detail: "Imposed for Avery 5163 polyester/vinyl sticker sheets plus infinitely scalable vector SVG." },
      ],
      typographyPrintSpec: "US Letter Avery 5163 (10-up, 4×2 in) · Waterproof polyester stock recommended · 300 DPI.",
      databaseAttribution: "OSHA HCS 2024 (29 CFR 1910.1200) & UN GHS Rev. 7 vector pictograms.",
      legalBoundary: "Always transcribe exact signal words, pictograms, and H/P statements from Section 2 of your supplier's official Safety Data Sheet (SDS).",
    };
  }

  if (s === "france-epr-triman-packaging-label") {
    return {
      jurisdiction: "France (FR) — Loi AGEC Extended Producer Responsibility",
      statuteBadge: "France Loi AGEC · Art. L541-9-3 · Triman & Info-Tri",
      heading: "France Loi AGEC EPR Triman & Info-Tri Packaging Sorting Rules",
      summary:
        "Consumer packaging, textiles, and paper placed on the French market must display the Triman pictogram paired with Info-Tri sorting instructions ('PENSEZ AU TRI !'), FR country badge, and producer EPR registration (IDU via Citeo, Léko, or Refashion).",
      mandatoryRules: [
        { tag: "Loi AGEC", title: "Vector Triman + Info-Tri Layout", detail: "Pairs the Triman silhouette and sorting arrows with French 'PENSEZ AU TRI !' guidance." },
        { tag: "IDU EPR", title: "Producer Unique Identifier (IDU)", detail: "Displays your Citeo, Léko, or Refashion FR producer IDU cleanly on box or insert labels." },
        { tag: "3 Streams", title: "Emballage, Textile & Papier Modes", detail: "Switch between household packaging, Refashion textile, and paper sorting notices in one click." },
        { tag: "consignesdetri", title: "Statutory Local-Rule Disclaimer", detail: "Includes the mandatory 'Consigne pouvant varier localement : www.consignesdetri.fr' line." },
      ],
      typographyPrintSpec: "EU A4 Avery L7160 (21-up) · Pure vector SVG & 300 DPI PDF.",
      databaseAttribution: "France Loi AGEC Art. L541-9-3 · Citeo / Refashion Info-Tri specification.",
      legalBoundary: "Confirm final pictogram dimensions and color usage against your accredited French PRO (Citeo/Refashion) graphic charter.",
    };
  }

  if (s === "eu-ce-ukca-compliance-product-label") {
    return {
      jurisdiction: "European Economic Area & Great Britain — CE / UKCA / WEEE",
      statuteBadge: "EU CE (768/2008/EC) · UK UKCA · WEEE 2012/19/EU",
      heading: "EU CE, UKCA & WEEE Electrical/Product Conformity Nameplate Rules",
      summary:
        "Hardware, electronics, and regulated consumer goods sold in the EEA and Great Britain must bear a legible conformity rating nameplate showing model number, electrical/technical ratings, manufacturer identity, and applicable CE, UKCA, and crossed-out WEEE bin marks.",
      mandatoryRules: [
        { tag: "CE ≥5mm", title: "Official Twin-Circle CE Geometry", detail: "Renders Decision 768/2008/EC geometric CE proportions rather than plain font letters." },
        { tag: "UKCA", title: "Great Britain Conformity Mark", detail: "Toggle UKCA mark alongside CE for dual EEA + UK retail packaging and product housings." },
        { tag: "WEEE", title: "2012/19/EU Crossed-Out Wheelie Bin", detail: "Includes the solid bottom-bar WEEE symbol required on electrical and electronic equipment." },
        { tag: "Rating", title: "Model #, Voltage/Wattage & Origin", detail: "Pure vector SVG scales sharply onto tiny anodized/polyester serial rating plates." },
      ],
      typographyPrintSpec: "EU A4 Avery L7160 or pure vector SVG for thermal-transfer polyester rating plates.",
      databaseAttribution: "EU Decision 768/2008/EC (CE), UK BEIS UKCA & Directive 2012/19/EU (WEEE) vector marks.",
      legalBoundary: "Affix CE or UKCA marks only after completing mandatory conformity testing, compiling your Technical File, and signing an EU/UK Declaration of Conformity.",
    };
  }

  if (s === "italy-conai-environmental-packaging-label") {
    return {
      jurisdiction: "Italy (IT) — CONAI Environmental Packaging Mandate",
      statuteBadge: "Italy D.Lgs. 116/2020 · Decision 97/129/EC · CONAI",
      heading: "Italy CONAI Environmental Packaging (D.Lgs. 116/2020) Labeling Rules",
      summary:
        "All consumer and B2B packaging placed on the Italian market—including Amazon.it FBA and cross-border e-commerce—must declare alphanumeric Decision 97/129/EC material codes (PAP 20/21, LDPE 4, PET 1, PP 5, GL 70, ALU 41, FE 40) plus Italian Raccolta Differenziata collection streams.",
      mandatoryRules: [
        { tag: "97/129/CE", title: "Alphanumeric Material ID Codes", detail: "Select up to 4 packaging components (carton, polybag, bottle, cap, glass jar, metal tin)." },
        { tag: "CONAI Stream", title: "Italian Raccolta Differenziata Streams", detail: "Maps every code automatically to CARTA, PLASTICA, VETRO, or METALLI with color coding." },
        { tag: "Comune Note", title: "Mandatory Municipal Verification Line", detail: "Prints 'Verifica le disposizioni del tuo Comune' directly below the packaging matrix." },
        { tag: "300 DPI A4", title: "Avery L7160 Sheets & Vector SVG", detail: "Export clean print-ready A4 sticker sheets or scalable SVG for master box artwork." },
      ],
      typographyPrintSpec: "EU A4 Avery L7160 (21-up) · Color or monochrome vector SVG & 300 DPI PDF.",
      databaseAttribution: "Italy Legislative Decree 116/2020 & EU Decision 97/129/EC (CONAI guidelines).",
      legalBoundary: "Verify exact resin/material composition codes with your packaging supplier before applying Decision 97/129/EC identifiers.",
    };
  }

  if (s === "eu-ppwr-dpp-digital-product-passport-label") {
    return {
      jurisdiction: "European Union (EU) — PPWR & ESPR Digital Product Passport",
      statuteBadge: "EU PPWR 2025/40 · ESPR 2024/1781 · GS1 Digital Link QR",
      heading: "EU PPWR (2025/40) & ESPR Digital Product Passport (DPP) QR Rules",
      summary:
        "The EU Packaging and Packaging Waste Regulation (PPWR, Reg. 2025/40, applying Aug 2026), Battery Regulation (EU) 2023/1542 (Feb 2027), and ESPR (Reg. 2024/1781) introduce scannable GS1 Digital Link QR data carriers linked to Digital Product Passports and packaging circularity disclosures.",
      mandatoryRules: [
        { tag: "ISO 18004", title: "Genuine Scannable GS1 Digital Link QR", detail: "Encodes live https://id.gs1.org/01/{GTIN}/21/{Serial} or custom HTTPS resolver URLs with zero redirectors." },
        { tag: "GTIN + (21)", title: "14-Digit GTIN & Batch/Serial Identifiers", detail: "Formats machine-readable and human-readable GS1 Application Identifiers (01) and (21)." },
        { tag: "4 ESPR Groups", title: "Battery, Textile, Electronics & Packaging", detail: "Switches regulatory headers between EU Battery Passport, Textile/Electronics ESPR, and PPWR." },
        { tag: "Circularity", title: "PPWR Recycled-Content Disclosure", detail: "Highlights post-consumer recycled percentage and packaging material code right beside the QR." },
      ],
      typographyPrintSpec: "EU A4 Avery L7160 (21-up) · High-contrast Error-Correction Level M vector QR SVG & 300 DPI PDF.",
      databaseAttribution: "ISO/IEC 18004 QR matrix · GS1 Digital Link URI · EU PPWR 2025/40 & ESPR 2024/1781.",
      legalBoundary: "Ensure your hosted DPP resolver URL remains live and returns the mandatory delegated-act dataset required for your product category.",
    };
  }

  if (s === "amazon-fba-fnsku-product-label-sheet") {
    return {
      jurisdiction: "Amazon FBA Inbound Prep — US, EU & Global Fulfillment",
      statuteBadge: "ISO/IEC 15417 Code 128B · FNSKU · Avery 5160 (30-Up)",
      heading: "Amazon FBA FNSKU Barcode & 30-Up Avery 5160 Sheet Specifications",
      summary:
        "Amazon fulfillment centers require every commingled-free unit to carry a crisp, scannable ISO/IEC 15417 Code 128B FNSKU barcode (X00.../B0...), truncated product title, item condition ('New'), and optional expiration/lot date printed with ample quiet zones.",
      mandatoryRules: [
        { tag: "Code 128B", title: "Authentic ISO/IEC 15417 Vector Bars", detail: "Encodes real quiet-zone Code 128B FNSKU bars scanned cleanly by warehouse laser & camera scanners." },
        { tag: "30-Up 5160", title: "Exact 2.625 × 1 in Avery 5160 Geometry", detail: "Imposed in PostScript points for zero margin drift on US Letter 30-up label sheets." },
        { tag: "Condition", title: "Required Title, Condition & Lot/EXP", detail: "Prints Product Title, New/Used/Refurbished condition, and optional Expiration/Lot date below the barcode." },
        { tag: "300 DPI", title: "No Anti-Aliasing Blur on Bars", detail: "Vector SVG and 300 DPI PDF keep narrow bar widths razor sharp on laser and thermal printers." },
      ],
      typographyPrintSpec: "US Letter Avery 5160 (30-up, 2.625×1 in) · Print at 100% Actual Size · 300 DPI.",
      databaseAttribution: "ISO/IEC 15417 Code 128B barcode encoder + Avery 5160 PostScript sheet geometry.",
      legalBoundary: "Always test-scan one printed FNSKU sample with a barcode scanner or Amazon Seller app before applying to inbound FBA cartons.",
    };
  }

  if (s === "dietary-supplement-facts-maker") {
    return {
      jurisdiction: "United States (US) — FDA Dietary Supplements",
      statuteBadge: "21 CFR 101.36 · DSHEA · FASTER Act Big-9",
      heading: "US FDA 21 CFR 101.36 Supplement Facts & DSHEA Compliance Rules",
      summary:
        "Dietary supplements sold in the United States must display a Supplement Facts panel governed by 21 CFR 101.36 (not a standard food Nutrition Facts box), listing Serving Size, active ingredients with % Daily Value (or '† Daily Value not established'), Other Ingredients below the box, and the mandatory FDA structure/function disclaimer.",
      mandatoryRules: [
        { tag: "21 CFR 101.36", title: "Supplement Facts Panel & Daily Values", detail: "Separates dietary ingredients with established %DV from botanicals/extracts marked '† Daily Value not established'." },
        { tag: "DSHEA Box", title: "Mandatory FDA Disclaimer Notice", detail: "If making structure/function claims, include: '*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.'" },
        { tag: "Big-9 Allergens", title: "FASTER Act Allergen Statement (incl. Sesame)", detail: "Explicitly declares Milk, Eggs, Fish, Crustacean Shellfish, Tree Nuts, Peanuts, Wheat, Soybeans, and Sesame." },
        { tag: "cGMP Lot/Exp", title: "Manufacturer Contact & Lot Traceability", detail: "Reserve space for US domestic address/phone (21 U.S.C. 343(y)) for serious adverse-event reporting plus batch/lot number." },
      ],
      typographyPrintSpec: "Minimum 6 pt Helvetica/Arial body type (8 pt for key headings), 300 DPI Avery 5163 / 5164 sheets.",
      databaseAttribution: "USDA FoodData Central open reference values + custom supplement active-ingredient entries.",
      legalBoundary: "LabelShelf formats Supplement Facts artwork; brands must verify assay potency, cGMP (21 CFR 111) batch records, and structure/function claim notifications with a regulatory consultant.",
    };
  }

  if (s === "pet-food-guaranteed-analysis-label") {
    return {
      jurisdiction: "United States (US) — AAFCO & State Feed Control",
      statuteBadge: "AAFCO Model Pet Food Regs · 21 CFR 501",
      heading: "US AAFCO Pet Food Guaranteed Analysis & Labeling Compliance",
      summary:
        "Dog and cat food/treat labels distributed across US states must follow AAFCO Model Regulations and FDA 21 CFR 501: Product Name, Species ('Dog Treats'), Net Weight (oz + g), Guaranteed Analysis (Min Crude Protein, Min Crude Fat, Max Crude Fiber, Max Moisture), descending ingredients, Calorie Content (kcal ME/kg & per treat), and Nutritional Adequacy Statement.",
      mandatoryRules: [
        { tag: "AAFCO GA", title: "4 Mandatory Guaranteed Analysis Lines", detail: "Minimum % Crude Protein, Minimum % Crude Fat, Maximum % Crude Fiber, and Maximum % Moisture — in exact order." },
        { tag: "Calorie ME", title: "Metabolizable Energy (kcal/kg & per unit)", detail: "AAFCO requires Calorie Content (calculated via modified Atwater factors or feeding trial) stated as kcal ME/kg and per cup/treat." },
        { tag: "Adequacy", title: "Nutritional Adequacy / Intermittent Feeding", detail: "Complete diets need an AAFCO adequacy statement; treats/snacks must state 'Intended for intermittent or supplemental feeding only'." },
        { tag: "Ingredients", title: "Descending Weight AAFCO Common Names", detail: "List ingredients strictly from heaviest to lightest using official AAFCO ingredient definitions." },
      ],
      typographyPrintSpec: "Crisp 300 DPI waterproof/grease-resistant matte vinyl recommended on Avery 5163 / 5164 sheets.",
      databaseAttribution: "Calculated from USDA / BLS reference composition; verify final moisture and protein guarantees via accredited feed lab.",
      legalBoundary: "Most US states require annual commercial pet-food/treat registration with the State Department of Agriculture prior to retail sale.",
    };
  }

  if (s === "craft-beer-can-nutrition-label") {
    return {
      jurisdiction: "United States (US) TTB & EU Alcohol Labeling",
      statuteBadge: "US TTB 27 CFR Part 7 · EU Reg. 2021/2117",
      heading: "Craft Beer & Beverage Alcohol Labeling (US TTB / EU Rules)",
      summary:
        "Craft beer cans and bottles sold in the US require TTB COLA approval and the mandatory Government Health Warning Statement (27 CFR Part 16), while EU Regulation 2021/2117 and LMIV mandate clear ABV %, allergen declarations (barley/wheat gluten, sulphites >10 mg/L), and optional/mandatory energy values.",
      mandatoryRules: [
        { tag: "TTB Warning", title: "Mandatory US Government Health Warning", detail: "Exact statutory bold header 'GOVERNMENT WARNING:' followed by pregnancy and driving/machinery clauses (27 CFR 16.21)." },
        { tag: "Gluten/SO2", title: "Mandatory Cereal Gluten & Sulphites", detail: "Boldly highlight Barley Malt / Wheat (Gluten) and Sulphites if >10 mg/L across US, EU, UK, and Japan." },
        { tag: "ABV & Vol", title: "Alc./Vol. % and Net Contents", detail: "Display exact ABV % (e.g. 5.8% ALC./VOL.) and net fluid volume (12 FL OZ / 355 mL or 330 mL / 500 mL)." },
        { tag: "Serving Facts", title: "Optional US TTB Serving Facts / EU kcal", detail: "Calculates calories and carbohydrates per 12 fl oz / 100 mL serving directly from grain, malt, and adjunct bill." },
      ],
      typographyPrintSpec: "Moisture-proof BOPP / polypropylene matte labels at 300 DPI; TTB warning minimum 2 mm type on ≥237 mL cans.",
      databaseAttribution: "USDA FoodData Central / BLS 4.0 carbohydrate & energy tables.",
      legalBoundary: "US interstate beer sales require TTB Certificate of Label Approval (COLA) and state liquor control clearance prior to commercial distribution.",
    };
  }

  if (j === "jp" || s === "japan-shokuhin-hyoji-label-maker" || s === "a-one-28912-japan-label-sheet") {
    return {
      jurisdiction: "Japan (JP) — Consumer Affairs Agency (消費者庁)",
      statuteBadge: "食品表示法 · 特定原材料8品目 (くるみ含む) · 食塩相当量",
      heading: "Japan Food Labeling Act (食品表示法) Mandatory Standards & Print Rules",
      summary:
        "Under Japan's Food Labeling Act (食品表示法 / 食品表示基準), packaged retail foods must display a unified 一括表示 box plus 栄養成分表示 listing the 5 mandatory nutrients (熱量, たんぱく質, 脂質, 炭水化物, 食塩相当量 calculated as Sodium mg × 2.54 ÷ 1000) and the 8 mandatory allergens (including Walnut / くるみ).",
      mandatoryRules: [
        { tag: "義務8品目", title: "8 Mandatory Allergens (特定原材料8品目)", detail: "Automatically detects and flags えび・かに・くるみ・小麦・そば・卵・乳・落花生 (Walnut / くるみ mandatory under amended CAA rules)." },
        { tag: "Na × 2.54", title: "Statutory 食塩相当量 Formula", detail: "LabelShelf uses Japan's exact statutory factor (Sodium mg × 2.54 ÷ 1000) rather than Europe's 2.5 factor." },
        { tag: "重量順", title: "Descending Weight & Additive Slash (/)", detail: "Ingredients sorted strictly heaviest-to-lightest with food additives separated cleanly by '/' or a new line." },
        { tag: "8pt 基準", title: "Minimum Typography & A-One 28912 Fit", detail: "Standard packaged foods require ≥8 pt font (≥5.5 pt permitted only when displayable area is ≤150 cm²); pre-calibrated for A-One 28912 A4 sheets." },
      ],
      typographyPrintSpec: "Japan A4 A-One 28912 (12-up, 83.8×42.3 mm) · ≥8 pt Mincho/Gothic · 300 DPI vector PDF.",
      databaseAttribution: "Japan MEXT Standard Tables of Food Composition (文部科学省 日本食品標準成分表) + USDA/BLS cross-checks.",
      legalBoundary: "Confirm local Health Center (保健所) food-hygiene permit, 賞味期限/消費期限 shelf-life testing, and 原料原産地 (country of origin of #1 ingredient) before retail sale in Japan.",
    };
  }

  if (s === "australia-fsanz-nutrition-panel-maker") {
    return {
      jurisdiction: "Australia & New Zealand (AU / NZ) — FSANZ",
      statuteBadge: "FSANZ Code Standard 1.2.8 · Schedule 12 NIP · PEAL",
      heading: "Australia & New Zealand FSANZ Nutrition Information Panel & PEAL Rules",
      summary:
        "Packaged foods sold in Australia and New Zealand must comply with FSANZ Food Standards Code Standard 1.2.8 (Nutrition Information Panel with mandatory kilojoules kJ, Quantity per Serving & Quantity per 100g) and Plain English Allergen Labelling (PEAL) bold declarations.",
      mandatoryRules: [
        { tag: "kJ Energy", title: "Mandatory Kilojoules (kJ) Dual Columns", detail: "Lists Energy (kJ), Protein, Fat, Saturated Fat, Carbohydrate, Sugars, and Sodium (mg) per serving and per 100g." },
        { tag: "PEAL Bold", title: "Plain English Allergen Labelling", detail: "Bold standardized allergen names inside the descending ingredient list plus a separate bold 'Contains:' summary statement." },
        { tag: "CoOL / Lot", title: "Country of Origin & Date Marking", detail: "Reserve panel space for Australian Country of Origin bar chart, Best Before / Use By date, and AU/NZ supplier address." },
        { tag: "300 DPI A4", title: "Crisp A4 Label Sheet Geometry", detail: "Exports 300 DPI vector SVG and A4 Avery L7160 sheets ready for commercial Australian print houses." },
      ],
      typographyPrintSpec: "Australian A4 Avery L7160 / custom die-cut · Clear bold PEAL typography · 300 DPI PDF/SVG.",
      databaseAttribution: "USDA FoodData Central / BLS 4.0 reference composition aligned with FSANZ Nutrient Panel Calculator conventions.",
      legalBoundary: "Verify final Country of Origin standard marks (ACCC) and PEAL declarations against supplier Product Information Forms (PIFs).",
    };
  }

  if (j === "eu" || s === "eu-lmiv-nutrition-table-generator" || s === "german-naehrwerttabelle-bls-rechner" || s === "olive-oil-bottle-label-eu" || s === "avery-l7160-a4-eu-label-sheet") {
    return {
      jurisdiction: "European Union & Germany (EU / DE) — LMIV",
      statuteBadge: "EU Reg. 1169/2011 (LMIV) · EU-14 Allergens · BLS 4.0",
      heading: "EU LMIV (Regulation 1169/2011) & German Nährwerttabelle Statutory Rules",
      summary:
        "All pre-packed foods sold in Germany and the EU must comply with Regulation (EU) No 1169/2011 (LMIV): mandatory Big-7 Nährwerttabelle per 100g/100ml showing both kJ and kcal, Salt calculated as Sodium × 2.5, all 14 EU allergens visually emphasized in the ingredient list, and minimum 1.2 mm x-height print legibility.",
      mandatoryRules: [
        { tag: "Big-7", title: "Mandatory Per-100g Order (kJ + kcal)", detail: "Energie (kJ/kcal), Fett, davon gesättigte Fettsäuren, Kohlenhydrate, davon Zucker, Eiweiß, Salz (Na × 2.5) in exact statutory sequence." },
        { tag: "EU-14", title: "Visual Allergen Emphasis (Bold / CAPS)", detail: "All 14 Annex II allergens (Gluten, Crustaceans, Eggs, Fish, Peanuts, Soy, Milk, Nuts, Celery, Mustard, Sesame, Sulphites, Lupin, Molluscs) auto-highlighted." },
        { tag: "1.2mm x-h", title: "LMIV Art. 13 Minimum Font Size", detail: "Mandatory particulars must print at ≥1.2 mm x-height (≥0.9 mm only when largest surface area <80 cm²)." },
        { tag: "QUID / MHD", title: "QUID %, Net Quantity & Mindesthaltbarkeitsdatum", detail: "Reserve lines for QUID % on highlighted ingredients, net weight (g/ml), MHD best-before date, and EU food business operator address." },
      ],
      typographyPrintSpec: "European A4 Avery Zweckform L7160 (21-up, 63.5×38.1 mm) · ≥1.2 mm x-height · 300 DPI vector PDF.",
      databaseAttribution: "German Bundeslebensmittelschlüssel (BLS 4.0, CC BY 4.0 — Max Rubner-Institut) + USDA FDC.",
      legalBoundary: "For specialty items such as Olive Oil (EU Reg. 2022/2104) or Organic ('Bio' DE-ÖKO-xxx), include mandatory harvest/origin category and certified inspection body codes.",
    };
  }

  if (j === "uk" || s === "uk-traffic-light-nutrition-label") {
    return {
      jurisdiction: "United Kingdom (UK) — FSA & Natasha's Law",
      statuteBadge: "UK FIR 2014 · Natasha's Law (PPDS) · FSA Traffic Light",
      heading: "UK Food Information Regulations, Natasha's Law & Traffic Light Rules",
      summary:
        "Foods pre-packed for direct sale (PPDS) and retail across Great Britain must comply with UK Food Information Regulations 2014 and Natasha's Law — displaying full descending ingredients with all 14 UK allergens bolded, UK business operator address, and standardized FSA Front-of-Pack Red/Amber/Green thresholds.",
      mandatoryRules: [
        { tag: "Natasha's Law", title: "Full Ingredients + Bolded 14 Allergens", detail: "Mandatory on every PPDS sandwich, bakery box, and retail pouch sold in England, Wales, Scotland, and NI." },
        { tag: "FSA RAG", title: "Official Traffic Light Cutoffs (per 100g)", detail: "Fat (≤3g Green / >17.5g Red), Sat Fat (≤1.5g / >5g), Sugars (≤5g / >22.5g), Salt (≤0.3g / >1.5g) calculated automatically." },
        { tag: "kJ + kcal", title: "Dual Energy & % Reference Intake", detail: "Shows both kJ and kcal alongside adult % Reference Intake (8400 kJ / 2000 kcal)." },
        { tag: "UK FBO", title: "GB Food Business Operator Address", detail: "Include UK-established business name and physical address for retail packs placed on the GB market." },
      ],
      typographyPrintSpec: "A4 Avery L7160 / UK thermal rolls · ≥1.2 mm x-height · 300 DPI color or monochrome print PDF.",
      databaseAttribution: "USDA FoodData Central / BLS 4.0 reference tables aligned with UK McCance & Widdowson conventions.",
      legalBoundary: "Confirm local Trading Standards / Environmental Health sign-off for allergen cross-contamination ('May contain') statements and shelf-life dates.",
    };
  }

  if (j === "ca" || s === "canada-bilingual-nutrition-facts") {
    return {
      jurisdiction: "Canada (CA) — CFIA & Health Canada",
      statuteBadge: "FDR B.01.401 · Bilingual EN/FR · Jan 2026 FOP Symbol",
      heading: "Canada CFIA Bilingual EN/FR Nutrition Facts & FOP Symbol Compliance",
      summary:
        "Pre-packaged foods sold in Canada must follow the Food and Drug Regulations (FDR B.01.401) and Safe Food for Canadians Regulations: mandatory English & French bilingual Nutrition Facts ('Valeur nutritive'), Canadian Priority Allergens, Potassium/Calcium/Iron mandatory micronutrients, and Health Canada's Front-of-Package Nutrition Symbol when Sat Fat, Sugars, or Sodium ≥15% DV.",
      mandatoryRules: [
        { tag: "EN / FR", title: "Strict Bilingual Packaging Rule", detail: "All mandatory fields (Nutrition Facts / Valeur nutritive, Ingredients / Ingrédients, Net Quantity) must appear in both English and French." },
        { tag: "Jan 2026 FOP", title: "High-In ≥15% DV Front-of-Package Trigger", detail: "Foods reaching ≥15% DV for Saturated Fat, Sugars, or Sodium (≥10% for small ≤30g servings) require Health Canada's magnifying-glass FOP symbol." },
        { tag: "CA Allergens", title: "Priority Allergens + Gluten + Sulphites", detail: "Declares Milk, Eggs, Peanuts, Tree Nuts, Sesame, Soy, Wheat/Triticale, Fish, Crustaceans/Molluscs, Mustard, and Sulphites." },
        { tag: "Metric Net", title: "Metric Net Quantity (g / mL)", detail: "Display metric net quantity on the Principal Display Panel in both languages." },
      ],
      typographyPrintSpec: "US Letter Avery 5163 / 5164 · Helvetica/Arial bilingual grid · 300 DPI vector PDF.",
      databaseAttribution: "USDA FDC / Canadian Nutrient File compatible reference tables.",
      legalBoundary: "Verify bilingual French phrasing (especially Quebec Charter of the French Language / Bill 96 rules) and CFIA FOP exemptions before retail printing.",
    };
  }

  if (j === "astm" || j === "clp" || preset.category === "candle") {
    return {
      jurisdiction: j === "clp" ? "EU & UK — ECHA CLP Regulation" : "United States (US) — ASTM Candle Safety",
      statuteBadge: j === "clp" ? "CLP (EC) 1272/2008 · GHS · UFI" : "ASTM F2417 / F2058 · FPLA",
      heading:
        j === "clp"
          ? "EU / UK CLP (EC 1272/2008) Candle & Essential Oil Hazard Label Rules"
          : "US ASTM F2417 / F2058 Candle Fire Safety & Jar-Bottom Label Rules",
      summary:
        j === "clp"
          ? "Scented candles, wax melts, reed diffusers, and essential oils sold in the EU/UK containing hazardous fragrance mixtures must carry a CLP Regulation (EC) 1272/2008 label with red-bordered GHS pictograms (≥10×10 mm), Signal Word (WARNING/DANGER), H/P statements, EUH208 sensitizer disclosures, supplier contact, and a 16-character UFI code if hazardous for health/physical effects."
          : "Candles sold in the United States should carry an ASTM F2058 / F2417 fire-safety warning label placed conspicuously on the jar base or packaging — displaying the flame caution pictogram, burn-time / wick-trimming instructions, and FPLA net weight (oz + g) + maker contact.",
      mandatoryRules: [
        { tag: j === "clp" ? "GHS ≥10mm" : "ASTM F2058", title: j === "clp" ? "Red-Bordered GHS Hazard Diamonds" : "Standard Fire-Safety Warning Icon & Bullets", detail: j === "clp" ? "Mandatory white background + red frame diamonds (GHS07/GHS09/GHS02) sized ≥10×10 mm on standard packs." : "Clear 'WARNING: To prevent fire and serious injury — Burn candle within sight; keep away from drafts, children, and pets; trim wick to 1/4 inch.'" },
        { tag: j === "clp" ? "UFI / PCN" : "FPLA Net", title: j === "clp" ? "16-Char UFI Code & Supplier Address" : "Net Weight (oz + g) & Maker City/State", detail: j === "clp" ? "Include 'UFI: XXXX-XXXX-XXXX-XXXX' registered in the ECHA PCN portal plus EU/UK supplier name, full address, and phone." : "Fair Packaging and Labeling Act requires dual imperial/metric net weight and business city/state/ZIP." },
        { tag: j === "clp" ? "EUH208" : "Heat-Safe", title: j === "clp" ? "Sensitizing Fragrance Allergens (EUH208)" : "Heat-Resistant Adhesive Stock", detail: j === "clp" ? "List all fragrance sensitizers ≥0.1% ('Contains Linalool, Limonene. May produce an allergic reaction.')." : "Print on matte polyester or vinyl sticker paper rated for warm glass jar bottoms." },
        { tag: "300 DPI", title: "Razor-Sharp Small-Format Print", detail: "Vector SVG diamonds and crisp safety text stay legible on 2-inch round jars and 10 mL essential oil dropper bottles." },
      ],
      typographyPrintSpec: j === "clp" ? "EU A4 Avery L7160 · GHS diamonds ≥10×10 mm · 300 DPI" : "US Letter Avery 5160 / 5163 · High-contrast black/amber · 300 DPI",
      databaseAttribution: "Formatted directly from your fragrance supplier's SDS Section 2 (GHS / CLP) or ASTM F2058 spec.",
      legalBoundary: "Always derive CLP pictograms, H/P codes, and UFI submissions directly from your fragrance oil supplier's official Safety Data Sheet (SDS) at your exact wax load percentage.",
    };
  }

  if (j === "inci" || preset.category === "cosmetics") {
    return {
      jurisdiction: "EU (EC 1223/2009) & US FDA (MoCRA 2022)",
      statuteBadge: "EU Reg. 1223/2009 · US MoCRA · INCI Order",
      heading: "EU 1223/2009 & US FDA MoCRA Cosmetics / Handmade Soap INCI Compliance",
      summary:
        "Cosmetic serums, balms, lotions, and cosmetic soaps sold in the EU/UK and US must list ingredients using standardized INCI names in descending order of weight (>1%), with ingredients ≤1% in any order, alongside PAO ('12M') or durability date, batch code, net weight, and Responsible Person / MoCRA adverse-event contact.",
      mandatoryRules: [
        { tag: "INCI >1%", title: "Strict Descending INCI Weight Order", detail: "All ingredients above 1% listed heaviest-to-lightest using official INCI nomenclature (e.g. 'Aqua', 'Butyrospermum Parkii Butter', 'Sodium Olivate')." },
        { tag: "Allergens", title: "EU Fragrance Allergen Thresholds", detail: "Declare regulated fragrance allergens above 0.01% (rinse-off soap) or 0.001% (leave-on serum/balm) per EU Reg. 2023/1545." },
        { tag: "PAO + Lot", title: "Period After Opening (12M) & Batch Code", detail: "Include open-jar PAO symbol (or hourglass Best Before if shelf life ≤30 months) plus traceable batch/lot number." },
        { tag: "RP / MoCRA", title: "EU Responsible Person & US MoCRA Contact", detail: "EU requires CPNP notification & CPSR safety report; US MoCRA requires domestic address/phone/electronic contact for adverse events." },
      ],
      typographyPrintSpec: "Waterproof matte vinyl / BOPP on Avery 5160 / 5163 / L7160 · 300 DPI vector SVG & PDF.",
      databaseAttribution: "EU CosIng & PCPC INCI naming conventions built into Classic Manual Mode.",
      legalBoundary: "EU cosmetic sales require a signed Cosmetic Product Safety Report (CPSR) and CPNP portal notification; US soap exemptions apply strictly to true alkali-fat soaps making zero cosmetic/drug claims.",
    };
  }

  if (j === "iso" || preset.category === "garment") {
    return {
      jurisdiction: "Global Apparel — ISO 3758:2023, US FTC & EU Textile",
      statuteBadge: "ISO 3758:2023 · US 16 CFR Part 423 · EU 1007/2011",
      heading: "International Garment Care (ISO 3758), FTC & EU Fiber Content Rules",
      summary:
        "Apparel care labels sold internationally must present the 5 ISO 3758 care symbols in exact sequence (Washing → Bleaching → Drying → Ironing → Professional Textile Care), paired with descending fiber content percentages (EU Reg. 1007/2011 / US TFPIA), Country of Origin, and manufacturer RN/brand identifier.",
      mandatoryRules: [
        { tag: "ISO Order", title: "Strict 5-Symbol Care Sequence", detail: "Always rendered in statutory ISO 3758:2023 order: Wash Tub → Bleach Triangle → Drying Square → Iron → Professional Circle." },
        { tag: "16 CFR 423", title: "US FTC Care + RN & Country of Origin", detail: "US apparel requires permanent care instructions (symbols or text), fiber % descending, Country of Origin ('Made in ...'), and FTC RN or company name." },
        { tag: "EU 1007/2011", title: "EU Generic Fiber Names (100% Cotton)", detail: "List generic fiber names in descending percentage totaling 100% (e.g., '80% Cotton / 20% Recycled Polyester') in target EU Member State language." },
        { tag: "JIS L 0001", title: "Japan Care Symbol Alignment", detail: "Japan's JIS L 0001 aligns with ISO 3758 symbols and requires supplementary Japanese text for special handling plus Japanese importer contact." },
      ],
      typographyPrintSpec: "Pure vector SVG ready for satin/cotton sew-in label printers, heat-transfer vinyl, or hangtag PDFs.",
      databaseAttribution: "ISO 3758:2023 vector pictogram sequence + FTC/EU fiber rules.",
      legalBoundary: "Verify true textile fiber percentages via mill spec sheets and test wash durability before mass-producing woven sew-in labels.",
    };
  }

  return {
    jurisdiction: "United States (US) — FDA 2020 Nutrition Facts",
    statuteBadge: "21 CFR 101.9 · FASTER Act Big-9 (incl. Sesame)",
    heading: "US FDA 2020 Nutrition Facts (21 CFR 101.9) & FASTER Act Compliance",
    summary:
      "Pre-packaged food products sold in the United States must comply with FDA 21 CFR 101.9 (2020 Nutrition Facts format) and the FASTER Act: bold oversized Calories, realistic serving sizes, mandatory Added Sugars, Vitamin D, Calcium, Iron, and Potassium, descending weight ingredients, and Big-9 Allergen declaration (including Sesame).",
    mandatoryRules: [
      { tag: "21 CFR 101.9", title: "FDA 2020 Mandatory Nutrient Panel", detail: "Includes Total Fat, Sat Fat, Trans Fat, Cholesterol, Sodium, Total Carb, Dietary Fiber, Total & Added Sugars, Protein, Vit D, Calcium, Iron, and Potassium." },
      { tag: "Big-9 + Sesame", title: "FASTER Act Mandatory Allergen Statement", detail: "Automatically detects and prints 'Contains: Milk, Eggs, Fish, Crustacean Shellfish, Tree Nuts, Peanuts, Wheat, Soy, Sesame'." },
      { tag: "Rounding", title: "FDA Daily Values (2,000 kcal Reference)", detail: "Computes %DV against updated 2020 FDA reference daily values (e.g. 2,300 mg Sodium, 50 g Added Sugars, 28 g Fiber)." },
      { tag: "Net Wt + PDP", title: "Dual Net Weight (oz + g) & Maker Contact", detail: "Reserve bottom-panel space for FPLA dual imperial/metric net weight and US distributor/packer name, city, state, and ZIP." },
    ],
    typographyPrintSpec: "US Letter Avery 5160 (30-up), Avery 5163 (10-up), Avery 5164 (6-up) · 300 DPI vector PDF.",
    databaseAttribution: "USDA FoodData Central open reference tables + German BLS 4.0 & Japan MEXT cross-region database.",
    legalBoundary: "Cottage-food exemptions vary by US state; verify local Cottage Food Law revenue limits, allowed non-TCS foods, and mandatory 'Made in a home kitchen' disclaimers before selling.",
  };
}
