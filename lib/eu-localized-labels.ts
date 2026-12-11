import type { Locale } from "@/lib/i18n";
import type { LabelPresetConfig } from "@/lib/label-presets";

export type EuLocalizedLocale = "de" | "fr" | "es" | "pl" | "nl" | "it" | "sv" | "nb" | "da" | "fi";

export interface EuLocalizedLabelPage {
  locale: EuLocalizedLocale;
  inLanguage: string;
  countryNative: string;
  slug: string;
  layoutVariant: 0 | 1 | 2 | 3 | 4;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badgeText: string;
  footerLinkLabel: string;
  ogImage: string;
  ogAlt: string;
  ogCaption: string;
  breadcrumbHome: string;
  breadcrumbSection: string;
  trustBadges: [string, string, string, string];
  defaultConfig: LabelPresetConfig;
  whyHeading: string;
  whyLead: string;
  whyParagraphs: [string, string];
  checklist: [string, string, string, string, string];
  specTitle: string;
  specMetrics: [
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string },
  ];
  visualsHeading: string;
  visualsIntro: string;
  visuals: [
    { src: string; title: string; caption: string; alt: string },
    { src: string; title: string; caption: string; alt: string },
    { src: string; title: string; caption: string; alt: string },
  ];
  stepsHeading: string;
  stepsEyebrow: string;
  steps: [
    { num: string; title: string; detail: string },
    { num: string; title: string; detail: string },
    { num: string; title: string; detail: string },
  ];
  compliance: {
    heading: string;
    statuteBadge: string;
    summary: string;
    jurisdiction: string;
    typographyPrintSpec: string;
    databaseAttribution: string;
    legalBoundary: string;
    mandatoryRules: [
      { tag: string; title: string; detail: string },
      { tag: string; title: string; detail: string },
      { tag: string; title: string; detail: string },
      { tag: string; title: string; detail: string },
    ];
  };
  capabilitiesHeading: string;
  capabilities: [string, string, string, string, string, string];
  scopeHeading: string;
  inScopeTitle: string;
  inScope: [string, string, string, string];
  outScopeTitle: string;
  outScope: [string, string, string, string];
  personasHeading: string;
  personas: [
    { role: string; badge: string; scenario: string; outcome: string; takeaway: string },
    { role: string; badge: string; scenario: string; outcome: string; takeaway: string },
    { role: string; badge: string; scenario: string; outcome: string; takeaway: string },
  ];
  pricingHeading: string;
  pricingSub: string;
  faqHeading: string;
  faqs: [
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
    { q: string; a: string },
  ];
  noticeHeading: string;
  noticeBody: string;
  relatedHeading: string;
  ui: {
    statutoryBriefLabel: string;
    preLoadedLabel: string;
    keySpecsEyebrow: string;
    quickStartEyebrow: string;
    printReadyPill: string;
    jurisdictionSpecLabel: string;
    attributionLabel: string;
    boundaryLabel: string;
    scenarioLabel: string;
    outcomeLabel: string;
    takeawayLabel: string;
    oneTimeCreditsSuffix: string;
    choosePackPrefix: string;
    privacyLabel: string;
    termsLabel: string;
    stepPrefix: string;
    specimenPrefix: string;
  };
}

export const EU_LOCALIZED_PAGES: EuLocalizedLabelPage[] = [
  /* 0 — DE (Deutsch · Archetype 0) */
  {
    locale: "de",
    inLanguage: "de",
    countryNative: "Deutschland · DE",
    slug: "naehrwerttabelle-lmiv-rechner",
    layoutVariant: 0,
    title: "Nährwerttabelle LMIV Rechner (BLS 4.0) — 14 Allergene & Avery L7160 PDF",
    metaDescription:
      "Nährwerttabelle nach EU LMIV 1169/2011 und deutschem Bundeslebensmittelschlüssel BLS 4.0 berechnen. Big-7 Werte (kJ/kcal, Salz = Natrium × 2,5), 14 fettgedruckte Allergene & 300 DPI Avery L7160 A4-Bogen.",
    h1: "Nährwerttabelle LMIV Rechner (BLS 4.0) für Manufakturen",
    subtitle:
      "Berechnen Sie Big-7-Nährwerte je 100 g auf Basis des deutschen BLS 4.0, markieren Sie alle 14 LMIV-Allergene automatisch fett und drucken Sie passgenaue 300-DPI-Avery-L7160-A4-Bögen.",
    badgeText: "EU LMIV 1169/2011 · BLS 4.0 · Avery L7160",
    footerLinkLabel: "DE · Nährwerttabelle LMIV",
    ogImage: "/og/eu/de-naehrwerttabelle-lmiv-rechner.png",
    ogAlt: "LabelShelf Nährwerttabelle LMIV 1169/2011 Rechner mit BLS 4.0 und Avery L7160 A4 Druckbogen",
    ogCaption: "EU LMIV 1169/2011 Big-7 Musteretikett · BLS 4.0 · Avery Zweckform L7160 (21-fach A4)",
    breadcrumbHome: "Startseite",
    breadcrumbSection: "Europa & LMIV",
    trustBadges: [
      "EU LMIV 1169/2011 (Big-7)",
      "Deutscher BLS 4.0 (CC BY 4.0)",
      "14 Allergene automatisch fett",
      "Avery Zweckform L7160 A4 (300 DPI)",
    ],
    defaultConfig: {
      productName: "Dinkel-Walnuss Knuspermüsli",
      brandLine: "Mühlenbäckerei Vorrat · Deutschland",
      netWeightText: "Füllmenge: 400 g",
      batchCode: "L-2604-DE · MHD 12.2027",
      servingSizeG: 50,
      servingSizeLabel: "50 g Portion",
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
    whyHeading: "Warum deutsche Manufakturen unseren LMIV-Nährwertrechner statt Excel nutzen",
    whyLead:
      "Veraltete Tabellenkalkulationen vergessen die exakte Salz-Umrechnung (Natrium × 2,5), vernachlässigen die Pflichtreihenfolge der Big-7 oder zwingen kleine Betriebe in teure Monatsabos.",
    whyParagraphs: [
      "LabelShelf verbindet anerkannte Nährwertdaten aus dem deutschen Bundeslebensmittelschlüssel (BLS 4.0 unter CC BY 4.0) mit einer sofort druckbaren Etiketten-Engine. Sobald Sie Ihre Rezeptur grammgenau erfassen oder im KI-Modus einfügen, berechnet das Studio Brennwert in kJ und kcal, Fett, gesättigte Fettsäuren, Kohlenhydrate, Zucker, Eiweiß und Salz je 100 g.",
      "Gleichzeitig sortiert die Engine das Zutatenverzeichnis streng absteigend nach Gewichtsanteil und hebt alle 14 Hauptallergene nach Anhang II der LMIV typografisch hervor. Fertige Etiketten exportieren Sie ohne Abo auf DIN-A4-Klebeetiketten für Avery Zweckform L7160 (21 Etiketten pro Bogen) in 300 DPI.",
    ],
    checklist: [
      "Brennwert verpflichtend in kJ und kcal je 100 g in der obersten Tabellenzeile.",
      "Exakte Big-7 Reihenfolge gemäß Anhang XV der Verordnung (EU) Nr. 1169/2011.",
      "Automatische Salzberechnung über die gesetzliche Formel Natrium (mg) × 2,5 ÷ 1000.",
      "Alle 14 LMIV-Allergene (inkl. Gluten, Schalenfrüchte, Milch, Senf, Sellerie) fett markiert.",
      "Mindestschriftgröße 1,2 mm x-Höhe und millimeterexakter Avery L7160 A4-Bogen.",
    ],
    specTitle: "LMIV- & Druckspezifikation Deutschland",
    specMetrics: [
      { label: "Rechtsgrundlage", value: "VO (EU) 1169/2011 (LMIV)" },
      { label: "Nährwertdatenbank", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergenprüfung", value: "Anhang II · EU-14 fett" },
      { label: "A4-Etikettenbogen", value: "Avery L7160 (21-fach · 300 DPI)" },
    ],
    visualsHeading: "LMIV-Nährwerttabelle, Allergen-Hervorhebung & Avery L7160 Druckansicht",
    visualsIntro:
      "Prüfen Sie vor dem Druck, wie Brennwert, Big-7-Zeilen, absteigende Zutatenlisten und 21-fach A4-Bögen gestochen scharf gerendert werden.",
    visuals: [
      {
        src: "/img-eu/de-naehrwerttabelle-lmiv-rechner/label.webp",
        title: "Big-7 Nährwerttabelle je 100 g (kJ/kcal)",
        caption: "Kontraststarke LMIV-Tabelle mit Brennwert, gesättigten Fettsäuren, Zucker, Eiweiß und Salz.",
        alt: "Deutsche LMIV Big-7 Nährwerttabelle je 100 g mit kJ und kcal",
      },
      {
        src: "/img-eu/de-naehrwerttabelle-lmiv-rechner/allergens.webp",
        title: "Gewichtssortierung & 14 Allergene fett",
        caption: "Automatische Absteigend-Sortierung nach Rohstoffgewicht mit hervorgehobenen Allergenen.",
        alt: "Zutatenverzeichnis mit absteigender Gewichtssortierung und fettgedruckten EU-14 Allergenen",
      },
      {
        src: "/img-eu/de-naehrwerttabelle-lmiv-rechner/sheet.webp",
        title: "Avery Zweckform L7160 A4 (3×7 Raster)",
        caption: "Millimetergenaue 63,5 × 38,1 mm Positionierung für 21 Klebeetiketten je DIN-A4-Bogen.",
        alt: "Avery L7160 DIN A4 21-fach Etikettenbogen in 300 DPI",
      },
    ],
    stepsHeading: "In 3 Schritten zur rechtssicheren LMIV-Nährwerttabelle",
    stepsEyebrow: "3-Schritte-Workflow",
    steps: [
      {
        num: "01",
        title: "Zutaten grammgenau wählen oder Rezept einfügen",
        detail:
          "Suchen Sie Rohstoffe direkt in unserer BLS-4.0- und USDA-Datenbank oder nutzen Sie den KI-Modus für freie Küchenrezepte mit automatischer Grammumrechnung.",
      },
      {
        num: "02",
        title: "Big-7 Werte, Salz & 14 Allergene prüfen",
        detail:
          "Kontrollieren Sie Brennwert (kJ/kcal), Salzgehalt (Natrium × 2,5), fettgedruckte Allergene sowie QUID-Anteile wertgebender Zutaten direkt in der Live-Vorschau.",
      },
      {
        num: "03",
        title: "300-DPI-PDF für Avery L7160 oder Vektor-SVG drucken",
        detail:
          "Laden Sie einzelne Vektor-Etiketten für Rollendruckereien oder fertige 21-fach A4-PDF-Bögen herunter und sichern Sie das Rezept in Ihrer Bibliothek.",
      },
    ],
    compliance: {
      heading: "Gesetzliche LMIV-Anforderungen in Deutschland (BMEL & Lebensmittelüberwachung)",
      statuteBadge: "VO (EU) 1169/2011 · Art. 31 Abs. 4 · BLS 4.0",
      summary:
        "Vorverpackte Lebensmittel im deutschen Handel und Online-Shop unterliegen der EU-Lebensmittelinformationsverordnung (LMIV). Artikel 31 Absatz 4 erlaubt ausdrücklich die Berechnung aus allgemein anerkannten Nährwertdatenbanken wie dem deutschen BLS 4.0.",
      jurisdiction: "Deutschland (DE) — LMIV & Lebensmittelüberwachung der Bundesländer",
      typographyPrintSpec: "DIN A4 Avery Zweckform L7160 (63,5 × 38,1 mm) · ≥1,2 mm x-Höhe · 300 DPI PDF",
      databaseAttribution: "Bundeslebensmittelschlüssel (BLS 4.0, CC BY 4.0 — Max Rubner-Institut) & USDA FDC.",
      legalBoundary:
        "Bei starkem Wasserverlust beim Backen oder Einkochen berücksichtigen Sie bitte den Ausbeutefaktor; Bio-Kennzeichnungen erfordern zusätzlich die DE-ÖKO-Kontrollstellennummer.",
      mandatoryRules: [
        {
          tag: "Big-7 Pflicht",
          title: "Unveränderliche Reihenfolge je 100 g / 100 ml",
          detail: "Brennwert (kJ/kcal), Fett, davon gesättigte Fettsäuren, Kohlenhydrate, davon Zucker, Eiweiß, Salz.",
        },
        {
          tag: "Anhang II",
          title: "Typografische Hervorhebung der 14 Hauptallergene",
          detail: "Glutenhaltiges Getreide, Schalenfrüchte, Milch, Eier, Soja, Senf, Sellerie, Sesam, Lupinen und Sulfite müssen optisch hervorstechen.",
        },
        {
          tag: "Art. 13 LMIV",
          title: "Mindestschriftgröße 1,2 mm x-Höhe",
          detail: "Pflichtangaben müssen gut lesbar in mindestens 1,2 mm x-Höhe gedruckt sein (0,9 mm nur bei größter Oberfläche < 80 cm²).",
        },
        {
          tag: "QUID & FBO",
          title: "QUID-Prozentangabe, MHD & Anschrift",
          detail: "Betonte Zutaten (z. B. Walnüsse im Produktnamen) erfordern Prozentangaben; ergänzen Sie MHD, Losnummer und Ihre Unternehmensanschrift.",
        },
      ],
    },
    capabilitiesHeading: "Leistungsumfang für deutsche Feinkost-, Bäckerei- & Honig-Etiketten",
    capabilities: [
      "Rechnerische Ermittlung aller Big-7-Nährwerte je 100 g und je Portion nach Art. 31 Abs. 4 LMIV.",
      "Integrierte BLS-4.0-Referenzwerte für Dinkelmehl, Roggenmehl, Blütenhonig, Haselnüsse, Olivenöl u. v. m.",
      "Automatische Gewichts-Sortierung des Zutatenverzeichnisses mit exakter Prozentanzeige für QUID.",
      "Sofortige Fettmarkierung aller 14 europäischen Allergene inklusive Schalenfrüchten und Glutenarten.",
      "Prüfung typischer nährwertbezogener Angaben (z. B. zuckerarm, Proteinquelle, Ballaststoffquelle).",
      "Export als druckfertiger 300-DPI Avery L7160 A4-Bogen oder skalierbare SVG-Vektorgrafik.",
    ],
    scopeHeading: "Was der Rechner abdeckt — und wo eine fachliche Prüfung nötig ist",
    inScopeTitle: "Im LabelShelf LMIV-Studio enthalten",
    inScope: [
      "Sofortige Big-7-Berechnung auf Basis von BLS 4.0 (CC BY 4.0) und USDA FoodData Central.",
      "Eigene Zutaten mit individuellen Lieferantenspezifikationen in wenigen Sekunden ergänzbar.",
      "Normgerechte Salzberechnung (Natrium × 2,5) und automatische Allergen-Hervorhebung.",
      "Einmalige, zeitlich unbegrenzte Credit-Pakete ohne monatliche Abo-Bindung.",
    ],
    outScopeTitle: "Grenzen & gesetzliche Eigenverantwortung",
    outScope: [
      "Ersetzt keine akkreditierte Laboranalyse bei komplexen Fermentations- oder Frittierprozessen.",
      "Vergibt keine GS1-GTIN/EAN-Barcodes und meldet keine Bio-Zertifizierungen an Kontrollstellen.",
      "Rechtliche Endabnahme von Health Claims (HCVO) obliegt dem Lebensmittelunternehmer.",
      "Für Kühl- und Feuchtwaren empfehlen wir wasserfestes mattes Polyester- oder Vinyl-Etikettenpapier.",
    ],
    personasHeading: "Für welche deutschen Betriebe dieses LMIV-Tool entwickelt wurde",
    personas: [
      {
        role: "Feinkost- & Fruchtaufstrich-Manufaktur",
        badge: "Hofladen & Online-Shop",
        scenario: "Produziert saisonale Fruchtaufstriche, Chutneys und Pestos in Kleinserien ab 50 Gläsern.",
        outcome: "Berechnet jede Sorte in drei Minuten über BLS 4.0 und druckt 21-fach Avery-L7160-Bögen selbst.",
        takeaway: "Spart dreistellige Agentur- und Laborkosten bei jedem Saisonwechsel.",
      },
      {
        role: "Handwerksbäckerei & Müsli-Rösterei",
        badge: "Gluten & Schalenfrüchte",
        scenario: "Verpackt Dinkel-Granola, Knäckebröd und Gebäckbeutel für regionale Bio-Läden.",
        outcome: "Hält Gluten- und Nuss-Allergene automatisch fett hervorgehoben und prüft Ballaststoff-Schwellen.",
        takeaway: "Kein Übersehen einzelner Allergene bei Rezepturanpassungen.",
      },
      {
        role: "Direktvermarkter & Imkerei",
        badge: "Avery L7160 A4 Druck",
        scenario: "Benötigt saubere Rückenetiketten mit Nährwerten, Losnummer und Füllmenge für Honig-Spezialitäten.",
        outcome: "Speichert alle Sorten in der Cloud-Bibliothek und druckt Chargen-Updates sofort nach.",
        takeaway: "Einheitliches, verkaufsfertiges Etikettenbild im Regal.",
      },
    ],
    pricingHeading: "Einmalige Credit-Pakete — kein Monatsabo für Ihre Etiketten",
    pricingSub:
      "Berechnen Sie Nährwerte, testen Sie Rezepturen und prüfen Sie Allergene dauerhaft kostenlos. Credits benötigen Sie erst für wasserzeichenfreie 300-DPI-Druckbögen — ohne Verfallsdatum.",
    faqHeading: "Häufige Fragen zum LMIV-Nährwertrechner (Deutschland)",
    faqs: [
      {
        q: "Ist die Berechnung aus dem BLS 4.0 nach deutschem Recht zulässig?",
        a: "Ja. Artikel 31 Absatz 4 der Verordnung (EU) Nr. 1169/2011 (LMIV) nennt die Berechnung aus allgemein nachgewiesenen und akzeptierten Daten — wie dem Bundeslebensmittelschlüssel (BLS 4.0) — ausdrücklich als zulässige Methode neben Laboranalysen.",
      },
      {
        q: "Wie berechnet LabelShelf den Salzgehalt für die deutsche Nährwerttabelle?",
        a: "Genau nach Anhang I Nr. 11 LMIV: Gesamtnatrium aus allen Zutaten multipliziert mit dem Faktor 2,5. So vermeiden Sie zu niedrige Salzangaben durch Backpulver, Milchpulver oder Würzpasten.",
      },
      {
        q: "Werden alle 14 europäischen Allergene automatisch erkannt?",
        a: "Ja. Alle 14 Allergengruppen aus Anhang II LMIV werden im absteigend sortierten Zutatenverzeichnis automatisch erkannt und typografisch hervorgehoben.",
      },
      {
        q: "Passt der PDF-Export exakt auf Avery Zweckform L7160 A4-Bögen?",
        a: "Ja. Die Vorlage Avery L7160 ist mit den exakten DIN-A4-Maßen (21 Etiketten à 63,5 × 38,1 mm, 3×7 Raster) kalibriert. Drucken Sie im PDF-Viewer einfach bei 100 % Skalierung.",
      },
      {
        q: "Kann ich eigene Lieferanten-Rohstoffe mit individuellen Nährwerten anlegen?",
        a: "Ja. Im klassischen Modus fügen Sie eigene Zutaten samt Namen, Grammgewicht und Brennwert direkt Ihrer Rezeptur hinzu.",
      },
      {
        q: "Muss ich für kleine Chargen ein monatliches Abo abschließen?",
        a: "Nein. LabelShelf arbeitet ausschließlich mit einmaligen Credit-Paketen ab 9 USD, die niemals verfallen.",
      },
    ],
    noticeHeading: "Hinweis zu Datenquellen & Lebensmittelrecht",
    noticeBody:
      "Die Berechnungen stützen sich auf offene Referenzdaten des Bundeslebensmittelschlüssels (BLS 4.0, CC BY 4.0 — Max Rubner-Institut), USDA FoodData Central und MEXT. Lebensmittelunternehmer bleiben für Endprüfung, Kochverluste, MHD und vollständige Pflichtangaben verantwortlich.",
    relatedHeading: "Weitere europäische & nordische LMIV-Etikettenrechner",
    ui: {
      statutoryBriefLabel: "Rechtsüberblick",
      preLoadedLabel: "Vorausgewählter Standard",
      keySpecsEyebrow: "Technische Kennzahlen",
      quickStartEyebrow: "Schnellstart in 3 Schritten",
      printReadyPill: "300 DPI Druckbereit",
      jurisdictionSpecLabel: "Rechtsraum & Druckformat",
      attributionLabel: "Datenquelle",
      boundaryLabel: "Verantwortungsgrenze",
      scenarioLabel: "Ausgangslage",
      outcomeLabel: "Ergebnis",
      takeawayLabel: "Vorteil",
      oneTimeCreditsSuffix: "einmalig · Credits",
      choosePackPrefix: "Paket wählen:",
      privacyLabel: "Datenschutz",
      termsLabel: "Nutzungsbedingungen",
      stepPrefix: "SCHRITT",
      specimenPrefix: "MUSTER",
    },
  },

  /* 1 — FR (Français · Archetype 1) */
  {
    locale: "fr",
    inLanguage: "fr",
    countryNative: "France · FR",
    slug: "etiquette-nutritionnelle-inco",
    layoutVariant: 1,
    title: "Étiquette Nutritionnelle INCO (UE 1169/2011) — 14 Allergènes & Avery L7160",
    metaDescription:
      "Créez votre tableau nutritionnel conforme au règlement européen INCO 1169/2011 (DGCCRF) : valeurs pour 100 g en kJ/kcal, calcul du sel (sodium × 2,5), 14 allergènes en gras et planches Avery L7160 A4 300 DPI.",
    h1: "Générateur d'Étiquette Nutritionnelle INCO 1169/2011",
    subtitle:
      "Calculez automatiquement les valeurs nutritionnelles Big-7 pour 100 g, mettez en gras les 14 allergènes réglementaires et imprimez vos planches A4 Avery L7160 à 300 DPI.",
    badgeText: "Règlement INCO 1169/2011 · DGCCRF · A4 L7160",
    footerLinkLabel: "FR · Étiquette INCO",
    ogImage: "/og/eu/fr-etiquette-nutritionnelle-inco.png",
    ogAlt: "Générateur d'étiquette nutritionnelle INCO 1169/2011 avec 14 allergènes en gras et planche A4 Avery L7160",
    ogCaption: "Tableau nutritionnel INCO 1169/2011 pour 100 g · 14 allergènes · Planche A4 Avery L7160",
    breadcrumbHome: "Accueil",
    breadcrumbSection: "Europe & INCO",
    trustBadges: [
      "Règlement UE INCO 1169/2011",
      "Calcul Sel = Sodium × 2,5",
      "14 Allergènes en gras auto",
      "Planche A4 Avery L7160 (300 DPI)",
    ],
    defaultConfig: {
      productName: "Pâte à Tartiner Noisette Cacao",
      brandLine: "Atelier du Garde-Manger · France",
      netWeightText: "Poids net : 220 g e",
      batchCode: "Lot L2604-FR · DDM 10/2027",
      servingSizeG: 20,
      servingSizeLabel: "1 portion (20 g)",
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
    whyHeading: "Pourquoi les artisans alimentaires choisissent notre générateur INCO",
    whyLead:
      "Concevoir un tableau nutritionnel conforme à la DGCCRF sur tableur prend des heures et expose aux erreurs d'arrondi, de sel ou d'oubli d'allergènes majeurs.",
    whyParagraphs: [
      "LabelShelf calcule automatiquement les sept mentions obligatoires du règlement INCO (UE n° 1169/2011) pour 100 g : énergie en kJ et kcal, matières grasses, dont acides gras saturés, glucides, dont sucres, protéines et sel (sodium × 2,5). Les données s'appuient sur des tables publiques de référence européennes (BLS 4.0) et USDA.",
      "La liste d'ingrédients est triée par ordre décroissant de poids à la mise en œuvre, avec mise en gras automatique des 14 allergènes majeurs (fruits à coque, lait, soja, gluten, moutarde, sésame...). Exportez ensuite vos étiquettes prêtes à coller sur planches A4 Avery L7160 (21 par feuille) en PDF 300 DPI.",
    ],
    checklist: [
      "Énergie affichée simultanément en kJ et kcal pour 100 g.",
      "Ordre réglementaire strict des 7 lignes nutritionnelles INCO.",
      "Conversion automatique du sodium en sel selon la formule officielle × 2,5.",
      "Mise en valeur typographique (gras/majuscules) des 14 allergènes Annexe II.",
      "Hauteur de x ≥ 1,2 mm et calibrage exact A4 Avery L7160 (63,5 × 38,1 mm).",
    ],
    specTitle: "Spécifications Réglementaires & Impression France",
    specMetrics: [
      { label: "Réglementation", value: "Règlement INCO (UE) 1169/2011" },
      { label: "Tables de Référence", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergènes", value: "14 Allergènes majeurs en gras" },
      { label: "Format Planche A4", value: "Avery L7160 (21/page · 300 DPI)" },
    ],
    visualsHeading: "Aperçus Visuels INCO : Tableau 100 g, Allergènes & Planche A4",
    visualsIntro:
      "Visualisez la mise en page haute netteté de votre étiquette nutritionnelle française, du tri des ingrédients et de l'imposition A4.",
    visuals: [
      {
        src: "/img-eu/fr-etiquette-nutritionnelle-inco/label.webp",
        title: "Tableau Nutritionnel INCO pour 100 g",
        caption: "Mise en page conforme avec kJ/kcal, acides gras saturés, sucres, protéines et sel.",
        alt: "Exemple de tableau nutritionnel français INCO 1169/2011 pour 100 g",
      },
      {
        src: "/img-eu/fr-etiquette-nutritionnelle-inco/allergens.webp",
        title: "Tri pondéral & 14 allergènes soulignés",
        caption: "Classement décroissant automatique et mise en évidence des allergènes (NOISETTES, LAIT, SOJA).",
        alt: "Liste d'ingrédients triée par poids décroissant avec 14 allergènes en gras",
      },
      {
        src: "/img-eu/fr-etiquette-nutritionnelle-inco/sheet.webp",
        title: "Imposition A4 Avery L7160 (3 × 7)",
        caption: "21 étiquettes par page A4 au format 63,5 × 38,1 mm prêtes pour imprimante jet d'encre ou laser.",
        alt: "Planche d'étiquettes A4 Avery L7160 21 poses à 300 DPI",
      },
    ],
    stepsHeading: "Créer une étiquette alimentaire INCO conforme en 3 étapes",
    stepsEyebrow: "Chronologie en 3 étapes",
    steps: [
      {
        num: "01",
        title: "Saisissez votre recette en grammes ou en mode IA",
        detail:
          "Sélectionnez vos matières premières dans la base intégrée ou collez votre recette d'atelier dans le mode IA pour convertir automatiquement les quantités en grammes.",
      },
      {
        num: "02",
        title: "Vérifiez les valeurs pour 100 g et les 14 allergènes",
        detail:
          "Contrôlez en temps réel l'énergie kJ/kcal, le sel calculé, l'ordre décroissant des ingrédients, le pourcentage QUID et les allergènes mis en gras.",
      },
      {
        num: "03",
        title: "Exportez en PDF A4 Avery L7160 ou SVG vectoriel 300 DPI",
        detail:
          "Téléchargez une planche de 21 étiquettes prête à imprimer ou un fichier SVG vectoriel pour votre imprimeur de rouleaux.",
      },
    ],
    compliance: {
      heading: "Exigences du Règlement INCO (UE 1169/2011) contrôlées par la DGCCRF",
      statuteBadge: "UE 1169/2011 · INCO · DGCCRF · Info-tri",
      summary:
        "En France, la DGCCRF veille au strict respect du règlement INCO sur toutes les denrées préemballées : déclaration nutritionnelle pour 100 g, mention en français de tous les ingrédients, mise en valeur des 14 allergènes et lisibilité minimale de 1,2 mm.",
      jurisdiction: "France (FR) — Règlement INCO & contrôles DGCCRF",
      typographyPrintSpec: "Planche A4 Avery L7160 (63,5 × 38,1 mm) · Corps x ≥ 1,2 mm · PDF 300 DPI",
      databaseAttribution: "Tables ouvertes BLS 4.0 (CC BY 4.0) et USDA FoodData Central, compatibles méthodologie CIQUAL.",
      legalBoundary:
        "Pensez à ajouter sur votre emballage final la DDM/DLC, le numéro de lot, l'adresse de l'exploitant en France/UE et, pour les emballages ménagers français, le logo Triman et son Info-tri.",
      mandatoryRules: [
        {
          tag: "Art. 30 INCO",
          title: "Déclaration Nutritionnelle Obligatoire (Big-7)",
          detail: "Énergie (kJ/kcal), Matières grasses, dont acides gras saturés, Glucides, dont sucres, Protéines, Sel pour 100 g ou 100 ml.",
        },
        {
          tag: "Annexe II",
          title: "14 Allergènes à Déclaration Obligatoire",
          detail: "Chaque allergène présent doit être distingué dans la liste d'ingrédients (gras, italique ou capitales).",
        },
        {
          tag: "Art. 22 QUID",
          title: "Pourcentage d'Ingrédient Mis en Avant",
          detail: "Si un ingrédient figure dans la dénomination (ex. « aux noisettes »), son pourcentage pondéral doit être indiqué.",
        },
        {
          tag: "Art. 13 INCO",
          title: "Lisibilité Minimale 1,2 mm (hauteur de x)",
          detail: "Taille minimale obligatoire de 1,2 mm (0,9 mm uniquement si la plus grande face est inférieure à 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Tout ce que vous pouvez calculer et imprimer pour vos produits français",
    capabilities: [
      "Calcul instantané pour 100 g et par portion des 7 valeurs obligatoires INCO en kJ et kcal.",
      "Conversion automatique du sodium en sel (× 2,5) conforme à l'annexe I du règlement 1169/2011.",
      "Classement automatique des ingrédients par poids décroissant avec calcul des pourcentages QUID.",
      "Détection et mise en gras automatiques des 14 allergènes réglementaires européens.",
      "Vérification des allégations nutritionnelles (faible teneur en sucres, source de protéines ou fibres).",
      "Imposition PDF 300 DPI calibrée pour planches A4 Avery L7160 (21 poses) et export SVG.",
    ],
    scopeHeading: "Périmètre inclus et responsabilités de l'exploitant alimentaire",
    inScopeTitle: "Inclus dans l'atelier INCO LabelShelf",
    inScope: [
      "Calcul théorique conforme à l'article 31 § 4 du règlement INCO à partir de bases officielles.",
      "Ajout rapide d'ingrédients personnalisés à partir des fiches techniques fournisseurs.",
      "Rendu typographique net des tableaux nutritionnels et des allergènes en gras.",
      "Crédits à l'acte sans abonnement pour imprimer uniquement lors de vos productions.",
    ],
    outScopeTitle: "Points à valider hors générateur",
    outScope: [
      "Ne remplace pas une analyse en laboratoire si la cuisson modifie fortement l'humidité ou les lipides.",
      "Ne génère pas de codes-barres EAN-13 GS1 ni la signalétique réglementaire Triman / Info-tri.",
      "Les allégations santé (règlement 1924/2006) doivent être validées avant impression commerciale.",
      "Vérifiez la mention exacte du pays d'origine pour le miel, l'huile d'olive ou les viandes.",
    ],
    personasHeading: "Conçu pour les artisans, épiceries fines et producteurs français",
    personas: [
      {
        role: "Confiturier & Artisan Chocolatier",
        badge: "Pots & Tablettes",
        scenario: "Doit étiqueter 12 parfums de confitures et pâtes à tartiner pour les marchés et boutiques.",
        outcome: "Calcule chaque recette en 3 minutes et imprime ses contre-étiquettes A4 Avery L7160 en interne.",
        takeaway: "Évite les coûts récurrents d'agence à chaque nouvelle récolte.",
      },
      {
        role: "Biscuiterie & Boulangerie Artisanale",
        badge: "Allergènes & QUID",
        scenario: "Vend des sablés, granolas et pains spéciaux emballés contenant gluten, œufs, lait et fruits à coque.",
        outcome: "Met automatiquement en gras chaque allergène et affiche les pourcentages QUID exacts.",
        takeaway: "Conformité sereine face aux contrôles DGCCRF.",
      },
      {
        role: "Torréfacteur & Épicerie Fine Locale",
        badge: "Séries Courtes",
        scenario: "Lance régulièrement des éditions saisonnières en petites quantités de 30 à 100 sachets.",
        outcome: "Duplique ses recettes enregistrées et exporte une planche 300 DPI prête en quelques clics.",
        takeaway: "Zéro gaspillage de rouleaux pré-imprimés.",
      },
    ],
    pricingHeading: "Packs de crédits à l'acte — sans aucun abonnement mensuel",
    pricingSub:
      "Testez vos recettes, vérifiez vos allergènes et ajustez votre tableau nutritionnel gratuitement. Utilisez un crédit uniquement pour exporter un PDF 300 DPI ou SVG sans filigrane.",
    faqHeading: "Questions fréquentes sur l'étiquetage nutritionnel INCO",
    faqs: [
      {
        q: "Le calcul à partir de tables nutritionnelles est-il accepté par la DGCCRF ?",
        a: "Oui. L'article 31 § 4 du règlement INCO autorise explicitement l'établissement des valeurs nutritionnelles par calcul à partir de données généralement établies et acceptées, en alternative à l'analyse en laboratoire.",
      },
      {
        q: "Comment est calculée la ligne Sel dans le tableau INCO ?",
        a: "Conformément à l'annexe I du règlement 1169/2011, le sel équivalent est calculé automatiquement selon la formule : sel = sodium × 2,5.",
      },
      {
        q: "Les 14 allergènes sont-ils mis en gras automatiquement ?",
        a: "Oui. Tous les ingrédients contenant l'un des 14 allergènes de l'annexe II sont automatiquement distingués en gras et capitales dans la liste d'ingrédients.",
      },
      {
        q: "Quel format de papier autocollant A4 fonctionne le mieux en France ?",
        a: "Les planches A4 Avery L7160 (21 étiquettes de 63,5 × 38,1 mm) sont pré-calibrées à 300 DPI. Imprimez simplement à taille réelle (100 %).",
      },
      {
        q: "Puis-je ajouter un ingrédient avec la fiche technique de mon fournisseur ?",
        a: "Oui. L'éditeur manuel permet d'ajouter n'importe quel ingrédient personnalisé avec son grammage et sa valeur énergétique.",
      },
      {
        q: "Les crédits achetés expirent-ils ?",
        a: "Non, les packs de crédits LabelShelf sont valables à vie et sans renouvellement automatique.",
      },
    ],
    noticeHeading: "Mention sur les données de référence et la conformité",
    noticeBody:
      "LabelShelf utilise des bases ouvertes reconnues (BLS 4.0 CC BY 4.0, USDA FoodData Central, MEXT). L'exploitant du secteur alimentaire reste responsable de la validation finale de l'emballage, des pertes à la cuisson et des mentions nationales (DDM/DLC, lot, Info-tri).",
    relatedHeading: "Autres générateurs d'étiquettes nutritionnelles en Europe",
    ui: {
      statutoryBriefLabel: "Synthèse Réglementaire",
      preLoadedLabel: "Norme Préchargée",
      keySpecsEyebrow: "Spécifications Clés",
      quickStartEyebrow: "Démarrage en 3 Étapes",
      printReadyPill: "Prêt à Imprimer 300 DPI",
      jurisdictionSpecLabel: "Juridiction & Impression",
      attributionLabel: "Sources de Données",
      boundaryLabel: "Responsabilité Légale",
      scenarioLabel: "Contexte",
      outcomeLabel: "Résultat",
      takeawayLabel: "Bénéfice",
      oneTimeCreditsSuffix: "achat unique · crédits",
      choosePackPrefix: "Choisir",
      privacyLabel: "Confidentialité",
      termsLabel: "Conditions d'utilisation",
      stepPrefix: "ÉTAPE",
      specimenPrefix: "APERÇU",
    },
  },

  /* 2 — ES (Español · Archetype 2) */
  {
    locale: "es",
    inLanguage: "es",
    countryNative: "España · ES",
    slug: "etiqueta-nutricional-alergenos",
    layoutVariant: 2,
    title: "Etiqueta Nutricional y Alérgenos UE 1169/2011 (AESAN) — Avery L7160 PDF",
    metaDescription:
      "Calcula la tabla nutricional por 100 g según el Reglamento UE 1169/2011 y AESAN: energía en kJ/kcal, sal (sodio × 2,5), 14 alérgenos destacados en negrita y pliegos A4 Avery L7160 a 300 DPI.",
    h1: "Generador de Etiqueta Nutricional y 14 Alérgenos (AESAN / UE)",
    subtitle:
      "Calcula automáticamente la información nutricional Big-7 por 100 g, resalta en negrita los 14 alérgenos obligatorios y exporta hojas A4 Avery L7160 listas para imprimir a 300 DPI.",
    badgeText: "AESAN · Reg. UE 1169/2011 · 14 Alérgenos",
    footerLinkLabel: "ES · Etiqueta Nutricional",
    ogImage: "/og/eu/es-etiqueta-nutricional-alergenos.png",
    ogAlt: "Generador de etiqueta nutricional española conforme a AESAN y Reglamento UE 1169/2011 con 14 alérgenos",
    ogCaption: "Información nutricional por 100 g (UE 1169/2011) · 14 Alérgenos · Pliego A4 Avery L7160",
    breadcrumbHome: "Inicio",
    breadcrumbSection: "Europa & AESAN",
    trustBadges: [
      "Reglamento UE 1169/2011 (AESAN)",
      "Conversión Sal = Sodio × 2,5",
      "14 Alérgenos en negrita auto",
      "Hojas A4 Avery L7160 (300 DPI)",
    ],
    defaultConfig: {
      productName: "Granola Artesanal de Almendra y Miel",
      brandLine: "Obrador de Despensa · España",
      netWeightText: "Peso neto: 350 g e",
      batchCode: "Lote L2604-ES · Cons. pref. 11/2027",
      servingSizeG: 45,
      servingSizeLabel: "1 ración (45 g)",
      servingsPerContainer: 8,
      items: [
        { ingredientId: "rolled-oats", grams: 160 },
        { ingredientId: "raw-almonds", grams: 55 },
        { ingredientId: "raw-honey", grams: 50 },
        { ingredientId: "extra-virgin-olive-oil", grams: 24 },
        { ingredientId: "sesame-seeds", grams: 15 },
        { ingredientId: "cinnamon-ceylon", grams: 4 },
        { ingredientId: "sea-salt", grams: 2 },
      ],
    },
    whyHeading: "Por qué los obradores artesanales eligen este calculador frente a hojas manuales",
    whyLead:
      "Preparar la tabla nutricional y revisar alérgenos en hojas de cálculo genera errores de conversión de sodio a sal y descuidos tipográficos ante inspecciones de consumo.",
    whyParagraphs: [
      "LabelShelf integra datos oficiales de composición nutricional (BLS 4.0 europeo y USDA FoodData Central) para calcular de forma inmediata los 7 nutrientes obligatorios del Reglamento (UE) 1169/2011 por 100 g: valor energético en kJ y kcal, grasas, saturadas, hidratos de carbono, azúcares, proteínas y sal.",
      "Cada ingrediente se ordena de mayor a menor peso en el momento de su incorporación y los 14 alérgenos del Anexo II (gluten, frutos de cáscara, sésamo, leche, huevo, soja, sulfitos...) se destacan automáticamente. Después puedes descargar el archivo en SVG vectorial o en pliego A4 Avery L7160 a 300 DPI.",
    ],
    checklist: [
      "Valor energético expresado en kJ y kcal por cada 100 g en la primera fila.",
      "Orden legal exacto de las 7 líneas obligatorias del Reglamento UE 1169/2011.",
      "Cálculo automático de sal aplicando la fórmula reglamentaria sodio × 2,5.",
      "Resaltado tipográfico en negrita/mayúsculas para los 14 alérgenos del Anexo II.",
      "Tamaño de letra mínimo ≥ 1,2 mm (altura de la x) calibrado en hojas A4 Avery L7160.",
    ],
    specTitle: "Especificaciones Normativas y de Impresión España",
    specMetrics: [
      { label: "Marco Legal", value: "Reg. UE 1169/2011 · AESAN" },
      { label: "Base Nutricional", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Alérgenos", value: "14 Alérgenos Anexo II en negrita" },
      { label: "Pliego A4", value: "Avery L7160 (21/hoja · 300 DPI)" },
    ],
    visualsHeading: "Muestras Visuales: Tabla por 100 g, Alérgenos y Pliego A4",
    visualsIntro:
      "Comprueba cómo se presenta la información nutricional en español, el énfasis de alérgenos y la retícula milimétrica de 21 etiquetas por folio A4.",
    visuals: [
      {
        src: "/img-eu/es-etiqueta-nutricional-alergenos/label.webp",
        title: "Tabla de Información Nutricional (100 g)",
        caption: "Tipografía nítida en blanco y negro con kJ/kcal, grasas saturadas, azúcares, proteínas y sal.",
        alt: "Ejemplo de tabla de información nutricional española UE 1169/2011 por 100 g",
      },
      {
        src: "/img-eu/es-etiqueta-nutricional-alergenos/allergens.webp",
        title: "Orden decreciente y 14 alérgenos destacados",
        caption: "Detección automática de AVENA (GLUTEN), ALMENDRAS y SÉSAMO con peso porcentual.",
        alt: "Lista de ingredientes ordenada por peso con 14 alérgenos destacados en negrita",
      },
      {
        src: "/img-eu/es-etiqueta-nutricional-alergenos/sheet.webp",
        title: "Imposición A4 Avery L7160 (3 × 7)",
        caption: "21 etiquetas adhesivas de 63,5 × 38,1 mm listas para imprimir a escala 100 % en A4.",
        alt: "Pliego A4 Avery L7160 con 21 etiquetas nutricionales a 300 DPI",
      },
    ],
    stepsHeading: "Cómo crear tu etiqueta nutricional conforme a AESAN en 3 pasos",
    stepsEyebrow: "Proceso Rápido",
    steps: [
      {
        num: "01",
        title: "Introduce tu receta en gramos o pega tus notas en Modo IA",
        detail:
          "Elige ingredientes oficiales de la base de datos o pega tu receta en lenguaje natural para convertir tazas, cucharadas o unidades en gramos exactos.",
      },
      {
        num: "02",
        title: "Revisa la tabla por 100 g y los 14 alérgenos resaltados",
        detail:
          "Verifica energía kJ/kcal, sal (sodio × 2,5), porcentajes QUID para ingredientes destacados y advertencias de alérgenos en tiempo real.",
      },
      {
        num: "03",
        title: "Descarga el PDF A4 Avery L7160 o el vector SVG a 300 DPI",
        detail:
          "Imprime tus lotes directamente en la oficina o envía el SVG vectorial a tu imprenta de bobinas sin pagar suscripciones.",
      },
    ],
    compliance: {
      heading: "Normativa de Etiquetado Alimentario en España (AESAN y Reg. UE 1169/2011)",
      statuteBadge: "UE 1169/2011 · AESAN · RD 126/2015",
      summary:
        "En España, la Agencia Española de Seguridad Alimentaria y Nutrición (AESAN) supervisa el cumplimiento del Reglamento (UE) 1169/2011 para alimentos envasados, exigiendo tabla nutricional en español, listado de ingredientes con 14 alérgenos destacados, lote, fecha de duración mínima y razón social con dirección.",
      jurisdiction: "España (ES) — AESAN y Autoridades Autonómicas de Consumo",
      typographyPrintSpec: "Hoja A4 Avery L7160 (63,5 × 38,1 mm) · Altura de x ≥ 1,2 mm · PDF 300 DPI",
      databaseAttribution: "Bases oficiales abiertas BLS 4.0 (CC BY 4.0) y USDA FoodData Central.",
      legalBoundary:
        "Incluye siempre en el envase final el número de registro sanitario (RGSEAA) cuando aplique, el lote, la fecha de consumo preferente o caducidad y el origen si la ley sectorial lo exige (p. ej. miel o aceite de oliva).",
      mandatoryRules: [
        {
          tag: "Big-7 UE",
          title: "Información Nutricional Obligatoria por 100 g",
          detail: "Valor energético (kJ y kcal), grasas, saturadas, hidratos de carbono, azúcares, proteínas y sal en orden fijo.",
        },
        {
          tag: "14 Alérgenos",
          title: "Énfasis Tipográfico en Lista de Ingredientes",
          detail: "Obligatorio diferenciar claramente (negrita o mayúsculas) los 14 grupos alergénicos del Anexo II.",
        },
        {
          tag: "Art. 22 QUID",
          title: "Indicación Cuantitativa de Ingredientes (%)",
          detail: "Obligatoria cuando un ingrediente aparece en el nombre comercial (ej. «con almendra y miel»).",
        },
        {
          tag: "Art. 13 UE",
          title: "Legibilidad Mínima de 1,2 mm",
          detail: "Tamaño mínimo de la letra «x» de 1,2 mm (0,9 mm solo si la superficie mayor del envase es menor de 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Funciones clave para obradores, almazaras y marcas artesanales en España",
    capabilities: [
      "Cálculo automático de energía (kJ/kcal) y macronutrientes por 100 g y por ración según el Art. 31.4 UE.",
      "Fórmula oficial de conversión de sodio a sal (× 2,5) integrada en cada ingrediente.",
      "Ordenación descendente automática por peso con cálculo porcentual para requisitos QUID.",
      "Identificación y resaltado automático de los 14 alérgenos obligatorios en España y la UE.",
      "Auditoría orientativa de declaraciones nutricionales (bajo contenido de azúcar, fuente de fibra/proteínas).",
      "Exportación lista para imprimir en A4 Avery L7160 (21 etiquetas) o SVG vectorial a 300 DPI.",
    ],
    scopeHeading: "Qué cubre este estudio y qué debes verificar por tu cuenta",
    inScopeTitle: "Incluido en el Generador UE de LabelShelf",
    inScope: [
      "Cálculo teórico respaldado por tablas de composición reconocidas (BLS 4.0 y USDA).",
      "Alta de ingredientes propios con los datos exactos de la ficha técnica de tu proveedor.",
      "Formato limpio de tabla nutricional, lista de ingredientes y alérgenos destacados.",
      "Pagos únicos por créditos sin cuotas mensuales recurrentes.",
    ],
    outScopeTitle: "Límites y responsabilidad del operador alimentario",
    outScope: [
      "No sustituye ensayos de laboratorio cuando el horneado o secado altera drásticamente la humedad.",
      "No emite códigos de barras EAN-13 GS1 ni tramita inscripciones en el RGSEAA.",
      "Las declaraciones de propiedades saludables requieren validación legal según el Reg. 1924/2006.",
      "Para aceite de oliva o miel, recuerda incluir las menciones de origen y categoría comercial obligatorias.",
    ],
    personasHeading: "Productores y negocios en España que usan esta herramienta cada semana",
    personas: [
      {
        role: "Obrador de Granola, Galletas y Panadería",
        badge: "Gluten y Frutos Secos",
        scenario: "Comercializa bolsas artesanales en tiendas gourmet y mercados locales con múltiples recetas.",
        outcome: "Calcula los 7 valores nutricionales y destaca almendras, avena y sésamo sin errores manuales.",
        takeaway: "Etiquetas listas para imprimir la misma tarde de horneado.",
      },
      {
        role: "Almazara, Apicultor y Conservas Gourmet",
        badge: "Aceite · Miel · Mermeladas",
        scenario: "Necesita contraetiquetas limpias con tabla por 100 g/100 ml, lote y peso neto en formato A4.",
        outcome: "Guarda cada referencia en la biblioteca y reimprime pliegos Avery L7160 según la cosecha.",
        takeaway: "Ahorra costes de diseño en ediciones limitadas.",
      },
      {
        role: "Marca Indie de Snacks y Especias",
        badge: "Lotes Pequeños",
        scenario: "Testa nuevos sabores en tiradas cortas antes de invertir en grandes bobinas industriales.",
        outcome: "Exporta pliegos de 21 etiquetas a 300 DPI con nitidez profesional desde su propia impresora.",
        takeaway: "Lanza nuevos SKU sin mínimos de imprenta.",
      },
    ],
    pricingHeading: "Paquetes de créditos de pago único — sin suscripciones",
    pricingSub:
      "Calcula tablas nutricionales y revisa alérgenos gratis siempre que quieras. Solo consumes créditos al descargar PDF 300 DPI o SVG limpios — tus créditos nunca caducan.",
    faqHeading: "Preguntas frecuentes sobre etiquetas nutricionales en España",
    faqs: [
      {
        q: "¿Es legal calcular la tabla nutricional con tablas oficiales en lugar de laboratorio?",
        a: "Sí. El artículo 31.4 del Reglamento (UE) 1169/2011 permite expresamente calcular los valores medios a partir de datos generalmente establecidos y aceptados de los ingredientes empleados.",
      },
      {
        q: "¿Cómo se calcula la sal en la tabla española?",
        a: "Se calcula automáticamente multiplicando el contenido total de sodio por 2,5, conforme al Anexo I del Reglamento 1169/2011.",
      },
      {
        q: "¿Se resaltan automáticamente los 14 alérgenos exigidos por AESAN?",
        a: "Sí. El motor analiza todos los ingredientes de tu receta y resalta en negrita los 14 alérgenos obligatorios de la UE dentro de la lista de ingredientes.",
      },
      {
        q: "¿Qué papel adhesivo A4 funciona mejor para imprimir en España?",
        a: "El formato europeo Avery L7160 (21 etiquetas por hoja A4, 63,5 × 38,1 mm) está precalibrado a 300 DPI para imprimir al 100 % sin desajustes.",
      },
      {
        q: "¿Puedo añadir ingredientes personalizados con la ficha técnica de mi proveedor?",
        a: "Sí. Puedes introducir cualquier ingrediente personalizado con su peso en gramos y kilocalorías por 100 g directamente en el estudio.",
      },
      {
        q: "¿Caducan los créditos o existe renovación automática?",
        a: "No. Todos los packs son de pago único y tus créditos permanecen disponibles sin fecha de caducidad.",
      },
    ],
    noticeHeading: "Aviso legal y atribución de bases nutricionales",
    noticeBody:
      "LabelShelf emplea tablas abiertas de referencia (BLS 4.0 CC BY 4.0, USDA FoodData Central y MEXT). El operador alimentario es responsable de verificar el etiquetado definitivo, las mermas de cocción, el lote y las normas sectoriales vigentes en España.",
    relatedHeading: "Otros generadores europeos y nórdicos de etiquetas UE 1169/2011",
    ui: {
      statutoryBriefLabel: "Resumen Legal",
      preLoadedLabel: "Norma Preconfigurada",
      keySpecsEyebrow: "Datos Técnicos",
      quickStartEyebrow: "Inicio Rápido en 3 Pasos",
      printReadyPill: "Listo para 300 DPI",
      jurisdictionSpecLabel: "Jurisdicción y Formato",
      attributionLabel: "Fuentes de Datos",
      boundaryLabel: "Límite de Responsabilidad",
      scenarioLabel: "Escenario",
      outcomeLabel: "Resultado",
      takeawayLabel: "Clave",
      oneTimeCreditsSuffix: "pago único · créditos",
      choosePackPrefix: "Elegir",
      privacyLabel: "Privacidad",
      termsLabel: "Términos de uso",
      stepPrefix: "PASO",
      specimenPrefix: "MUESTRA",
    },
  },

  /* 3 — PL (Polski · Archetype 3) */
  {
    locale: "pl",
    inLanguage: "pl",
    countryNative: "Polska · PL",
    slug: "tabela-wartosci-odzywczych-etykieta",
    layoutVariant: 3,
    title: "Tabela Wartości Odżywczych UE 1169/2011 (GIS) — 14 Alergenów i Avery L7160",
    metaDescription:
      "Oblicz tabelę wartości odżywczych na 100 g zgodnie z rozporządzeniem UE 1169/2011 i wymogami GIS/IJHARS. Wartość energetyczna kJ/kcal, sól (sód × 2,5), 14 pogrubionych alergenów oraz arkusze A4 Avery L7160 300 DPI.",
    h1: "Kalkulator Tabeli Wartości Odżywczych i Etykiet UE 1169/2011",
    subtitle:
      "Oblicz automatycznie 7 obowiązkowych parametrów odżywczych na 100 g, posortuj składniki malejąco z pogrubieniem 14 alergenów i drukuj arkusze A4 Avery L7160 w 300 DPI.",
    badgeText: "GIS / IJHARS · UE 1169/2011 · 14 Alergenów",
    footerLinkLabel: "PL · Tabela Wartości Odżywczych",
    ogImage: "/og/eu/pl-tabela-wartosci-odzywczych-etykieta.png",
    ogAlt: "Kalkulator tabeli wartości odżywczych UE 1169/2011 zgodny z GIS i IJHARS z 14 alergenami",
    ogCaption: "Tabela wartości odżywczych w 100 g (UE 1169/2011) · 14 Alergenów · Arkusz A4 Avery L7160",
    breadcrumbHome: "Strona główna",
    breadcrumbSection: "Europa i GIS",
    trustBadges: [
      "Rozporządzenie UE 1169/2011 (GIS)",
      "Przelicznik Sól = Sód × 2,5",
      "14 Alergenów pogrubionych auto",
      "Arkusze A4 Avery L7160 (300 DPI)",
    ],
    defaultConfig: {
      productName: "Piernik Miodowo-Orzechowy z Żyta",
      brandLine: "Manufaktura Spiżarnia · Polska",
      netWeightText: "Masa netto: 320 g e",
      batchCode: "Partia L2604-PL · Najlepiej spożyć przed: 10.2027",
      servingSizeG: 40,
      servingSizeLabel: "1 porcja (40 g)",
      servingsPerContainer: 8,
      items: [
        { ingredientId: "rye-flour-dark", grams: 140 },
        { ingredientId: "raw-honey", grams: 85 },
        { ingredientId: "walnuts", grams: 40 },
        { ingredientId: "butter-unsalted", grams: 35 },
        { ingredientId: "whole-egg", grams: 50 },
        { ingredientId: "cinnamon-ceylon", grams: 5 },
        { ingredientId: "baking-powder", grams: 5 },
      ],
    },
    whyHeading: "Dlaczego polskie manufaktury wybierają ten kalkulator zamiast ręcznych arkuszy",
    whyLead:
      "Ręczne przeliczanie wartości odżywczych w Excelu często prowadzi do błędów przy przeliczniku soli, kolejności składników lub pominięcia alergenów kontrolowanych przez GIS i IJHARS.",
    whyParagraphs: [
      "LabelShelf wykorzystuje zweryfikowane europejskie i międzynarodowe tabele składu (BLS 4.0 CC BY 4.0 oraz USDA FoodData Central), aby błyskawicznie wyliczyć tabelę Big-7 na 100 g: wartość energetyczną w kJ i kcal, tłuszcz, kwasy tłuszczowe nasycone, węglowodany, cukry, białko oraz sól (sód × 2,5).",
      "Silnik porządkuje wykaz składników ściśle w kolejności malejącej według masy użytej przy produkcji i automatycznie wyróżnia wszystkie 14 alergenów z Załącznika II. Gotową etykietę wyeksportujesz jako wektor SVG lub arkusz A4 Avery L7160 (21 etykiet na arkuszu) w jakości 300 DPI.",
    ],
    checklist: [
      "Wartość energetyczna zawsze podana w kJ oraz kcal na 100 g w pierwszym wierszu.",
      "Ścisła kolejność 7 obowiązkowych pozycji według Załącznika XV UE 1169/2011.",
      "Automatyczne wyliczanie zawartości soli według wzoru: sól = sód × 2,5.",
      "Automatyczne pogrubienie wszystkich 14 alergenów (gluten, jaja, mleko, orzechy, sezam, gorczyca).",
      "Czytelność czcionki ≥ 1,2 mm (wysokość litery x) i dokładny układ A4 Avery L7160.",
    ],
    specTitle: "Specyfikacja Zgodności i Druku dla Polski",
    specMetrics: [
      { label: "Podstawa Prawna", value: "Rozp. UE 1169/2011 · GIS / IJHARS" },
      { label: "Baza Danych", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Alergeny", value: "14 Alergenów Zał. II (pogrubione)" },
      { label: "Arkusz A4", value: "Avery L7160 (21/arkusz · 300 DPI)" },
    ],
    visualsHeading: "Podgląd Etykiety: Tabela na 100 g, 14 Alergenów i Arkusz A4",
    visualsIntro:
      "Zobacz, jak prezentuje się gotowa polska tabela wartości odżywczych, wyróżnienie alergenów w składzie oraz siatka 21 etykiet na arkuszu A4.",
    visuals: [
      {
        src: "/img-eu/pl-tabela-wartosci-odzywczych-etykieta/label.webp",
        title: "Tabela Wartości Odżywczych w 100 g",
        caption: "Wyraźny, kontrastowy układ zgodny z wymogami IJHARS (kJ/kcal, kwasy nasycone, cukry, białko, sól).",
        alt: "Polska tabela wartości odżywczych na 100 g zgodna z UE 1169/2011",
      },
      {
        src: "/img-eu/pl-tabela-wartosci-odzywczych-etykieta/allergens.webp",
        title: "Sortowanie masowe i 14 alergenów",
        caption: "Automatyczne uszeregowanie malejące i wyróżnienie alergenów (ŻYTO/GLUTEN, ORZECHY WŁOSKIE, JAJA, MLEKO).",
        alt: "Wykaz składników w kolejności malejącej z pogrubionymi 14 alergenami",
      },
      {
        src: "/img-eu/pl-tabela-wartosci-odzywczych-etykieta/sheet.webp",
        title: "Arkusz A4 Avery L7160 (3 × 7)",
        caption: "21 naklejek o wymiarach 63,5 × 38,1 mm na jednym arkuszu A4 gotowych do druku w 300 DPI.",
        alt: "Arkusz A4 Avery L7160 z 21 etykietami wartości odżywczych w 300 DPI",
      },
    ],
    stepsHeading: "Jak przygotować etykietę zgodną z UE 1169/2011 w 3 krokach",
    stepsEyebrow: "3 Proste Kroki",
    steps: [
      {
        num: "01",
        title: "Dodaj składniki w gramach lub wklej przepis w Trybie AI",
        detail:
          "Wybierz surowce z wbudowanej bazy BLS 4.0 / USDA albo wklej notatkę recepturową do Trybu AI, który przeliczy miary kuchenne na gramy.",
      },
      {
        num: "02",
        title: "Sprawdź tabelę na 100 g, procenty QUID i alergeny",
        detail:
          "Zweryfikuj wartość energetyczną kJ/kcal, zawartość soli (sód × 2,5), pogrubione alergeny oraz automatyczną kolejność składników.",
      },
      {
        num: "03",
        title: "Pobierz arkusz PDF A4 Avery L7160 lub wektor SVG 300 DPI",
        detail:
          "Wydrukuj etykiety we własnej pracowni w skali 100 % lub przekaż plik SVG do drukarni rolowej.",
      },
    ],
    compliance: {
      heading: "Wymogi Znakowania Żywności w Polsce (GIS, IJHARS i UE 1169/2011)",
      statuteBadge: "UE 1169/2011 · GIS · IJHARS · QUID",
      summary:
        "W Polsce nadzór nad znakowaniem żywności sprawują IJHARS oraz Państwowa Inspekcja Sanitarna (GIS). Wszystkie środki spożywcze w opakowaniach muszą posiadać czytelną tabelę wartości odżywczych na 100 g w języku polskim, wykaz składników z wyróżnieniem 14 alergenów oraz dane podmiotu odpowiedzialnego.",
      jurisdiction: "Polska (PL) — Rozporządzenie UE 1169/2011 (GIS / IJHARS)",
      typographyPrintSpec: "Arkusz A4 Avery L7160 (63,5 × 38,1 mm) · wysokość x ≥ 1,2 mm · PDF 300 DPI",
      databaseAttribution: "Oficjalne otwarte bazy BLS 4.0 (CC BY 4.0) oraz USDA FoodData Central.",
      legalBoundary:
        "Pamiętaj o umieszczeniu na opakowaniu daty minimalnej trwałości lub terminu przydatności, numeru partii produkcyjnej, masy netto oraz pełnej nazwy i adresu podmiotu działającego na rynku spożywczym w Polsce/UE.",
      mandatoryRules: [
        {
          tag: "Big-7 UE",
          title: "Obowiązkowa Tabela Wartości Odżywczych",
          detail: "Wartość energetyczna (kJ/kcal), tłuszcz, w tym kwasy nasycone, węglowodany, w tym cukry, białko, sól.",
        },
        {
          tag: "14 Alergenów",
          title: "Wyraźne Wyróżnienie w Wykazie Składników",
          detail: "Alergeny z Załącznika II muszą odróżniać się krojem pisma (np. pogrubieniem lub wersalikami) od reszty składu.",
        },
        {
          tag: "Art. 22 QUID",
          title: "Ilościowe Podawanie Składników (%)",
          detail: "Gdy składnik występuje w nazwie produktu (np. «z miodem i orzechami»), należy podać jego udział procentowy.",
        },
        {
          tag: "Art. 13 UE",
          title: "Minimalna Wielkość Czcionki 1,2 mm",
          detail: "Wysokość małej litery «x» musi wynosić co najmniej 1,2 mm (0,9 mm tylko przy największej powierzchni < 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Możliwości kalkulatora dla polskich cukierni, pasiek i manufaktur",
    capabilities: [
      "Automatyczne obliczanie wartości odżywczych na 100 g i na porcję zgodnie z art. 31 ust. 4 UE 1169/2011.",
      "Poprawny przelicznik soli (sód × 2,5) zamiast amerykańskiego zapisu w miligramach sodu.",
      "Sortowanie składników malejąco według masy z podglądem udziału procentowego dla wymogu QUID.",
      "Automatyczne wykrywanie i pogrubianie wszystkich 14 alergenów wymaganych przez GIS i IJHARS.",
      "Wstępna weryfikacja oświadczeń żywieniowych (niska zawartość cukrów, źródło białka lub błonnika).",
      "Eksport arkusza 21 etykiet A4 Avery L7160 w 300 DPI lub czystego wektora SVG.",
    ],
    scopeHeading: "Zakres narzędzia i kwestie wymagające weryfikacji producenta",
    inScopeTitle: "Co otrzymujesz w studiu LabelShelf",
    inScope: [
      "Obliczenia oparte na uznanych tablicach wartości odżywczych (BLS 4.0 i USDA).",
      "Możliwość dodania własnych surowców na podstawie specyfikacji dostawcy.",
      "Gotowy układ tabeli Big-7, składu oraz wyróżnienia 14 alergenów.",
      "Jednorazowe pakiety kredytów bez abonamentu miesięcznego.",
    ],
    outScopeTitle: "Ograniczenia i obowiązki producenta",
    outScope: [
      "Nie zastępuje badań akredytowanego laboratorium, gdy obróbka termiczna istotnie zmienia wilgotność produktu.",
      "Nie przydziela kodów kreskowych EAN-13 GS1 ani nie rejestruje zakładu w rejestrze Sanepidu.",
      "Oświadczenia zdrowotne (Rozp. 1924/2006) wymagają odrębnej weryfikacji przed drukiem nakładu.",
      "Dla rolniczego handlu detalicznego (RHD) dodaj wymagane oznaczenia identyfikacyjne gospodarstwa.",
    ],
    personasHeading: "Kto w Polsce korzysta z naszego kreatora etykiet",
    personas: [
      {
        role: "Rzemieślnicza Piernikarnia i Cukiernia",
        badge: "Wypieki i Miód",
        scenario: "Przygotowuje sezonowe pierniki, granole i ciastka sprzedawane w delikatesach oraz online.",
        outcome: "Wylicza tabelę na 100 g, pogrubia gluten, jaja, mleko i orzechy oraz drukuje arkusze A4 L7160.",
        takeaway: "Zgodna etykieta gotowa w kilka minut przed każdą partią.",
      },
      {
        role: "Pasieka i Producent Przetworów (RHD)",
        badge: "Słoiki i Konfitury",
        scenario: "Wprowadza nowe smaki miodów z dodatkami, syropów i konfitur w krótkich seriach.",
        outcome: "Zapisuje receptury w bibliotece i generuje nowe arkusze 21-up bez płacenia grafikowi.",
        takeaway: "Spójna, profesjonalna etykieta na każdym słoiku.",
      },
      {
        role: "Mała Palarnia Kawy i Manufaktura Przypraw",
        badge: "Krótkie Serie",
        scenario: "Potrzebuje szybkich aktualizacji składu mieszanek z gorczycą, selerem lub sezamem.",
        outcome: "Automatycznie oznacza alergeny i drukuje ostre naklejki 300 DPI we własnym biurze.",
        takeaway: "Zero ryzyka pomyłki przy kontroli IJHARS.",
      },
    ],
    pricingHeading: "Jednorazowe pakiety kredytów — bez subskrypcji",
    pricingSub:
      "Obliczaj wartości odżywcze i sprawdzaj alergeny bezpłatnie. Kredyty wykorzystujesz dopiero przy pobieraniu czystych arkuszy 300 DPI PDF lub SVG — kredyty nigdy nie wygasają.",
    faqHeading: "Najczęstsze pytania o tabelę wartości odżywczych w Polsce",
    faqs: [
      {
        q: "Czy obliczanie tabeli z baz danych zamiast badań laboratoryjnych jest legalne w Polsce?",
        a: "Tak. Artykuł 31 ust. 4 rozporządzenia UE 1169/2011 wprost dopuszcza ustalanie wartości odżywczych poprzez obliczenia na podstawie ogólnie uznanych i przyjętych danych o składnikach.",
      },
      {
        q: "Jak wyliczana jest sól w tabeli wartości odżywczych?",
        a: "Zgodnie z Załącznikiem I do rozporządzenia UE 1169/2011 zawartość soli obliczana jest automatycznie ze wzoru: sól = sód × 2,5.",
      },
      {
        q: "Czy wszystkie 14 alergenów z Załącznika II są automatycznie pogrubiane?",
        a: "Tak. Kalkulator rozpoznaje składniki zawierające gluten, jaja, mleko, orzechy, soję, seler, gorczycę, sezam, łubin i siarczyny oraz wyróżnia je w wykazie składników.",
      },
      {
        q: "Na jakich arkuszach A4 najlepiej drukować etykiety w Polsce?",
        a: "Standardem są arkusze A4 Avery L7160 (21 etykiet 63,5 × 38,1 mm). Nasz eksport PDF 300 DPI jest dokładnie skalibrowany pod ten format przy wydruku 100 %.",
      },
      {
        q: "Czy mogę dodać własny surowiec z kartą charakterystyki od dostawcy?",
        a: "Tak. W trybie ręcznym możesz dodać dowolny składnik wraz z jego gramaturą oraz kalorycznością na 100 g.",
      },
      {
        q: "Czy wykupione kredyty mają termin ważności?",
        a: "Nie. Pakiety kredytów są jednorazowe i bezterminowe — bez żadnych automatycznych odnowień.",
      },
    ],
    noticeHeading: "Informacja o źródłach danych i zgodności prawnej",
    noticeBody:
      "Obliczenia bazują na otwartych tabelach BLS 4.0 (CC BY 4.0), USDA FoodData Central oraz MEXT. Producent żywności pozostaje odpowiedzialny za ostateczną weryfikację etykiety, ubytki termiczne, termin przydatności oraz wymogi GIS/IJHARS.",
    relatedHeading: "Inne europejskie i nordyckie kalkulatory etykiet UE 1169/2011",
    ui: {
      statutoryBriefLabel: "Skrót Prawny",
      preLoadedLabel: "Domyślny Standard",
      keySpecsEyebrow: "Kluczowe Parametry",
      quickStartEyebrow: "Szybki Start w 3 Krokach",
      printReadyPill: "Gotowe do Druku 300 DPI",
      jurisdictionSpecLabel: "Jurysdykcja i Format",
      attributionLabel: "Źródła Danych",
      boundaryLabel: "Zakres Odpowiedzialności",
      scenarioLabel: "Sytuacja",
      outcomeLabel: "Efekt",
      takeawayLabel: "Korzyść",
      oneTimeCreditsSuffix: "jednorazowo · kredytów",
      choosePackPrefix: "Wybierz",
      privacyLabel: "Polityka prywatności",
      termsLabel: "Regulamin",
      stepPrefix: "KROK",
      specimenPrefix: "WZÓR",
    },
  },

  /* 4 — NL (Nederlands · Archetype 4) */
  {
    locale: "nl",
    inLanguage: "nl",
    countryNative: "Nederland & België · NL",
    slug: "voedingswaardetabel-etiket-maken",
    layoutVariant: 4,
    title: "Voedingswaardetabel & Etiket Maken (NVWA / EU 1169/2011) — Avery L7160",
    metaDescription:
      "Maak een wettelijke voedingswaardetabel per 100 g volgens EU-verordening 1169/2011 en NVWA-richtlijnen: kJ/kcal, zout (natrium × 2,5), 14 vetgedrukte allergenen en 300 DPI Avery L7160 A4-vellen.",
    h1: "Voedingswaardetabel & Etiket Maken volgens EU 1169/2011 (NVWA)",
    subtitle:
      "Bereken automatisch de verplichte Big-7 voedingswaarden per 100 g, markeer de 14 allergenen vetgedrukt in de ingrediëntenlijst en print haarscherpe Avery L7160 A4-vellen op 300 DPI.",
    badgeText: "NVWA · EU 1169/2011 · 14 Allergenen · L7160",
    footerLinkLabel: "NL · Voedingswaardetabel",
    ogImage: "/og/eu/nl-voedingswaardetabel-etiket-maken.png",
    ogAlt: "Voedingswaardetabel en etiket maken volgens NVWA en EU 1169/2011 met 14 allergenen op Avery L7160 A4",
    ogCaption: "EU 1169/2011 voedingswaardetabel per 100 g · 14 Allergenen · Avery L7160 A4 (21 per vel)",
    breadcrumbHome: "Home",
    breadcrumbSection: "Europa & NVWA",
    trustBadges: [
      "EU 1169/2011 & NVWA-conform",
      "Zoutberekening = Natrium × 2,5",
      "14 Allergenen automatisch vet",
      "Avery L7160 A4-vellen (300 DPI)",
    ],
    defaultConfig: {
      productName: "Ambachtelijke Speculaas-Amandelkoek",
      brandLine: "Bakkerij Voorraad · Nederland",
      netWeightText: "Netto gewicht: 250 g e",
      batchCode: "Lot L2604-NL · THT 11-2027",
      servingSizeG: 30,
      servingSizeLabel: "1 portie (30 g)",
      servingsPerContainer: 8,
      items: [
        { ingredientId: "wheat-flour-all-purpose", grams: 125 },
        { ingredientId: "butter-unsalted", grams: 65 },
        { ingredientId: "brown-sugar", grams: 60 },
        { ingredientId: "raw-almonds", grams: 35 },
        { ingredientId: "whole-milk", grams: 15 },
        { ingredientId: "cinnamon-ceylon", grams: 6 },
        { ingredientId: "sea-salt", grams: 2 },
      ],
    },
    whyHeading: "Waarom ambachtelijke producenten deze voedingswaardecalculator kiezen",
    whyLead:
      "Handmatig rekenen in spreadsheets kost veel tijd en leidt vaak tot fouten bij de zoutomrekening, afnemende ingrediëntvolgorde of vergeten allergenen tijdens een NVWA-controle.",
    whyParagraphs: [
      "LabelShelf berekent met erkende open voedingswaardetabellen (BLS 4.0 CC BY 4.0 en USDA FoodData Central) direct alle zeven verplichte regels per 100 g: energie in kJ en kcal, vetten, waarvan verzadigde vetzuren, koolhydraten, waarvan suikers, eiwitten en zout.",
      "De ingrediëntendeclaratie wordt automatisch gesorteerd van hoogste naar laagste gewicht bij bereiding, waarbij de 14 wettelijke allergenen uit Bijlage II direct vetgedrukt worden weergegeven. Exporteer daarna uw printklare PDF op Avery L7160 A4 (21 etiketten per vel) in 300 DPI.",
    ],
    checklist: [
      "Energie altijd weergegeven in zowel kJ als kcal per 100 g.",
      "Vaste wettelijke volgorde van de Big-7 voedingswaardetabel (EU 1169/2011).",
      "Zout berekend via de officiële formule natrium × 2,5.",
      "Alle 14 allergenen (o.a. gluten, melk, noten, soja, mosterd, selderij, sesam) vetgedrukt.",
      "Minimale lettergrootte x-hoogte ≥ 1,2 mm en exact A4 Avery L7160 raster.",
    ],
    specTitle: "NVWA- & Drukspecificaties Nederland en Vlaanderen",
    specMetrics: [
      { label: "Wetgeving", value: "EU 1169/2011 · NVWA / FAVV" },
      { label: "Referentiedata", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergenen", value: "14 Allergenen Bijlage II vet" },
      { label: "A4-Etikettenvel", value: "Avery L7160 (21/vel · 300 DPI)" },
    ],
    visualsHeading: "Voorbeelden: Voedingswaardetabel, Allergenen & Avery L7160 Vel",
    visualsIntro:
      "Bekijk vooraf hoe uw Nederlandse etiket wordt opgemaakt met heldere typografie, vetgedrukte allergenen en millimeter-exacte A4-indeling.",
    visuals: [
      {
        src: "/img-eu/nl-voedingswaardetabel-etiket-maken/label.webp",
        title: "Voedingswaardetabel per 100 g (kJ/kcal)",
        caption: "Strakke zwart-wit opmaak met alle 7 verplichte voedingswaarden in de juiste volgorde.",
        alt: "Nederlandse voedingswaardetabel per 100 g volgens EU 1169/2011 en NVWA",
      },
      {
        src: "/img-eu/nl-voedingswaardetabel-etiket-maken/allergens.webp",
        title: "Gewichtsvolgorde & 14 allergenen vet",
        caption: "Automatische sortering op receptgewicht met vetgedrukte TARWE (GLUTEN), MELK en AMANDELEN.",
        alt: "Ingrediëntenlijst op gewicht met 14 vetgedrukte allergenen",
      },
      {
        src: "/img-eu/nl-voedingswaardetabel-etiket-maken/sheet.webp",
        title: "Avery L7160 A4 Etikettenvel (3 × 7)",
        caption: "21 zelfklevende etiketten van 63,5 × 38,1 mm op één A4-vel in haarscherpe 300 DPI.",
        alt: "Avery L7160 A4 etikettenvel met 21 voedingsetiketten op 300 DPI",
      },
    ],
    stepsHeading: "In 3 stappen een NVWA-conform voedingsetiket maken",
    stepsEyebrow: "3-Stappen Snelstart",
    steps: [
      {
        num: "01",
        title: "Voer uw recept in grammen in of gebruik AI-modus",
        detail:
          "Kies ingrediënten uit onze BLS 4.0 / USDA-bibliotheek of plak een uitgeschreven recept in de AI-modus voor directe omrekening naar grammen.",
      },
      {
        num: "02",
        title: "Controleer per-100g waarden, zout en 14 allergenen",
        detail:
          "Bekijk direct de live tabel in kJ/kcal, de vetgedrukte allergenen, QUID-percentages en eventuele claim-drempels.",
      },
      {
        num: "03",
        title: "Download 300 DPI Avery L7160 PDF of vector-SVG",
        detail:
          "Print het A4-vel direct op 100 % schaal of stuur de haarscherpe SVG door naar uw drukkerij.",
      },
    ],
    compliance: {
      heading: "Etiketteringsregels in Nederland (NVWA) en België (FAVV) onder EU 1169/2011",
      statuteBadge: "EU 1169/2011 · Warenwet · NVWA · FAVV",
      summary:
        "De NVWA (Nederland) en het FAVV (België) handhaven de Europese Verordening 1169/2011 op voorverpakte levensmiddelen. U bent verplicht een voedingswaardetabel per 100 g/100 ml, een aflopende ingrediëntenlijst met benadrukte allergenen en een leesbare x-hoogte van minimaal 1,2 mm te tonen.",
      jurisdiction: "Nederland & Vlaanderen (NL/BE) — NVWA / FAVV / Warenwet",
      typographyPrintSpec: "A4 Avery L7160 (63,5 × 38,1 mm) · x-hoogte ≥ 1,2 mm · 300 DPI PDF",
      databaseAttribution: "Erkende open tabellen BLS 4.0 (CC BY 4.0) en USDA FoodData Central (compatibel met NEVO-structuur).",
      legalBoundary:
        "Vermeld op uw eindverpakking altijd de THT- of TGT-datum, bewaaradvies, nettohoeveelheid en naam plus adres van de Nederlandse/EU-exploitant. Voor verkoop in heel België kunnen Nederlands en Frans naast elkaar vereist zijn.",
      mandatoryRules: [
        {
          tag: "Big-7 EU",
          title: "Verplichte Voedingswaardetabel per 100 g",
          detail: "Energie (kJ/kcal), vetten, waarvan verzadigde vetzuren, koolhydraten, waarvan suikers, eiwitten en zout.",
        },
        {
          tag: "14 Allergenen",
          title: "Visuele Nadruk in de Ingrediëntenlijst",
          detail: "De 14 wettelijke allergenen moeten duidelijk afwijken (vetgedrukt of hoofdletters) van de overige ingrediënten.",
        },
        {
          tag: "Art. 22 KWID",
          title: "Kwantitatieve Ingrediëntendeclaratie (%)",
          detail: "Wanneer een ingrediënt in de productnaam staat (bijv. «amandelkoek»), is het percentage verplicht.",
        },
        {
          tag: "Art. 13 EU",
          title: "Minimale Lettergrootte 1,2 mm",
          detail: "Verplichte tekst moet minimaal 1,2 mm x-hoogte hebben (0,9 mm alleen bij grootste zijde < 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Wat u kunt berekenen en printen voor uw levensmiddelenetiketten",
    capabilities: [
      "Directe berekening van alle Big-7 waarden per 100 g en per portie volgens Art. 31 lid 4 EU 1169/2011.",
      "Automatische omrekening van natrium naar zout (× 2,5) conform de Europese wetgeving.",
      "Aflopende sortering van ingrediënten op gewicht inclusief procentweergave voor KWID/QUID.",
      "Automatische detectie en vetgedrukte markering van alle 14 Europese allergenen.",
      "Indicatoren voor voedingsclaims zoals suikerarm, bron van eiwitten of bron van vezels.",
      "Nauwkeurige 300 DPI PDF-export voor Avery L7160 A4 (21 per vel) en vector-SVG.",
    ],
    scopeHeading: "Wat inbegrepen is en wat u zelf moet controleren",
    inScopeTitle: "Inbegrepen in de LabelShelf NL-studio",
    inScope: [
      "Theoretische berekening uit erkende open referentietabellen (BLS 4.0 & USDA).",
      "Eigen ingrediënten met leveranciersspecificaties direct toe te voegen.",
      "Duidelijke tabellen, allergenenmarkering en 300 DPI A4-etikettenvellen.",
      "Eenmalige creditpakketten zonder maandelijks abonnement.",
    ],
    outScopeTitle: "Eerlijke grenzen en eigen verantwoordelijkheid",
    outScope: [
      "Vervangt geen laboratoriumanalyse bij sterke indamping of vochtverlies tijdens het bakken.",
      "Verstrekt geen GS1/EAN-13 streepjescodes en verricht geen NVWA-registraties.",
      "Gezondheidsclaims vallen onder Verordening 1924/2006 en vereisen eigen juridische toetsing.",
      "Controleer voor verkoop in Wallonië/Brussel de vereiste tweetalige NL/FR-etikettering.",
    ],
    personasHeading: "Voor Nederlandse en Vlaamse makers, bakkerijen en boerderijwinkels",
    personas: [
      {
        role: "Ambachtelijke Bakkerij & Koekmakerij",
        badge: "Gluten, Melk & Noten",
        scenario: "Verpakt speculaas, granola en kruidkoek voor lokale speciaalzaken en delicatessenwinkels.",
        outcome: "Berekent de voedingswaarden in minuten en markeert tarwe, boter en amandelen automatisch vet.",
        takeaway: "Altijd klaar voor een onaangekondigde NVWA-inspectie.",
      },
      {
        role: "Boerderijwinkel & Streekproductenmaker",
        badge: "Jam, Honing & Saus",
        scenario: "Maakt wisselende seizoensbatches in kleine oplages van 30 tot 150 potten.",
        outcome: "Print precies het benodigde aantal 21-up Avery L7160 A4-vellen zonder opstartkosten.",
        takeaway: "Geen ongebruikte voorgedrukte etikettenrollen meer.",
      },
      {
        role: "Koffiebranderij & Kruidenblender",
        badge: "Kleine Oplages",
        scenario: "Wisselt regelmatig van samenstelling en wil mosterd-, selderij- of sesamallergenen foutloos melden.",
        outcome: "Slaat recepten op in de bibliotheek en past lotnummers en ingrediënten binnen twee minuten aan.",
        takeaway: "Professioneel resultaat zonder duur maandabonnement.",
      },
    ],
    pricingHeading: "Eenmalige creditpakketten — geen terugkerend abonnement",
    pricingSub:
      "Bereken voedingswaarden en controleer allergenen gratis. Koop pas een eenmalig creditpakket wanneer u schone 300 DPI Avery L7160 PDF-vellen of SVG's wilt downloaden.",
    faqHeading: "Veelgestelde vragen over voedingswaardetabellen (NVWA / EU)",
    faqs: [
      {
        q: "Accepteert de NVWA een berekende voedingswaardetabel zonder labonderzoek?",
        a: "Ja. Artikel 31 lid 4 van Verordening (EU) 1169/2011 staat uitdrukkelijk toe om voedingswaarden te berekenen op basis van algemeen vastgestelde en aanvaarde voedingswaardetabellen.",
      },
      {
        q: "Hoe wordt het zoutgehalte berekend?",
        a: "Conform Bijlage I van EU 1169/2011 wordt het totale natriumgehalte automatisch vermenigvuldigd met 2,5 om het zoutgehalte in grammen te bepalen.",
      },
      {
        q: "Worden alle 14 allergenen automatisch vetgedrukt weergegeven?",
        a: "Ja. Alle 14 wettelijke allergenen worden herkend en direct opvallend weergegeven in de op gewicht gesorteerde ingrediëntenlijst.",
      },
      {
        q: "Welk A4-etikettenpapier past direct op de PDF-export?",
        a: "Avery L7160 (21 etiketten per A4-vel, 63,5 × 38,1 mm) is standaard vooringesteld op 300 DPI. Print het bestand op 100 % (ware grootte).",
      },
      {
        q: "Kan ik eigen ingrediënten met waarden van mijn leverancier invoeren?",
        a: "Ja. In de klassieke modus voegt u binnen seconden eigen grondstoffen met gramgewicht en kcal per 100 g toe.",
      },
      {
        q: "Verlopen gekochte credits na een jaar?",
        a: "Nee. Eenmalig gekochte credits blijven onbeperkt geldig en er is geen automatische verlenging.",
      },
    ],
    noticeHeading: "Kennisgeving databronnen & wettelijke verantwoordelijkheid",
    noticeBody:
      "LabelShelf maakt gebruik van open referentiedatabases (BLS 4.0 CC BY 4.0, USDA FoodData Central en MEXT). De levensmiddelenexploitant blijft verantwoordelijk voor eindcontrole, bereidingsverliezen, THT/TGT en volledige Warenwet-vermeldingen.",
    relatedHeading: "Andere Europese & Scandinavische EU 1169/2011 etiketcalculators",
    ui: {
      statutoryBriefLabel: "Wettelijk Overzicht",
      preLoadedLabel: "Vooraf Ingestelde Norm",
      keySpecsEyebrow: "Belangrijkste Specificaties",
      quickStartEyebrow: "Snelstart in 3 Stappen",
      printReadyPill: "300 DPI Printklaar",
      jurisdictionSpecLabel: "Jurisdictie & Formaat",
      attributionLabel: "Databronnen",
      boundaryLabel: "Verantwoordelijkheid",
      scenarioLabel: "Situatie",
      outcomeLabel: "Resultaat",
      takeawayLabel: "Voordeel",
      oneTimeCreditsSuffix: "eenmalig · credits",
      choosePackPrefix: "Kies",
      privacyLabel: "Privacybeleid",
      termsLabel: "Voorwaarden",
      stepPrefix: "STAP",
      specimenPrefix: "VOORBEELD",
    },
  },

  /* 5 — IT (Italiano · Archetype 0) */
  {
    locale: "it",
    inLanguage: "it",
    countryNative: "Italia · IT",
    slug: "tabella-nutrizionale-etichetta-ue",
    layoutVariant: 0,
    title: "Tabella Nutrizionale UE 1169/2011 — 14 Allergeni, QUID & Avery L7160",
    metaDescription:
      "Calcola la dichiarazione nutrizionale per 100 g conforme al Regolamento UE 1169/2011 (ICQRF): energia kJ/kcal, sale (sodio × 2,5), 14 allergeni in grassetto, percentuali QUID e fogli A4 Avery L7160 a 300 DPI.",
    h1: "Generatore Tabella Nutrizionale UE 1169/2011 e 14 Allergeni",
    subtitle:
      "Calcola automaticamente i 7 valori nutrizionali per 100 g, evidenzia in grassetto i 14 allergeni obbligatori con percentuali QUID e stampa fogli A4 Avery L7160 a 300 DPI.",
    badgeText: "Reg. UE 1169/2011 · 14 Allergeni · QUID",
    footerLinkLabel: "IT · Tabella Nutrizionale",
    ogImage: "/og/eu/it-tabella-nutrizionale-etichetta-ue.png",
    ogAlt: "Generatore tabella nutrizionale italiana conforme al Regolamento UE 1169/2011 con 14 allergeni e QUID",
    ogCaption: "Dichiarazione nutrizionale UE 1169/2011 per 100 g · 14 Allergeni · QUID · Avery L7160 A4",
    breadcrumbHome: "Home",
    breadcrumbSection: "Europa & UE 1169",
    trustBadges: [
      "Reg. UE 1169/2011 (Big-7)",
      "Calcolo Sale = Sodio × 2,5",
      "14 Allergeni + QUID %",
      "Fogli A4 Avery L7160 (300 DPI)",
    ],
    defaultConfig: {
      productName: "Biscotti Artigianali alle Mandorle e Miele",
      brandLine: "Forno e Dispensa · Italia",
      netWeightText: "Peso netto: 250 g e",
      batchCode: "Lotto L2604-IT · TMC 11/2027",
      servingSizeG: 30,
      servingSizeLabel: "1 porzione (30 g)",
      servingsPerContainer: 8,
      items: [
        { ingredientId: "wheat-flour-all-purpose", grams: 120 },
        { ingredientId: "raw-almonds", grams: 55 },
        { ingredientId: "cane-sugar", grams: 45 },
        { ingredientId: "whole-egg", grams: 50 },
        { ingredientId: "extra-virgin-olive-oil", grams: 30 },
        { ingredientId: "raw-honey", grams: 25 },
        { ingredientId: "orange-peel", grams: 8 },
      ],
    },
    whyHeading: "Perché laboratori artigianali e aziende agricole scelgono questo calcolatore",
    whyLead:
      "Impostare la dichiarazione nutrizionale a mano espone a sviste sul calcolo del sale, sull'ordine decrescente degli ingredienti e sull'obbligo QUID previsto dal Reg. UE 1169/2011.",
    whyParagraphs: [
      "LabelShelf integra tabelle nutrizionali pubbliche europee e internazionali (BLS 4.0 CC BY 4.0 e USDA FoodData Central) per calcolare in tempo reale le 7 voci obbligatorie per 100 g: energia in kJ e kcal, grassi, di cui acidi grassi saturi, carboidrati, di cui zuccheri, proteine e sale.",
      "Gli ingredienti vengono ordinati automaticamente in senso decrescente di peso con calcolo della percentuale QUID (Art. 22) ed evidenziazione grafica dei 14 allergeni dell'Allegato II. Esporta infine fogli A4 Avery L7160 (21 etichette per pagina) a 300 DPI o file SVG vettoriali.",
    ],
    checklist: [
      "Energia indicata congiuntamente in kJ e kcal per 100 g nella prima riga.",
      "Sequenza tassativa dei 7 valori nutrizionali dell'Allegato XV UE 1169/2011.",
      "Conversione automatica del sodio in sale secondo la formula di legge (× 2,5).",
      "Evidenziazione tipografica in grassetto dei 14 allergeni dell'Allegato II.",
      "Calcolo percentuale QUID per ingredienti caratterizzanti e stampa A4 Avery L7160.",
    ],
    specTitle: "Specifiche Normative e di Stampa Italia",
    specMetrics: [
      { label: "Normativa", value: "Reg. UE 1169/2011 · D.Lgs. 231/2017" },
      { label: "Banca Dati", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergeni & QUID", value: "14 Allergeni in grassetto + QUID %" },
      { label: "Foglio A4", value: "Avery L7160 (21/foglio · 300 DPI)" },
    ],
    visualsHeading: "Anteprime: Tabella per 100 g, Allergeni QUID e Foglio A4",
    visualsIntro:
      "Verifica la leggibilità della dichiarazione nutrizionale italiana, l'evidenziazione degli allergeni e l'imposizione a 21 etichette per foglio A4.",
    visuals: [
      {
        src: "/img-eu/it-tabella-nutrizionale-etichetta-ue/label.webp",
        title: "Dichiarazione Nutrizionale per 100 g",
        caption: "Tabella ad alto contrasto con kJ/kcal, grassi saturi, zuccheri, proteine e sale.",
        alt: "Esempio di tabella nutrizionale italiana Regolamento UE 1169/2011 per 100 g",
      },
      {
        src: "/img-eu/it-tabella-nutrizionale-etichetta-ue/allergens.webp",
        title: "Ordine di peso, QUID e 14 allergeni",
        caption: "Elenco ingredienti decrescente con FRUMENTO (GLUTINE), MANDORLE e UOVA evidenziati.",
        alt: "Elenco ingredienti decrescente con 14 allergeni in grassetto e percentuali QUID",
      },
      {
        src: "/img-eu/it-tabella-nutrizionale-etichetta-ue/sheet.webp",
        title: "Imposizione A4 Avery L7160 (3 × 7)",
        caption: "21 etichette da 63,5 × 38,1 mm su foglio A4 pronte per la stampa a 300 DPI.",
        alt: "Foglio A4 Avery L7160 con 21 etichette nutrizionali a 300 DPI",
      },
    ],
    stepsHeading: "Come creare un'etichetta conforme al Reg. UE 1169/2011 in 3 passi",
    stepsEyebrow: "Flusso in 3 Passi",
    steps: [
      {
        num: "01",
        title: "Inserisci la ricetta in grammi o usa la Modalità AI",
        detail:
          "Seleziona gli ingredienti dalle tabelle BLS 4.0 / USDA oppure incolla la tua ricetta di laboratorio nella Modalità AI per convertire le dosi in grammi.",
      },
      {
        num: "02",
        title: "Controlla tabella per 100 g, QUID e 14 allergeni",
        detail:
          "Verifica subito kJ/kcal, sale (sodio × 2,5), percentuali QUID degli ingredienti in nome prodotto ed evidenziazione degli allergeni.",
      },
      {
        num: "03",
        title: "Scarica il PDF A4 Avery L7160 o l'SVG vettoriale a 300 DPI",
        detail:
          "Stampa le tue etichette internamente al 100 % di scala oppure invia il file SVG al tuo etichettificio.",
      },
    ],
    compliance: {
      heading: "Regole di Etichettatura Alimentare in Italia (UE 1169/2011 e D.Lgs. 231/2017)",
      statuteBadge: "UE 1169/2011 · D.Lgs. 231/2017 · ICQRF · QUID",
      summary:
        "In Italia il D.Lgs. 231/2017 disciplina le sanzioni per la mancata conformità al Regolamento UE 1169/2011 (controlli ICQRF e ASL). Ogni prodotto alimentare preimballato richiede dichiarazione nutrizionale per 100 g, ingredienti in ordine decrescente con 14 allergeni evidenziati, QUID e leggibilità minima di 1,2 mm.",
      jurisdiction: "Italia (IT) — Ministero della Salute, ICQRF e ASL",
      typographyPrintSpec: "Foglio A4 Avery L7160 (63,5 × 38,1 mm) · altezza x ≥ 1,2 mm · PDF 300 DPI",
      databaseAttribution: "Banche dati aperte BLS 4.0 (CC BY 4.0) e USDA FoodData Central, compatibili con le convenzioni CREA.",
      legalBoundary:
        "Ricorda di inserire in etichetta finale anche la sede dello stabilimento (se richiesta), il TMC/scadenza, il lotto, il peso netto e, per l'Italia, l'etichettatura ambientale degli imballaggi (codici materiale D.Lgs. 116/2020).",
      mandatoryRules: [
        {
          tag: "Big-7 UE",
          title: "Dichiarazione Nutrizionale Obbligatoria (100 g)",
          detail: "Energia (kJ/kcal), grassi, acidi grassi saturi, carboidrati, zuccheri, proteine e sale nell'ordine di legge.",
        },
        {
          tag: "Allegato II",
          title: "14 Allergeni con Evidenziazione Tipografica",
          detail: "Glutine, frutta a guscio, uova, latte, soia, sesamo, senape, sedano e solfiti devono distinguersi nettamente.",
        },
        {
          tag: "Art. 22 QUID",
          title: "Percentuale Ingredienti Caratterizzanti",
          detail: "Obbligatoria quando un ingrediente compare nella denominazione (es. «biscotti alle mandorle e miele»).",
        },
        {
          tag: "Art. 13 UE",
          title: "Altezza Minima Caratteri 1,2 mm",
          detail: "Altezza minima della lettera «x» pari a 1,2 mm (0,9 mm solo se la superficie maggiore è inferiore a 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Funzionalità dedicate a forni, pasticcerie, frantoi e aziende agricole",
    capabilities: [
      "Calcolo automatico per 100 g e per porzione ai sensi dell'Art. 31 par. 4 del Reg. UE 1169/2011.",
      "Formula legale del sale (sodio × 2,5) applicata automaticamente a ogni ingrediente della ricetta.",
      "Ordinamento decrescente per peso con calcolo immediato delle percentuali QUID.",
      "Rilevamento ed evidenziazione automatica in grassetto di tutti i 14 allergeni europei.",
      "Verifica orientativa di claim nutrizionali (basso contenuto di zuccheri, fonte di fibre o proteine).",
      "Esportazione 300 DPI per fogli A4 Avery L7160 (21 etichette) e vettoriale SVG.",
    ],
    scopeHeading: "Cosa è incluso e quali aspetti verificare prima della stampa",
    inScopeTitle: "Incluso nello Studio UE di LabelShelf",
    inScope: [
      "Calcolo teorico su banche dati ufficiali aperte (BLS 4.0 e USDA FoodData Central).",
      "Inserimento rapido di ingredienti personalizzati con scheda tecnica del fornitore.",
      "Tabella nutrizionale pulita, allergeni in grassetto e imposizione A4 300 DPI.",
      "Pacchetti crediti una tantum senza abbonamenti mensili.",
    ],
    outScopeTitle: "Limiti e obblighi dell'operatore del settore alimentare",
    outScope: [
      "Non sostituisce analisi chimiche di laboratorio in caso di forte calo peso in cottura o stagionatura.",
      "Non emette codici a barre EAN-13 GS1 né genera i codici di smaltimento ambientale imballaggi (CONAI).",
      "Eventuali claim salutistici (Reg. 1924/2006) richiedono validazione normativa dedicata.",
      "Per olio extravergine, miele e DOP/IGP integra le diciture di origine previste dalle norme verticali.",
    ],
    personasHeading: "Produttori italiani che preparano etichette con LabelShelf",
    personas: [
      {
        role: "Biscottificio e Pasticceria Artigianale",
        badge: "Allergeni & QUID",
        scenario: "Confeziona frollini, cantucci e lievitati per botteghe ed e-commerce con ricette stagionali.",
        outcome: "Calcola tabella Big-7, percentuale mandorle/miele e allergeni in grassetto in 3 minuti.",
        takeaway: "Etichette conformi al D.Lgs. 231/2017 senza costi fissi mensili.",
      },
      {
        role: "Azienda Agricola, Frantoio e Apicoltura",
        badge: "Olio · Miele · Confetture",
        scenario: "Stampa piccoli lotti di retroetichette per vasetti e bottiglie da vendita diretta.",
        outcome: "Archivia ogni ricetta e rigenera fogli A4 Avery L7160 a ogni nuova annata.",
        takeaway: "Zero sprechi di etichette pre-stampate tra un raccolto e l'altro.",
      },
      {
        role: "Torrefazione e Laboratorio Gastronomico",
        badge: "Piccole Serie",
        scenario: "Testa nuove referenze di creme spalmabili, salse e miscele prima della tiratura industriale.",
        outcome: "Esporta file SVG nitidi per stampa in bobina o fogli 21-up pronti subito.",
        takeaway: "Lancio rapido sul mercato con veste tipografica professionale.",
      },
    ],
    pricingHeading: "Pacchetti crediti una tantum — nessun abbonamento",
    pricingSub:
      "Calcola i valori nutrizionali e controlla gli allergeni gratuitamente. Acquista crediti solo per esportare PDF 300 DPI o SVG senza filigrana — i crediti non scadono mai.",
    faqHeading: "Domande frequenti sulla tabella nutrizionale UE in Italia",
    faqs: [
      {
        q: "Il calcolo da banche dati è ammesso in Italia senza analisi di laboratorio?",
        a: "Sì. L'articolo 31 paragrafo 4 del Regolamento UE 1169/2011 consente espressamente di determinare i valori nutrizionali tramite calcolo basato su dati generalmente stabiliti e accettati degli ingredienti.",
      },
      {
        q: "Come viene calcolato il valore del sale nella tabella?",
        a: "Secondo l'Allegato I del Reg. UE 1169/2011, il sale è calcolato moltiplicando il contenuto totale di sodio per 2,5.",
      },
      {
        q: "I 14 allergeni sono evidenziati automaticamente?",
        a: "Sì. Tutti i 14 allergeni dell'Allegato II vengono rilevati ed evidenziati in grassetto e maiuscolo direttamente nell'elenco degli ingredienti.",
      },
      {
        q: "Come gestire la percentuale QUID degli ingredienti?",
        a: "Il motore ordina gli ingredienti per peso decrescente e mostra la percentuale esatta di ciascun ingrediente così da inserirla facilmente per i requisiti QUID (Art. 22).",
      },
      {
        q: "Quale formato di fogli adesivi A4 è supportato in Italia?",
        a: "Il formato Avery L7160 (21 etichette per foglio A4, 63,5 × 38,1 mm) è pre-calibrato a 300 DPI per la stampa in scala 100 %.",
      },
      {
        q: "I crediti acquistati hanno una scadenza?",
        a: "No. Ogni pacchetto è un acquisto una tantum e i crediti rimangono disponibili senza scadenza.",
      },
    ],
    noticeHeading: "Informativa sulle banche dati e responsabilità legale",
    noticeBody:
      "LabelShelf integra tabelle nutrizionali aperte (BLS 4.0 CC BY 4.0, USDA FoodData Central, MEXT). L'operatore alimentare resta responsabile della verifica finale, del calo peso in cottura, del lotto e dell'etichettatura ambientale vigente in Italia.",
    relatedHeading: "Altri generatori europei e nordici conformi UE 1169/2011",
    ui: {
      statutoryBriefLabel: "Sintesi Normativa",
      preLoadedLabel: "Standard Precaricato",
      keySpecsEyebrow: "Specifiche Tecniche",
      quickStartEyebrow: "Avvio Rapido in 3 Passi",
      printReadyPill: "Pronto Stampa 300 DPI",
      jurisdictionSpecLabel: "Giurisdizione e Stampa",
      attributionLabel: "Fonti Dati",
      boundaryLabel: "Responsabilità Legale",
      scenarioLabel: "Scenario",
      outcomeLabel: "Risultato",
      takeawayLabel: "Vantaggio",
      oneTimeCreditsSuffix: "una tantum · crediti",
      choosePackPrefix: "Scegli",
      privacyLabel: "Privacy",
      termsLabel: "Termini d'uso",
      stepPrefix: "PASSO",
      specimenPrefix: "ESEMPIO",
    },
  },

  /* 6 — SV (Svenska · Archetype 1) */
  {
    locale: "sv",
    inLanguage: "sv",
    countryNative: "Sverige · SV",
    slug: "naringsdeklaration-etikett-generator",
    layoutVariant: 1,
    title: "Näringsdeklaration & Etikett Generator (Livsmedelsverket / EU 1169/2011)",
    metaDescription:
      "Beräkna näringsdeklaration per 100 g enligt EU 1169/2011 och Livsmedelsverkets regler: energi kJ/kcal, salt (natrium × 2,5), 14 fetmarkerade allergener och 300 DPI Avery L7160 A4-ark.",
    h1: "Näringsdeklaration & Livsmedelsetikett Generator (EU 1169/2011)",
    subtitle:
      "Beräkna Big-7 näringsvärde per 100 g automatiskt, fetmarkera alla 14 lagstadgade allergener i ingrediensförteckningen och skriv ut 300 DPI A4-etiketter för Avery L7160.",
    badgeText: "Livsmedelsverket · EU 1169/2011 · 14 Allergener",
    footerLinkLabel: "SV · Näringsdeklaration",
    ogImage: "/og/eu/sv-naringsdeklaration-etikett-generator.png",
    ogAlt: "Svensk näringsdeklaration och livsmedelsetikett enligt Livsmedelsverket och EU 1169/2011",
    ogCaption: "Näringsvärde per 100 g (EU 1169/2011) · 14 Allergener · A4 Avery L7160 (21 per ark)",
    breadcrumbHome: "Startsida",
    breadcrumbSection: "Europa & Norden",
    trustBadges: [
      "EU 1169/2011 · Livsmedelsverket",
      "Saltberäkning = Natrium × 2,5",
      "14 Allergener fetmarkerade auto",
      "Avery L7160 A4-ark (300 DPI)",
    ],
    defaultConfig: {
      productName: "Hantverks-Knäckebröd med Råg & Sesam",
      brandLine: "Skafferiets Bageri · Sverige",
      netWeightText: "Nettovikt: 220 g e",
      batchCode: "Batch L2604-SE · Bäst före: 11-2027",
      servingSizeG: 25,
      servingSizeLabel: "1 skiva (25 g)",
      servingsPerContainer: 9,
      items: [
        { ingredientId: "rye-flour-dark", grams: 120 },
        { ingredientId: "whole-wheat-flour", grams: 60 },
        { ingredientId: "sesame-seeds", grams: 22 },
        { ingredientId: "sunflower-seeds", grams: 20 },
        { ingredientId: "canola-oil", grams: 14 },
        { ingredientId: "dry-yeast", grams: 4 },
        { ingredientId: "sea-salt", grams: 3 },
      ],
    },
    whyHeading: "Därför väljer svenska mathantverkare vår näringsberäknare före kalkylblad",
    whyLead:
      "Att räkna ut kJ, kcal och salt manuellt i kalkylblad tar tid och ökar risken för felaktig ordning på ingredienser eller missade allergener vid kommunal livsmedelskontroll.",
    whyParagraphs: [
      "LabelShelf använder erkända öppna livsmedelsdatabaser (BLS 4.0 CC BY 4.0 och USDA FoodData Central) för att direkt beräkna alla sju obligatoriska rader per 100 g enligt EU-förordning 1169/2011: energi (kJ och kcal), fett, varav mättat fett, kolhydrat, varav sockerarter, protein och salt.",
      "Ingredienserna sorteras i strikt fallande viktordning med automatisk fetmarkering av alla 14 allergener enligt bilaga II (gluten, sesamfrön, mjölk, nötter, ägg, senap m.fl.). Exportera sedan direkt som vektor-SVG eller utskriftsfärdigt A4-ark för Avery L7160 (21 etiketter per ark) i 300 DPI.",
    ],
    checklist: [
      "Energi anges alltid i både kJ och kcal per 100 g på översta raden.",
      "Exakt lagstadgad ordningsföljd för de 7 obligatoriska näringsvärdena.",
      "Salt beräknas automatiskt med EU:s formel natrium × 2,5.",
      "Alla 14 allergener framhävs tydligt (fetstil/versaler) i ingrediensförteckningen.",
      "Minst 1,2 mm x-höjd och exakt A4-inpassning för Avery L7160.",
    ],
    specTitle: "Märknings- & Utskriftsspecifikation Sverige",
    specMetrics: [
      { label: "Regelverk", value: "EU 1169/2011 · Livsmedelsverket" },
      { label: "Referensdata", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergener", value: "14 Allergener Bilaga II (fetstil)" },
      { label: "A4 Etikettark", value: "Avery L7160 (21/ark · 300 DPI)" },
    ],
    visualsHeading: "Visuella Exempel: Näringsvärde, Allergener & A4-Etikettark",
    visualsIntro:
      "Se hur din svenska näringsdeklaration, allergenmarkering och 21-etiketters A4-sida renderas i skarp tryckkvalitet.",
    visuals: [
      {
        src: "/img-eu/sv-naringsdeklaration-etikett-generator/label.webp",
        title: "Näringsdeklaration per 100 g (kJ/kcal)",
        caption: "Tydlig högkontrasttabell med energi, mättat fett, sockerarter, protein och salt.",
        alt: "Svensk näringsdeklaration per 100 g enligt EU 1169/2011 och Livsmedelsverket",
      },
      {
        src: "/img-eu/sv-naringsdeklaration-etikett-generator/allergens.webp",
        title: "Fallande viktordning & 14 allergener",
        caption: "Automatisk sortering med tydligt framhävda RÅG/VETE (GLUTEN) och SESAMFRÖN.",
        alt: "Ingrediensförteckning i fallande viktordning med 14 fetmarkerade allergener",
      },
      {
        src: "/img-eu/sv-naringsdeklaration-etikett-generator/sheet.webp",
        title: "Avery L7160 A4 Etikettark (3 × 7)",
        caption: "21 självhäftande etiketter (63,5 × 38,1 mm) per A4-sida klara för 300 DPI-utskrift.",
        alt: "Avery L7160 A4-etikettark med 21 svenska livsmedelsetiketter i 300 DPI",
      },
    ],
    stepsHeading: "Skapa en godkänd näringsdeklaration i 3 steg",
    stepsEyebrow: "3-Stegs Tidslinje",
    steps: [
      {
        num: "01",
        title: "Ange receptet i gram eller använd AI-läget",
        detail:
          "Välj råvaror direkt från vår databas eller klistra in ditt bagerirecept i AI-läget för snabb omräkning till exakta gramvikter.",
      },
      {
        num: "02",
        title: "Granska 100 g-tabell, salt och 14 allergener",
        detail:
          "Kontrollera energi (kJ/kcal), salt (natrium × 2,5), mängddeklaration (QUID %) och fetmarkerade allergener direkt i förhandsvisningen.",
      },
      {
        num: "03",
        title: "Ladda ner 300 DPI Avery L7160 PDF eller vektor-SVG",
        detail:
          "Skriv ut arket i 100 % skala på din skrivare eller skicka SVG-filen till ditt etikettryckeri.",
      },
    ],
    compliance: {
      heading: "Lagkrav på Livsmedelsmärkning i Sverige (Livsmedelsverket & EU 1169/2011)",
      statuteBadge: "EU 1169/2011 · LIVSFS 2014:4 · Livsmedelsverket",
      summary:
        "Livsmedelsverket och kommunernas livsmedelsinspektörer tillämpar EU-förordning 1169/2011 samt LIVSFS 2014:4 på färdigförpackade livsmedel i Sverige: svensk märkning, obligatorisk näringsdeklaration per 100 g, tydligt framhävda allergener och minst 1,2 mm teckenstorlek.",
      jurisdiction: "Sverige (SE) — Livsmedelsverket & Kommunal Livsmedelskontroll",
      typographyPrintSpec: "A4 Avery L7160 (63,5 × 38,1 mm) · x-höjd ≥ 1,2 mm · 300 DPI PDF",
      databaseAttribution: "Öppna referensdatabaser BLS 4.0 (CC BY 4.0) och USDA FoodData Central, förenliga med svensk beräkningspraxis.",
      legalBoundary:
        "Komplettera alltid slutetiketten med bäst före- eller sista förbrukningsdag, förvaringsanvisning, nettovikt och kontaktuppgifter till livsmedelsföretagaren i Sverige/EU. Vid bakning med kraftig vattenavdunstning bör viktminskningen räknas in.",
      mandatoryRules: [
        {
          tag: "Big-7 EU",
          title: "Obligatorisk Näringsdeklaration per 100 g",
          detail: "Energi (kJ/kcal), fett, varav mättat fett, kolhydrat, varav sockerarter, protein och salt i fast ordning.",
        },
        {
          tag: "14 Allergener",
          title: "Tydlig Framhävning i Ingrediensförteckningen",
          detail: "Alla 14 allergener i bilaga II ska tydligt skilja sig från övrig text, t.ex. med fetstil.",
        },
        {
          tag: "Art. 22 QUID",
          title: "Mängddeklaration för Framhävda Ingredienser",
          detail: "Om en ingrediens nämns i produktnamnet (t.ex. «med råg och sesam») ska procentandelen anges.",
        },
        {
          tag: "Art. 13 EU",
          title: "Minsta Teckenstorlek 1,2 mm (x-höjd)",
          detail: "Obligatorisk text ska ha minst 1,2 mm x-höjd (0,9 mm endast om största ytan är under 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Allt för svenska gårdsbutiker, hantverksbagerier och småskaliga producenter",
    capabilities: [
      "Beräkning av Big-7 näringsvärden per 100 g och per portion enligt art. 31.4 i EU 1169/2011.",
      "Automatisk saltomräkning (natrium × 2,5) i enlighet med EU:s märkningsregler.",
      "Fallande viktsortering av ingredienser med procentvisning för mängddeklaration (QUID).",
      "Automatisk upptäckt och fetmarkering av alla 14 europeiska allergener.",
      "Kontroll av vanliga näringspåståenden (låg sockerhalt, proteinkälla, fiberkälla).",
      "Utskriftsklara 300 DPI PDF-ark för Avery L7160 A4 (21 etiketter) samt vektor-SVG.",
    ],
    scopeHeading: "Vad verktyget omfattar och vad du själv behöver kontrollera",
    inScopeTitle: "Ingår i LabelShelf Sverige-studion",
    inScope: [
      "Teoretisk näringsberäkning från erkända öppna livsmedelstabeller (BLS 4.0 & USDA).",
      "Egna råvaror kan läggas till med leverantörens produktspecifikation.",
      "Klar layout för näringsdeklaration, allergenmarkering och A4-etikettark.",
      "Engångsköp av krediter utan löpande månadsabonnemang.",
    ],
    outScopeTitle: "Avgränsningar & företagarens ansvar",
    outScope: [
      "Ersätter inte laboratorieanalys vid omfattande torkning, stekning eller jäsning.",
      "Utfärdar inte GS1/EAN-streckkoder och sköter inte registrering hos kommunens miljökontor.",
      "Hälsopåståenden (EU 1924/2006) och Nyckelhålet kräver separat kontroll mot Livsmedelsverkets villkor.",
      "Använd fukttåligt etikettpapper för kylda produkter och glasburkar.",
    ],
    personasHeading: "Svenska mathantverkare som sparar timmar med LabelShelf",
    personas: [
      {
        role: "Hantverksbageri & Knäckebrödsbagare",
        badge: "Gluten & Sesam",
        scenario: "Säljer småskaligt knäckebröd, granola och skorpor via REKO-ringar och gårdsbutiker.",
        outcome: "Beräknar näringsvärde och fetmarkerar råg, vete och sesamfrön på några minuter.",
        takeaway: "Redo för kommunal livsmedelskontroll utan dyra konsultarvoden.",
      },
      {
        role: "Gårdsmejeri, Biodlare & Syltkokeri",
        badge: "Små Batcher A4",
        scenario: "Byter recept ofta efter bärsäsong och skörd i serier om 30–100 burkar.",
        outcome: "Sparar recepten i biblioteket och skriver ut nya Avery L7160 A4-ark vid behov.",
        takeaway: "Inget svinn på förtryckta etikettrullar.",
      },
      {
        role: "Kafferosteri & Delikatessproducent",
        badge: "Snabb Märkning",
        scenario: "Lanserar säsongsblandningar och kryddburkar med tydlig spårbarhet och batchkod.",
        outcome: "Exporterar skarpa 300 DPI etiketter och SVG-filer direkt i webbläsaren.",
        takeaway: "Professionell hyllpresentation från första dagen.",
      },
    ],
    pricingHeading: "Engångspaket för krediter — inga abonnemang",
    pricingSub:
      "Beräkna näringsvärden och kontrollera allergener gratis. Köp engångskrediter först när du vill ladda ner rena 300 DPI PDF-ark eller SVG-filer — krediter löper aldrig ut.",
    faqHeading: "Vanliga frågor om näringsdeklaration i Sverige",
    faqs: [
      {
        q: "Godkänner Livsmedelsverket beräknade näringsvärden utan labbtest?",
        a: "Ja. Enligt artikel 31.4 i EU-förordning 1169/2011 får näringsvärden beräknas från allmänt fastställda och vedertagna råvarudata som ett fullgott alternativ till kemisk analys.",
      },
      {
        q: "Hur beräknas salt i en svensk näringsdeklaration?",
        a: "Salt beräknas automatiskt som totalt natrium × 2,5 i enlighet med bilaga I till EU 1169/2011.",
      },
      {
        q: "Fetmarkeras alla 14 allergener automatiskt?",
        a: "Ja. Verktyget identifierar automatiskt alla 14 lagstadgade allergener i din ingredienslista och framhäver dem i fetstil/versaler.",
      },
      {
        q: "Vilket A4-etikettark passar direkt i skrivaren?",
        a: "Avery L7160 (21 etiketter per A4, 63,5 × 38,1 mm) är förkalibrerat i 300 DPI. Skriv ut PDF-filen i 100 % (faktisk storlek).",
      },
      {
        q: "Kan jag lägga in egna råvaror från mina leverantörer?",
        a: "Ja. I det klassiska läget kan du snabbt lägga till egna ingredienser med exakt gramvikt och energiinnehåll per 100 g.",
      },
      {
        q: "Behöver jag ett löpande abonnemang?",
        a: "Nej. LabelShelf använder enbart engångspaket med krediter som aldrig förfaller.",
      },
    ],
    noticeHeading: "Information om datakällor & juridiskt ansvar",
    noticeBody:
      "Beräkningarna bygger på öppna referensdatabaser (BLS 4.0 CC BY 4.0, USDA FoodData Central och MEXT). Livsmedelsföretagaren ansvarar alltid för slutlig märkningskontroll, tillagningsförluster, bäst före-datum och gällande svenska föreskrifter.",
    relatedHeading: "Fler europeiska & nordiska etikettgeneratorer (EU 1169/2011)",
    ui: {
      statutoryBriefLabel: "Regelöversikt",
      preLoadedLabel: "Förvald Standard",
      keySpecsEyebrow: "Viktiga Specifikationer",
      quickStartEyebrow: "Snabbstart i 3 Steg",
      printReadyPill: "300 DPI Utskriftsklar",
      jurisdictionSpecLabel: "Regelverk & Format",
      attributionLabel: "Datakällor",
      boundaryLabel: "Ansvarsgräns",
      scenarioLabel: "Utgångsläge",
      outcomeLabel: "Resultat",
      takeawayLabel: "Fördel",
      oneTimeCreditsSuffix: "engångsbelopp · krediter",
      choosePackPrefix: "Välj",
      privacyLabel: "Integritetspolicy",
      termsLabel: "Användarvillkor",
      stepPrefix: "STEG",
      specimenPrefix: "EXEMPEL",
    },
  },

  /* 7 — NB (Norsk Bokmål · Archetype 2) */
  {
    locale: "nb",
    inLanguage: "nb",
    countryNative: "Norge · NB",
    slug: "naeringsinnhold-etikett-generator",
    layoutVariant: 2,
    title: "Næringsinnhold & Etikett Generator (Mattilsynet / EØS) — Avery L7160",
    metaDescription:
      "Beregn næringsinnhold per 100 g etter Matinformasjonsforskriften (EØS / EU 1169/2011) og Mattilsynets krav: kJ/kcal, salt (natrium × 2,5), 14 uthevede allergener og 300 DPI Avery L7160 A4-ark.",
    h1: "Næringsinnhold & Matmerking Etikettgenerator (Mattilsynet)",
    subtitle:
      "Beregn lovpålagt Big-7 næringsdeklarasjon per 100 g etter Matinformasjonsforskriften, uthev alle 14 allergener automatisk i fet skrift og skriv ut 300 DPI A4-ark for Avery L7160.",
    badgeText: "Mattilsynet · Matinformasjonsforskriften · EØS",
    footerLinkLabel: "NB · Næringsinnhold (Norge)",
    ogImage: "/og/eu/nb-naeringsinnhold-etikett-generator.png",
    ogAlt: "Norsk næringsinnhold og matmerking etikettgenerator etter Mattilsynet og Matinformasjonsforskriften",
    ogCaption: "Næringsinnhold pr. 100 g (Matinformasjonsforskriften / EØS) · 14 Allergener · Avery L7160 A4",
    breadcrumbHome: "Forside",
    breadcrumbSection: "Europa & Norden",
    trustBadges: [
      "Mattilsynet · EØS (EU 1169/2011)",
      "Saltberegning = Natrium × 2,5",
      "14 Allergener i fet skrift",
      "Avery L7160 A4-ark (300 DPI)",
    ],
    defaultConfig: {
      productName: "Grovt Havre- og Valnøttknekkebrød",
      brandLine: "Fjordbakst Lokalmat · Norge",
      netWeightText: "Nettovekt: 240 g e",
      batchCode: "Batch L2604-NO · Best før: 11.2027",
      servingSizeG: 30,
      servingSizeLabel: "1 skive (30 g)",
      servingsPerContainer: 8,
      items: [
        { ingredientId: "rolled-oats", grams: 110 },
        { ingredientId: "rye-flour-dark", grams: 75 },
        { ingredientId: "walnuts", grams: 35 },
        { ingredientId: "pumpkin-seeds", grams: 30 },
        { ingredientId: "canola-oil", grams: 18 },
        { ingredientId: "raw-honey", grams: 15 },
        { ingredientId: "sea-salt", grams: 3 },
      ],
    },
    whyHeading: "Derfor bruker norske lokalmatprodusenter vår etikettgenerator",
    whyLead:
      "Norge følger EUs forordning 1169/2011 gjennom EØS-avtalen og Matinformasjonsforskriften. Manuelle regneark gir lett feil i saltomregning, rekkefølge eller allergenutheving.",
    whyParagraphs: [
      "LabelShelf beregner alle sju obligatoriske næringsverdier per 100 g direkte fra anerkjente åpne matvaredata (BLS 4.0 CC BY 4.0 og USDA FoodData Central): energi i kJ og kcal, fett, hvorav mettede fettsyrer, karbohydrater, hvorav sukkerarter, protein og salt (natrium × 2,5).",
      "Ingredienslisten sorteres automatisk etter fallende vekt på produksjonstidspunktet, og alle 14 merkepliktige allergener (glutenholdig korn, nøtter, melk, egg, fisk, sennep, sesamfrø m.fl.) utheves tydelig. Skriv deretter ut 21 etiketter per A4-ark på Avery L7160 i 300 DPI.",
    ],
    checklist: [
      "Energi oppgis alltid i både kJ og kcal per 100 g i øverste linje.",
      "Fast lovpålagt rekkefølge for Big-7 etter Matinformasjonsforskriften.",
      "Salt beregnes automatisk som natrium × 2,5 i tråd med EØS-reglene.",
      "Alle 14 allergener utheves automatisk i fet skrift i ingredienslisten.",
      "Minst 1,2 mm skriftstørrelse (x-høyde) og eksakt Avery L7160 A4-ark.",
    ],
    specTitle: "Merkekrav & Utskriftsspesifikasjon Norge (EØS)",
    specMetrics: [
      { label: "Forskrift", value: "FOR-2014-11-28-1497 (EØS)" },
      { label: "Datagrunnlag", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergener", value: "14 Allergener i fet skrift" },
      { label: "A4 Etikettark", value: "Avery L7160 (21/ark · 300 DPI)" },
    ],
    visualsHeading: "Eksempler: Næringsinnhold pr. 100 g, Allergener & A4-Ark",
    visualsIntro:
      "Se hvordan den norske næringsdeklarasjonen, allergenuthevingen og 21-etiketters A4-oppsettet ser ut før utskrift.",
    visuals: [
      {
        src: "/img-eu/nb-naeringsinnhold-etikett-generator/label.webp",
        title: "Næringsinnhold pr. 100 g (kJ/kcal)",
        caption: "Skarp og lettlest tabell med energi, mettede fettsyrer, sukkerarter, protein og salt.",
        alt: "Norsk næringsinnhold tabell pr. 100 g etter Matinformasjonsforskriften",
      },
      {
        src: "/img-eu/nb-naeringsinnhold-etikett-generator/allergens.webp",
        title: "Fallende vekt & 14 uthevede allergener",
        caption: "Automatisk sortering og utheving av HAVRE/RUG (GLUTEN) og VALNØTTER.",
        alt: "Ingrediensliste sortert etter fallende vekt med 14 uthevede allergener",
      },
      {
        src: "/img-eu/nb-naeringsinnhold-etikett-generator/sheet.webp",
        title: "Avery L7160 A4 Etikettark (3 × 7)",
        caption: "21 etiketter (63,5 × 38,1 mm) per A4-ark kalibrert for 300 DPI-utskrift.",
        alt: "Avery L7160 A4-etikettark med 21 norske matetiketter i 300 DPI",
      },
    ],
    stepsHeading: "Slik lager du lovlig norsk matetikett i 3 trinn",
    stepsEyebrow: "3-Trinns Arbeidsflyt",
    steps: [
      {
        num: "01",
        title: "Legg inn oppskriften i gram eller bruk AI-modus",
        detail:
          "Velg råvarer fra den innebygde databasen eller lim inn oppskriften i AI-modus for automatisk omregning til gram.",
      },
      {
        num: "02",
        title: "Kontroller næringsinnhold, salt og 14 allergener",
        detail:
          "Sjekk kJ/kcal, salt (natrium × 2,5), mengdeangivelse (QUID %) og fetmarkerte allergener i sanntid.",
      },
      {
        num: "03",
        title: "Eksporter 300 DPI Avery L7160 PDF eller vektor-SVG",
        detail:
          "Skriv ut arket i 100 % målestokk på egen skriver eller send SVG-filen til trykkeriet.",
      },
    ],
    compliance: {
      heading: "Norske Merkekrav — Mattilsynet & Matinformasjonsforskriften (EØS)",
      statuteBadge: "FOR-2014-11-28-1497 · Mattilsynet · EØS / EU 1169/2011",
      summary:
        "Selv om Norge står utenfor EU, er forordning (EU) nr. 1169/2011 fullt ut gjennomført i norsk rett via EØS-avtalen i Matinformasjonsforskriften (FOR-2014-11-28-1497), håndhevet av Mattilsynet. Merkingen skal være på norsk (eller et språk som i stavemåte ligner norsk) med obligatorisk Big-7-tabell og tydelig uthevede allergener.",
      jurisdiction: "Norge (NO) — Mattilsynet & Matinformasjonsforskriften (EØS)",
      typographyPrintSpec: "A4 Avery L7160 (63,5 × 38,1 mm) · x-høyde ≥ 1,2 mm · 300 DPI PDF",
      databaseAttribution: "Anerkjente åpne tabeller BLS 4.0 (CC BY 4.0) og USDA FoodData Central, kompatible med Matvaretabellen-metodikk.",
      legalBoundary:
        "Husk å påføre «Best før» eller «Siste forbruksdag», oppbevaringsbetingelser, nettovekt samt navn og norsk/EØS-adresse til ansvarlig virksomhet. Merk at lokalmat solgt direkte fra produsent kan ha snevre unntak, men ved salg via butikk gjelder full merkeplikt.",
      mandatoryRules: [
        {
          tag: "EØS Big-7",
          title: "Obligatorisk Næringsdeklarasjon pr. 100 g",
          detail: "Energi (kJ/kcal), fett, hvorav mettede fettsyrer, karbohydrater, hvorav sukkerarter, protein og salt.",
        },
        {
          tag: "14 Allergener",
          title: "Utheving i Ingredienslisten (Vedlegg II)",
          detail: "Alle 14 allergener skal skilles tydelig fra øvrig tekst med f.eks. fet skrift eller store bokstaver.",
        },
        {
          tag: "Art. 22 QUID",
          title: "Mengdeangivelse for Fremhevede Råvarer",
          detail: "Når en ingrediens inngår i varenavnet (f.eks. «havre- og valnøttknekkebrød»), kreves prosentandel.",
        },
        {
          tag: "Art. 13 EØS",
          title: "Minimum Skriftstørrelse 1,2 mm",
          detail: "Minste lovlige x-høyde er 1,2 mm (0,9 mm kun hvis største overflate på emballasjen er under 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Utviklet for norske gårdsutsalg, lokalmat og håndverksbakerier",
    capabilities: [
      "Beregning av alle sju næringsverdier pr. 100 g og pr. porsjon etter artikkel 31 nr. 4 i EØS-forordningen.",
      "Korrekt saltberegning (natrium × 2,5) i tråd med Mattilsynets veileder.",
      "Automatisk fallende vektsortering med prosentandel for QUID-merking.",
      "Automatisk gjenkjenning og utheving av alle 14 allergener i norsk matmerking.",
      "Veiledende sjekk for ernæringspåstander (lavt sukkerinnhold, proteinkilde, fiberkilde).",
      "300 DPI utskriftsklar PDF for Avery L7160 A4 (21 per ark) samt vektor-SVG.",
    ],
    scopeHeading: "Hva som er inkludert — og hva produsenten selv må verifisere",
    inScopeTitle: "Inkludert i LabelShelf Norge-studioet",
    inScope: [
      "Teoretisk næringsberegning basert på åpne referansedata (BLS 4.0 og USDA).",
      "Mulighet til å legge inn egne råvarer med leverandørens produktdatablad.",
      "Tydelig tabelloppsett, fetmarkerte allergener og A4-etikettark i 300 DPI.",
      "Engangspakker med kreditter uten løpende abonnement.",
    ],
    outScopeTitle: "Avgrensninger og eget ansvar",
    outScope: [
      "Erstatter ikke laboratorieanalyse ved stor vektendring under steking, tørking eller røyking.",
      "Utsteder ikke GS1/EAN-strekkoder og registrerer ikke virksomheten hos Mattilsynet.",
      "Helsepåstander (forordning 1924/2006) og Nøkkelhullet krever egen vurdering mot gjeldende kriterier.",
      "Velg fuktbestandig etikettpapir for kjølevarer, meieriprodukter og oljeglass.",
    ],
    personasHeading: "Norske småskalaprodusenter som lager etiketter med LabelShelf",
    personas: [
      {
        role: "Lokalmatbakeri & Knekkebrødprodusent",
        badge: "Gluten & Nøtter",
        scenario: "Leverer grovbakst og knekkebrød til REKO-ringer, gårdsbutikker og spesialforretninger.",
        outcome: "Beregner næringsinnhold pr. 100 g og uthever havre, rug og valnøtter automatisk.",
        takeaway: "Trygg merking ved tilsyn fra Mattilsynet.",
      },
      {
        role: "Birøkter, Syltetøy- & Saftprodusent",
        badge: "Sesongserier A4",
        scenario: "Produserer små partier på 30–120 glass etter årets bær- og honninghøst.",
        outcome: "Lagrer oppskrifter i biblioteket og skriver ut Avery L7160-ark ved behov.",
        takeaway: "Ingen minimumsopplag eller bortkastede etikettruller.",
      },
      {
        role: "Kaffebrenneri & Krydderblander",
        badge: "Rask Oppdatering",
        scenario: "Trenger presis allergenmerking for sennep, selleri og sesam samt batchkode.",
        outcome: "Eksporterer skarpe 300 DPI etikettark og SVG-filer rett fra nettleseren.",
        takeaway: "Profesjonelt uttrykk i butikkhylla uten faste månedsutgifter.",
      },
    ],
    pricingHeading: "Engangspakker med kreditter — ingen abonnement",
    pricingSub:
      "Beregn næringsinnhold og sjekk allergener gratis. Du bruker kreditter kun når du laster ned vannmerkefrie 300 DPI PDF-ark eller SVG — kredittene utløper aldri.",
    faqHeading: "Ofte stilte spørsmål om næringsinnhold og Mattilsynet",
    faqs: [
      {
        q: "Gjelder EU 1169/2011 i Norge selv om Norge ikke er EU-medlem?",
        a: "Ja. Forordningen er fullt ut innlemmet i norsk rett gjennom EØS-avtalen som Matinformasjonsforskriften (FOR-2014-11-28-1497), og følges opp av Mattilsynet.",
      },
      {
        q: "Kan jeg beregne næringsinnhold fra tabeller i stedet for laboratorietest?",
        a: "Ja. Artikkel 31 nr. 4 tillater uttrykkelig beregning fra alminnelig anerkjente og aksepterte råvaredata.",
      },
      {
        q: "Hvordan regnes salt ut i den norske tabellen?",
        a: "Salt beregnes automatisk som natrium × 2,5 etter vedlegg I i Matinformasjonsforskriften.",
      },
      {
        q: "Blir alle 14 allergener uthevet automatisk?",
        a: "Ja. Alle 14 merkepliktige allergener blir fanget opp og uthevet i fet skrift i den vektsorterte ingredienslisten.",
      },
      {
        q: "Hvilket A4-etikettark fungerer rett ut av boksen i Norge?",
        a: "Avery L7160 (21 etiketter pr. A4, 63,5 × 38,1 mm) er forhåndskalibrert i 300 DPI. Skriv ut i 100 % størrelse.",
      },
      {
        q: "Utløper kredittene hvis jeg bare produserer sesongvarer?",
        a: "Nei. Alle kredittpakker er engangskjøp som varer på ubestemt tid.",
      },
    ],
    noticeHeading: "Merknad om datakilder & juridisk ansvar",
    noticeBody:
      "Beregningene bygger på åpne referansedata fra BLS 4.0 (CC BY 4.0), USDA FoodData Central og MEXT. Virksomheten er selv ansvarlig for endelig merkekontroll, steke-/tørketap, holdbarhetsdato og etterlevelse av Mattilsynets forskrifter.",
    relatedHeading: "Andre europeiske & nordiske etikettgeneratorer (EU 1169/2011)",
    ui: {
      statutoryBriefLabel: "Regeloversikt (EØS)",
      preLoadedLabel: "Forhåndsvalgt Standard",
      keySpecsEyebrow: "Nøkkelspesifikasjoner",
      quickStartEyebrow: "Hurtigstart i 3 Trinn",
      printReadyPill: "300 DPI Utskriftsklar",
      jurisdictionSpecLabel: "Regelverk & Format",
      attributionLabel: "Datakilder",
      boundaryLabel: "Ansvarsgrense",
      scenarioLabel: "Situasjon",
      outcomeLabel: "Resultat",
      takeawayLabel: "Fordel",
      oneTimeCreditsSuffix: "engangsbeløp · kreditter",
      choosePackPrefix: "Velg",
      privacyLabel: "Personvern",
      termsLabel: "Vilkår",
      stepPrefix: "TRINN",
      specimenPrefix: "EKSEMPEL",
    },
  },

  /* 8 — DA (Dansk · Archetype 3) */
  {
    locale: "da",
    inLanguage: "da",
    countryNative: "Danmark · DA",
    slug: "naeringsdeklaration-etiket",
    layoutVariant: 3,
    title: "Næringsdeklaration & Etiket (Fødevarestyrelsen / EU 1169/2011) — L7160",
    metaDescription:
      "Beregn næringsdeklaration pr. 100 g efter EU 1169/2011 og Fødevarestyrelsens regler: energi kJ/kcal, salt (natrium × 2,5), 14 fede allergener og 300 DPI Avery L7160 A4-ark.",
    h1: "Næringsdeklaration & Fødevareetiket Generator (EU 1169/2011)",
    subtitle:
      "Beregn automatisk Big-7 næringsindhold pr. 100 g, fremhæv alle 14 allergener med fed skrift i ingredienslisten og udskriv 300 DPI Avery L7160 A4-etiketark.",
    badgeText: "Fødevarestyrelsen · EU 1169/2011 · 14 Allergener",
    footerLinkLabel: "DA · Næringsdeklaration",
    ogImage: "/og/eu/da-naeringsdeklaration-etiket.png",
    ogAlt: "Dansk næringsdeklaration og fødevareetiket efter Fødevarestyrelsen og EU 1169/2011",
    ogCaption: "Næringsindhold pr. 100 g (EU 1169/2011) · 14 Allergener · A4 Avery L7160 (21 pr. ark)",
    breadcrumbHome: "Forside",
    breadcrumbSection: "Europa & Norden",
    trustBadges: [
      "EU 1169/2011 · Fødevarestyrelsen",
      "Saltberegning = Natrium × 2,5",
      "14 Allergener fremhævet auto",
      "Avery L7160 A4-ark (300 DPI)",
    ],
    defaultConfig: {
      productName: "Håndbagt Rugknækbrød med Græskarkerner",
      brandLine: "Møllens Bageri · Danmark",
      netWeightText: "Nettovægt: 230 g e",
      batchCode: "Batch L2604-DK · Bedst før: 11.2027",
      servingSizeG: 25,
      servingSizeLabel: "1 stk. (25 g)",
      servingsPerContainer: 9,
      items: [
        { ingredientId: "rye-flour-dark", grams: 115 },
        { ingredientId: "rolled-oats", grams: 70 },
        { ingredientId: "pumpkin-seeds", grams: 35 },
        { ingredientId: "sesame-seeds", grams: 20 },
        { ingredientId: "canola-oil", grams: 16 },
        { ingredientId: "sea-salt", grams: 3 },
      ],
    },
    whyHeading: "Derfor vælger danske mikrovirksomheder denne næringsberegner frem for Excel",
    whyLead:
      "Manuel næringsberegning i regneark giver ofte fejl i saltomregning, vægtrækkefølge eller allergenmarkering, når Fødevarestyrelsen kommer på kontrolbesøg.",
    whyParagraphs: [
      "LabelShelf beregner med anerkendte åbne fødevaredata (BLS 4.0 CC BY 4.0 og USDA FoodData Central) straks alle syv lovpligtige linjer pr. 100 g efter EU-forordning 1169/2011: energi i kJ og kcal, fedt, heraf mættede fedtsyrer, kulhydrat, heraf sukkerarter, protein og salt.",
      "Ingredienslisten sorteres automatisk efter faldende vægt på fremstillingstidspunktet, og alle 14 allergener fra bilag II fremhæves tydeligt. Eksportér derefter færdige A4-ark til Avery L7160 (21 etiketter pr. ark) i 300 DPI eller en skalerbar SVG-vektorfil.",
    ],
    checklist: [
      "Energi vises altid i både kJ og kcal pr. 100 g i øverste række.",
      "Fast lovpligtig rækkefølge på de 7 næringsstoffer efter EU 1169/2011.",
      "Automatisk saltberegning efter formlen natrium × 2,5.",
      "Alle 14 allergener (gluten, sesam, nødder, mælk, æg, sennep m.fl.) i fed skrift.",
      "Minimum 1,2 mm x-højde og præcis opsætning til Avery L7160 A4.",
    ],
    specTitle: "Mærknings- & Trykspecifikation Danmark",
    specMetrics: [
      { label: "Lovgrundlag", value: "EU 1169/2011 · Fødevarestyrelsen" },
      { label: "Datakilder", value: "BLS 4.0 (CC BY 4.0) · USDA" },
      { label: "Allergener", value: "14 Allergener Bilag II (fed)" },
      { label: "A4 Etiketark", value: "Avery L7160 (21/ark · 300 DPI)" },
    ],
    visualsHeading: "Visuelle Eksempler: Næringsindhold, Allergener & A4-Ark",
    visualsIntro:
      "Se hvordan din danske næringsdeklaration, allergenmarkering og 21-etiketters A4-side ser ud før udskrivning.",
    visuals: [
      {
        src: "/img-eu/da-naeringsdeklaration-etiket/label.webp",
        title: "Næringsindhold pr. 100 g (kJ/kcal)",
        caption: "Skarp sort-hvid tabel med energi, mættede fedtsyrer, sukkerarter, protein og salt.",
        alt: "Dansk næringsdeklaration pr. 100 g efter EU 1169/2011 og Fødevarestyrelsen",
      },
      {
        src: "/img-eu/da-naeringsdeklaration-etiket/allergens.webp",
        title: "Faldende vægt & 14 fede allergener",
        caption: "Automatisk sortering med tydeligt fremhævede RUG/HAVRE (GLUTEN) og SESAMFRØ.",
        alt: "Ingrediensliste efter faldende vægt med 14 fremhævede allergener",
      },
      {
        src: "/img-eu/da-naeringsdeklaration-etiket/sheet.webp",
        title: "Avery L7160 A4 Etiketark (3 × 7)",
        caption: "21 klæbeetiketter (63,5 × 38,1 mm) pr. A4-ark klar til 300 DPI udskrift.",
        alt: "Avery L7160 A4-etiketark med 21 danske fødevareetiketter i 300 DPI",
      },
    ],
    stepsHeading: "Sådan laver du en lovlig dansk næringsdeklaration i 3 trin",
    stepsEyebrow: "3-Trins Workflow",
    steps: [
      {
        num: "01",
        title: "Indtast opskriften i gram eller brug AI-tilstand",
        detail:
          "Søg råvarer i databasen eller indsæt din bageropskrift i AI-tilstand for automatisk omregning til nøjagtige gramvægte.",
      },
      {
        num: "02",
        title: "Tjek 100 g-tabel, QUID-procenter og 14 allergener",
        detail:
          "Gennemgå energi (kJ/kcal), salt (natrium × 2,5), vægtprocenter og fremhævede allergener direkte i live-visningen.",
      },
      {
        num: "03",
        title: "Download 300 DPI Avery L7160 PDF eller vektor-SVG",
        detail:
          "Udskriv A4-arket i 100 % skala på egen printer eller send SVG-filen til trykkeriet.",
      },
    ],
    compliance: {
      heading: "Danske Mærkningsregler — Fødevarestyrelsen & EU 1169/2011",
      statuteBadge: "EU 1169/2011 · Mærkningsvejledningen · Fødevarestyrelsen",
      summary:
        "Fødevarestyrelsen kontrollerer efterlevelsen af EU-forordning 1169/2011 for færdigpakkede fødevarer i Danmark: dansk varebetegnelse, Big-7 næringsdeklaration pr. 100 g, tydelig fremhævning af de 14 allergener og mindst 1,2 mm skriftstørrelse.",
      jurisdiction: "Danmark (DK) — Fødevarestyrelsen (FVST)",
      typographyPrintSpec: "A4 Avery L7160 (63,5 × 38,1 mm) · x-højde ≥ 1,2 mm · 300 DPI PDF",
      databaseAttribution: "Åbne referencetabeller BLS 4.0 (CC BY 4.0) og USDA FoodData Central, kompatible med Frida-metodik.",
      legalBoundary:
        "Husk altid at påføre «Bedst før» eller «Sidste anvendelsesdato», opbevaringsanvisning, nettovægt samt navn og EU-adresse på den ansvarlige fødevarevirksomhed. Ved bagning skal vandtab tages i betragtning.",
      mandatoryRules: [
        {
          tag: "Big-7 EU",
          title: "Obligatorisk Næringsdeklaration pr. 100 g",
          detail: "Energi (kJ/kcal), fedt, heraf mættede fedtsyrer, kulhydrat, heraf sukkerarter, protein og salt.",
        },
        {
          tag: "14 Allergener",
          title: "Tydelig Fremhævning i Ingredienslisten",
          detail: "De 14 allergener i bilag II skal skille sig grafisk ud fra resten af listen, f.eks. med fed skrift.",
        },
        {
          tag: "Art. 22 QUID",
          title: "Mængdeangivelse for Fremhævede Ingredienser",
          detail: "Indgår en ingrediens i varebetegnelsen (f.eks. «med græskarkerner»), skal procentandelen angives.",
        },
        {
          tag: "Art. 13 EU",
          title: "Mindste Skriftstørrelse 1,2 mm (x-højde)",
          detail: "Lovpligtig tekst skal have mindst 1,2 mm x-højde (0,9 mm kun når største overflade er under 80 cm²).",
        },
      ],
    },
    capabilitiesHeading: "Alt til danske gårdbutikker, specialbagerier og fødevareiværksættere",
    capabilities: [
      "Automatisk beregning af Big-7 pr. 100 g og pr. portion efter art. 31, stk. 4 i EU 1169/2011.",
      "Lovpligtig saltberegning (natrium × 2,5) uden manuelle omregningsfejl.",
      "Automatisk sortering efter faldende vægt med procentvisning til QUID-krav.",
      "Automatisk genkendelse og fremhævning af alle 14 europæiske allergener.",
      "Vejledende tjek af ernæringsanprisninger (lavt sukkerindhold, proteinkilde, kilde til kostfibre).",
      "Eksport i 300 DPI PDF til Avery L7160 A4 (21 etiketter) eller vektor-SVG.",
    ],
    scopeHeading: "Hvad værktøjet klarer — og hvad du selv bør gennemgå",
    inScopeTitle: "Inkluderet i LabelShelf Danmark-studiet",
    inScope: [
      "Teoretisk næringsberegning ud fra anerkendte åbne databaser (BLS 4.0 & USDA).",
      "Tilføj egne råvarer med leverandørens eksakte produktspecifikation.",
      "Skarpt tabel- og allergenlayout klar til 300 DPI A4-udskrivning.",
      "Engangskøb af kreditter uden månedligt abonnement.",
    ],
    outScopeTitle: "Afgrænsning & virksomhedens ansvar",
    outScope: [
      "Erstatter ikke laboratorieanalyse ved kraftig indkogning, tørring eller fermentering.",
      "Udstedelse af GS1/EAN-stregkoder og registrering hos Fødevarestyrelsen foregår separat.",
      "Sundhedsanprisninger (EU 1924/2006) og Nøglehulsmærket kræver særskilt kontrol.",
      "Brug fugtbestandigt etikettepapir til kølevarer og olieholdige produkter.",
    ],
    personasHeading: "Danske fødevareproducenter der bruger LabelShelf hver uge",
    personas: [
      {
        role: "Specialbageri & Knækbrødsproducent",
        badge: "Gluten & Sesam",
        scenario: "Pakker rugknækbrød, granola og småkager til gårdbutikker og delikatesseforretninger.",
        outcome: "Beregner næringsindhold pr. 100 g og fremhæver rug, havre og sesamfrø automatisk.",
        takeaway: "Tryghed ved Fødevarestyrelsens smiley-kontrol.",
      },
      {
        role: "Gårdbutik, Biavler & Marmeladekogeri",
        badge: "Små Batcher A4",
        scenario: "Lancerer sæsonvarer i små serier på 25–100 glas uden budget til trykkeriopstart.",
        outcome: "Gemmer opskrifterne og udskriver 21-up Avery L7160 A4-ark direkte på kontoret.",
        takeaway: "Minimal etikettespild ved skiftende sæsonsmage.",
      },
      {
        role: "Mikroristeri & Krydderiblander",
        badge: "Hurtig Opdatering",
        scenario: "Skal hurtigt opdatere batchnumre og allergener som sennep, selleri og sesam.",
        outcome: "Eksporterer skarpe 300 DPI etiketter og vektor-SVG på få minutter.",
        takeaway: "Professionel emballage fra første produktionsdag.",
      },
    ],
    pricingHeading: "Engangspakker med kreditter — intet abonnement",
    pricingSub:
      "Beregn næringsindhold og tjek allergener helt gratis. Køb først en engangspakke, når du vil eksportere rene 300 DPI PDF-ark eller SVG — kreditter udløber aldrig.",
    faqHeading: "Ofte stillede spørgsmål om næringsdeklaration i Danmark",
    faqs: [
      {
        q: "Godkender Fødevarestyrelsen beregnede næringsværdier uden laboratorietest?",
        a: "Ja. Artikel 31, stk. 4 i EU-forordning 1169/2011 tillader udtrykkeligt beregning ud fra almindeligt fastslåede og anerkendte fødevaredata.",
      },
      {
        q: "Hvordan beregnes salt i den danske næringsdeklaration?",
        a: "Salt beregnes automatisk som natrium × 2,5 i overensstemmelse med bilag I i EU 1169/2011.",
      },
      {
        q: "Bliver alle 14 allergener fremhævet automatisk?",
        a: "Ja. Alle 14 mærkningspligtige allergener fra bilag II genkendes og fremhæves med fed skrift i ingredienslisten.",
      },
      {
        q: "Hvilket A4-etiketark passer direkte til PDF-eksporten?",
        a: "Avery L7160 (21 etiketter pr. A4, 63,5 × 38,1 mm) er forudkalibreret i 300 DPI. Udskriv blot i 100 % størrelse.",
      },
      {
        q: "Kan jeg tilføje egne ingredienser fra min leverandørs datablad?",
        a: "Ja. I den klassiske editor kan du hurtigt oprette egne råvarer med vægt i gram og kcal pr. 100 g.",
      },
      {
        q: "Udløber mine kreditter efter et bestemt tidsrum?",
        a: "Nej. Alle kreditpakker er engangskøb uden udløbsdato og uden automatisk fornyelse.",
      },
    ],
    noticeHeading: "Oplysning om datakilder & juridisk ansvar",
    noticeBody:
      "Beregningerne bygger på åbne referencetabeller (BLS 4.0 CC BY 4.0, USDA FoodData Central og MEXT). Fødevarevirksomheden bærer fortsat ansvaret for slutkontrol, svind under tilberedning, holdbarhedsmærkning og gældende regler fra Fødevarestyrelsen.",
    relatedHeading: "Andre europæiske & nordiske etiketgeneratorer (EU 1169/2011)",
    ui: {
      statutoryBriefLabel: "Regeloverblik",
      preLoadedLabel: "Forudvalgt Standard",
      keySpecsEyebrow: "Nøglespecifikationer",
      quickStartEyebrow: "Hurtig Start i 3 Trin",
      printReadyPill: "300 DPI Klar til Tryk",
      jurisdictionSpecLabel: "Regelgrundlag & Format",
      attributionLabel: "Datakilder",
      boundaryLabel: "Ansvarsgrænse",
      scenarioLabel: "Scenarie",
      outcomeLabel: "Resultat",
      takeawayLabel: "Fordel",
      oneTimeCreditsSuffix: "engangsbeløb · kreditter",
      choosePackPrefix: "Vælg",
      privacyLabel: "Privatlivspolitik",
      termsLabel: "Vilkår",
      stepPrefix: "TRIN",
      specimenPrefix: "EKSEMPEL",
    },
  },

  /* 9 — FI (Suomi · Archetype 4 — includes mandatory FI/SV bilingual note!) */
  {
    locale: "fi",
    inLanguage: "fi",
    countryNative: "Suomi · FI/SV",
    slug: "ravintosisalto-pakkausmerkinta",
    layoutVariant: 4,
    title: "Ravintosisältölaskuri & Pakkausmerkintä (Ruokavirasto / FI+SV) — L7160",
    metaDescription:
      "Laske EU 1169/2011 ravintosisältö per 100 g Ruokaviraston ohjeiden mukaisesti: kJ/kcal, suola (natrium × 2,5), 14 lihavoitua allergeenia, FI/SV kaksikielisyysmuistutus ja 300 DPI Avery L7160 A4-arkit.",
    h1: "Ravintosisältölaskuri & Pakkausmerkintä (Ruokavirasto / EU 1169)",
    subtitle:
      "Laske lakisääteinen Big-7 ravintoarvoilmoitus per 100 g, korosta 14 allergeenia lihavoituna ja huomioi Suomen FI/SV-kaksikielisyysvaatimus valmiilla 300 DPI Avery L7160 A4-arkeilla.",
    badgeText: "Ruokavirasto · EU 1169/2011 · FI/SV Kaksikielisyys",
    footerLinkLabel: "FI · Ravintosisältö (FI/SV)",
    ogImage: "/og/eu/fi-ravintosisalto-pakkausmerkinta.png",
    ogAlt: "Suomalainen ravintosisältölaskuri ja pakkausmerkintä Ruokaviraston ja EU 1169/2011 sääntöjen mukaan",
    ogCaption: "Ravintosisältö / Näringsvärde 100 g (EU 1169/2011) · 14 Allergeenia · FI/SV · Avery L7160 A4",
    breadcrumbHome: "Etusivu",
    breadcrumbSection: "Eurooppa & Pohjoismaat",
    trustBadges: [
      "Ruokavirasto · EU 1169/2011",
      "FI + SV Kaksikielisyys (Elintarvikelaki)",
      "14 Allergeenia lihavoituna auto",
      "Avery L7160 A4-arkit (300 DPI)",
    ],
    defaultConfig: {
      productName: "Kaurapähkinä-Granola & Mustikka / Havrenötgranola",
      brandLine: "Metsäpantry Oy · Suomi / Finland",
      netWeightText: "Sisällön määrä / Nettovikt: 320 g e",
      batchCode: "Erä / Lot L2604-FI · Parasta ennen / Bäst före: 11.2027",
      servingSizeG: 45,
      servingSizeLabel: "1 annos / portion (45 g)",
      servingsPerContainer: 7,
      items: [
        { ingredientId: "rolled-oats", grams: 165 },
        { ingredientId: "raw-honey", grams: 48 },
        { ingredientId: "hazelnuts", grams: 42 },
        { ingredientId: "pumpkin-seeds", grams: 30 },
        { ingredientId: "blueberries", grams: 28 },
        { ingredientId: "canola-oil", grams: 22 },
        { ingredientId: "sea-salt", grams: 2 },
      ],
    },
    whyHeading: "Miksi suomalaiset pientuottajat valitsevat tämän ravintosisältölaskurin",
    whyLead:
      "Käsin laskeminen taulukkolaskennassa vie aikaa ja johtaa helposti virheisiin suolakertoimessa (natrium × 2,5), ainesosien painojärjestyksessä tai kaksikielisten FI/SV-merkintöjen tarkistuksessa.",
    whyParagraphs: [
      "LabelShelf laskee virallisiin avoimiin elintarviketietoihin (BLS 4.0 CC BY 4.0 ja USDA FoodData Central) pohjautuen kaikki seitsemän EU 1169/2011 -asetuksen vaatimaa ravintoarvoriviä per 100 g: energia (kJ/kcal), rasva, josta tyydyttynyttä, hiilihydraatit, joista sokereita, proteiini ja suola.",
      "Ainesosaluettelo järjestetään automaattisesti valmistushetken painon mukaan alenevaan järjestykseen ja kaikki 14 liitteen II allergeenia korostetaan. Suomen markkinoilla myytävissä pakkauksissa voit hyödyntää valmista FI/SV-tarkistuslistaamme ja tulostaa 21 tarraa A4-arkille Avery L7160 -pohjalla 300 DPI:n tarkkuudella.",
    ],
    checklist: [
      "Energia ilmoitetaan aina sekä kJ että kcal per 100 g ylimmällä rivillä.",
      "Lakisääteinen Big-7 järjestys EU-asetuksen 1169/2011 liitteen XV mukaisesti.",
      "Suola lasketaan automaattisesti kaavalla natrium × 2,5 (ei pelkkänä natriumina).",
      "Kaikki 14 allergeenia korostetaan automaattisesti lihavoinnilla ainesosaluettelossa.",
      "Suomessa myytäviin pakkauksiin pakollinen FI + SV kaksikielisyys (kaksikielisissä kunnissa ja valtakunnallisessa myynnissä).",
    ],
    specTitle: "Ruokavirasto- & Tulostusmääritykset Suomi (FI/SV)",
    specMetrics: [
      { label: "Säädökset", value: "EU 1169/2011 · MMMa 834/2014" },
      { label: "Kielivaatimus", value: "Suomi + Ruotsi (FI / SV)" },
      { label: "Allergeenit", value: "14 Allergeenia lihavoituna" },
      { label: "A4 Tarra-arkki", value: "Avery L7160 (21/arkki · 300 DPI)" },
    ],
    visualsHeading: "Esimerkit: Ravintosisältö 100 g, Allergeenit & Avery L7160 -arkki",
    visualsIntro:
      "Katso, miten kaksikielisyyden huomioiva suomalainen ravintoarvotaulukko, allergeenikorostus ja 21 tarran A4-arkki tulostuvat.",
    visuals: [
      {
        src: "/img-eu/fi-ravintosisalto-pakkausmerkinta/label.webp",
        title: "Ravintosisältö / Näringsvärde per 100 g",
        caption: "Selkeä korkean kontrastin taulukko: energia (kJ/kcal), tyydyttynyt rasva, sokerit, proteiini ja suola.",
        alt: "Suomalainen ravintosisältötaulukko per 100 g EU 1169/2011 ja FI/SV-merkinnät",
      },
      {
        src: "/img-eu/fi-ravintosisalto-pakkausmerkinta/allergens.webp",
        title: "Painojärjestys & 14 allergeenia lihavoituna",
        caption: "Automaattinen aleneva järjestys ja korostus (KAURA/HAVRE GLUTEENI, HASSELPÄHKINÄ/HASSELNÖT).",
        alt: "Ainesosaluettelo painojärjestyksessä ja 14 lihavoitua allergeenia",
      },
      {
        src: "/img-eu/fi-ravintosisalto-pakkausmerkinta/sheet.webp",
        title: "Avery L7160 A4 Tarra-arkki (3 × 7)",
        caption: "21 tarraa (63,5 × 38,1 mm) yhdellä A4-arkilla valmiina 300 DPI tulostukseen.",
        alt: "Avery L7160 A4 tarra-arkki 21 suomalaiselle pakkausmerkinnälle 300 DPI",
      },
    ],
    stepsHeading: "Luo Ruokaviraston ohjeiden mukainen pakkausmerkintä 3 vaiheessa",
    stepsEyebrow: "3 Vaiheen Pikaopas",
    steps: [
      {
        num: "01",
        title: "Syötä resepti grammoina tai käytä AI-tilaa",
        detail:
          "Valitse raaka-aineet sisäänrakennetusta tietokannasta tai liitä reseptisi AI-tilaan, joka muuntaa keittiömitat tarkoiksi grammoiksi.",
      },
      {
        num: "02",
        title: "Tarkista 100 g arvot, allergeenit ja FI/SV-merkinnät",
        detail:
          "Varmista kJ/kcal, suola (natrium × 2,5), QUID-prosentit sekä suomen- ja ruotsinkieliset pakolliset merkinnät.",
      },
      {
        num: "03",
        title: "Lataa 300 DPI Avery L7160 PDF-arkki tai SVG-vektori",
        detail:
          "Tulosta tarra-arkki 100 % mittakaavassa omalla tulostimella tai toimita SVG-tiedosto tarrapainoon.",
      },
    ],
    compliance: {
      heading: "Suomen Pakkausmerkintävaatimukset — Ruokavirasto, EU 1169/2011 & FI/SV Kaksikielisyys",
      statuteBadge: "EU 1169/2011 · MMMa 834/2014 · FI/SV Kaksikielisyys",
      summary:
        "Suomessa elintarvikkeiden pakkausmerkintöjä säätelevät EU-asetus 1169/2011 sekä kansallinen MMM:n asetus 834/2014 (valvonta Ruokavirasto ja kuntien elintarvikevalvonta). Kaksikielisissä kunnissa ja valtakunnallisessa jakelussa pakolliset pakkausmerkinnät on tehtävä sekä suomeksi että ruotsiksi (FI + SV) — yksikielisessä suomenkielisessä kunnassa myytäessä riittää pelkkä suomi.",
      jurisdiction: "Suomi (FI) — Ruokavirasto & MMMa 834/2014 (FI/SV)",
      typographyPrintSpec: "A4 Avery L7160 (63,5 × 38,1 mm) · kirjasinkoko x ≥ 1,2 mm · 300 DPI PDF",
      databaseAttribution: "Avoimet vertailutietokannat BLS 4.0 (CC BY 4.0) ja USDA FoodData Central (Fineli-laskentatavan mukainen rakenne).",
      legalBoundary:
        "Muista lisätä lopulliseen pakkaukseen parasta ennen / viimeinen käyttöajankohta, erätunnus, alkuperämaa tarvittaessa, toimijan nimi ja osoite sekä Suomessa vaadittu FI/SV-kaksikielisyys aina kun tuotetta myydään kaksikielisissä kunnissa tai verkkokaupassa koko maahan. Huomioi myös voimakassuolaisuusmerkintä (MMMa 1010/2014), jos tuoteryhmän suolaraja ylittyy.",
      mandatoryRules: [
        {
          tag: "FI + SV Laki",
          title: "Kaksikielisyysvaatimus (MMMa 834/2014 4 §)",
          detail: "Kaksikielisissä kunnissa ja valtakunnallisessa myynnissä pakolliset pakkausmerkinnät (nimi, ainesosat, allergeenit, ravintosisältö) vaaditaan sekä suomeksi että ruotsiksi.",
        },
        {
          tag: "Big-7 EU",
          title: "Ravintoarvoilmoitus per 100 g (kJ/kcal)",
          detail: "Energia, rasva, josta tyydyttynyttä, hiilihydraatit, joista sokereita, proteiini ja suola (natrium × 2,5).",
        },
        {
          tag: "14 Allergeenia",
          title: "Allergeenien Korostaminen Ainesosaluettelossa",
          detail: "Kaikki 14 liitteen II allergeenia tulee erottaa selkeästi muusta tekstistä esimerkiksi lihavoinnilla molemmilla kielillä.",
        },
        {
          tag: "Suolaraja & 1,2mm",
          title: "Kirjasinkoko ≥ 1,2 mm & Voimakassuolaisuus",
          detail: "Vähimmäiskirjasinkoko on 1,2 mm (0,9 mm vain jos suurin pinta-ala < 80 cm²). Tarkista myös Suomen kansallinen voimakassuolaisuusmerkintä.",
        },
      ],
    },
    capabilitiesHeading: "Kaikki suomalaisille lähiruokatuottajille, leipomoille ja paahtimoille",
    capabilities: [
      "Big-7 ravintoarvojen automaattinen laskenta per 100 g ja annos EU 1169/2011 art. 31(4) mukaisesti.",
      "Tarkka suolalaskenta (natrium × 2,5) ilman käsin tehtyjä yksikkömuunnosvirheitä.",
      "Ainesosien aleneva painojärjestys ja QUID-prosentit suoraan reseptistä.",
      "Kaikkien 14 EU-allergeenin automaattinen tunnistus ja lihavointi.",
      "Ravitsemusväitteiden alustava tarkistus (vähäsokerinen, proteiinin lähde, runsaskuituinen).",
      "Tulostusvalmis 300 DPI PDF-arkki Avery L7160 A4 -tarroille (21/arkki) sekä vektori-SVG.",
    ],
    scopeHeading: "Mitä työkalu sisältää ja mitä tuottajan tulee itse varmistaa",
    inScopeTitle: "Sisältyy LabelShelf Suomi-studioon",
    inScope: [
      "Teoreettinen ravintosisältölaskenta virallisista avoimista taulukoista (BLS 4.0 & USDA).",
      "Omien raaka-aineiden lisäys tavarantoimittajan tuotetietojen pohjalta.",
      "Selkeä ravintoarvotaulukko, allergeenikorostus ja 300 DPI A4-tarra-arkit.",
      "Kertamaksulliset krediittipaketit ilman kuukausitilausta.",
    ],
    outScopeTitle: "Rajaukset & toimijan vastuu",
    outScope: [
      "Ei korvaa laboratorioanalyysiä, jos paisto tai kuivaus muuttaa kosteuspitoisuutta merkittävästi.",
      "Ei myönnä GS1/EAN-viivakoodeja eikä tee Oiva-elintarvikehuoneistoilmoituksia.",
      "Tarkista ruotsinkieliset käännökset (FI/SV) ja kansalliset voimakassuolaisuusrajat ennen valtakunnallista myyntiä.",
      "Valitse kosteutta kestävä tarramateriaali kylmätuotteille ja lasipurkeille.",
    ],
    personasHeading: "Suomalaiset elintarvikeyrittäjät, jotka säästävät aikaa LabelShelfillä",
    personas: [
      {
        role: "Pienleipomo & Granolan Valmistaja",
        badge: "FI/SV & Allergeenit",
        scenario: "Myy kauragranolaa, näkkileipää ja keksejä REKO-ringeissä sekä valtakunnallisissa erikoiskaupoissa.",
        outcome: "Laskee ravintosisällön minuuteissa, korostaa kauran ja pähkinät sekä tulostaa Avery L7160 -arkit.",
        takeaway: "Valmis Oiva-tarkastukseen ilman raskaita kuluja.",
      },
      {
        role: "Hunaja-, Hillo- & Marjatila",
        badge: "Kausierät A4",
        scenario: "Pakkaa 30–120 purkin kausieriä mustikka- ja marjatuotteista suoramyyntiin.",
        outcome: "Tallentaa reseptit kirjastoon ja tulostaa 21 tarran A4-arkkeja tarpeen mukaan.",
        takeaway: "Ei turhia minimitilauksia tarrapainoista.",
      },
      {
        role: "Pienpaahtimo & Maustesekoittaja",
        badge: "Nopeat Päivitykset",
        scenario: "Päivittää eränumerot ja tarkistaa sinapin, sellerin sekä seesamin allergeenit.",
        outcome: "Vie terävät 300 DPI -tarrat ja SVG-tiedostot suoraan selaimesta.",
        takeaway: "Huoliteltu pakkausmerkintä ilman kuukausimaksuja.",
      },
    ],
    pricingHeading: "Kertamaksulliset krediittipaketit — ei kuukausitilausta",
    pricingSub:
      "Laske ravintosisältö ja tarkista allergeenit maksutta. Käytä krediittejä vasta kun lataat vesileimattomia 300 DPI PDF-arkkeja tai SVG-tiedostoja — krediitit eivät vanhene.",
    faqHeading: "Usein kysyttyä ravintosisältölaskurista ja Ruokaviraston säännöistä",
    faqs: [
      {
        q: "Milloin pakkausmerkintöjen on oltava Suomessa sekä suomeksi että ruotsiksi (FI/SV)?",
        a: "MMM:n asetuksen 834/2014 4 §:n mukaan kaksikielisissä kunnissa ja valtakunnallisessa myynnissä (esim. verkkokauppa koko Suomeen) pakolliset merkinnät on tehtävä sekä suomeksi että ruotsiksi. Vain yksikielisessä kunnassa myytäessä riittää kyseisen kunnan kieli.",
      },
      {
        q: "Hyväksyykö Ruokavirasto taulukoista lasketun ravintosisällön ilman laboratoriota?",
        a: "Kyllä. EU-asetuksen 1169/2011 artikla 31(4) sallii ravintoarvojen laskemisen yleisesti vahvistetuista ja hyväksytyistä raaka-ainetiedoista.",
      },
      {
        q: "Miten suolan määrä lasketaan ravintosisältötaulukkoon?",
        a: "Suola lasketaan automaattisesti kaavalla natrium × 2,5 EU-asetuksen liitteen I mukaisesti.",
      },
      {
        q: "Korostuvatko kaikki 14 allergeenia automaattisesti?",
        a: "Kyllä. Kaikki 14 liitteen II allergeenia tunnistetaan ja korostetaan lihavoinnilla alenevassa painojärjestyksessä olevassa ainesosaluettelossa.",
      },
      {
        q: "Mikä A4-tarra-arkki sopii suoraan tulostukseen Suomessa?",
        a: "Avery L7160 (21 tarraa per A4, 63,5 × 38,1 mm) on esikalibroitu 300 DPI:n tarkkuudelle. Tulosta PDF 100 % koossa.",
      },
      {
        q: "Vanhenevatko ostetut krediitit?",
        a: "Eivät. Kaikki krediittipaketit ovat kertamaksuja ilman vanhenemisaikaa tai automaattista uusiutumista.",
      },
    ],
    noticeHeading: "Huomautus tietolähteistä & toimijan vastuusta",
    noticeBody:
      "Laskelmat perustuvat avoimiin vertailutietokantoihin (BLS 4.0 CC BY 4.0, USDA FoodData Central, MEXT). Elintarvikealan toimija vastaa lopullisten FI/SV-merkintöjen, paistohävikin, voimakassuolaisuusrajojen ja Ruokaviraston määräysten noudattamisesta.",
    relatedHeading: "Muut eurooppalaiset & pohjoismaiset EU 1169/2011 -laskurit",
    ui: {
      statutoryBriefLabel: "Säädöstiivistelmä",
      preLoadedLabel: "Esivalittu Standardi",
      keySpecsEyebrow: "Keskeiset Tiedot",
      quickStartEyebrow: "Pika-aloitus 3 Vaiheessa",
      printReadyPill: "300 DPI Tulostusvalmis",
      jurisdictionSpecLabel: "Säädökset & Formaatti",
      attributionLabel: "Tietolähteet",
      boundaryLabel: "Vastuuraja",
      scenarioLabel: "Tilanne",
      outcomeLabel: "Tulos",
      takeawayLabel: "Hyöty",
      oneTimeCreditsSuffix: "kertamaksu · krediittiä",
      choosePackPrefix: "Valitse",
      privacyLabel: "Tietosuoja",
      termsLabel: "Käyttöehdot",
      stepPrefix: "VAIHE",
      specimenPrefix: "ESIMERKKI",
    },
  },
];

export const EU_LOCALIZED_HREFLANG_LANGUAGES: Record<string, string> = {
  "x-default": "https://labelshelf.org/labels/eu-lmiv-nutrition-table-generator",
  en: "https://labelshelf.org/labels/eu-lmiv-nutrition-table-generator",
  ...Object.fromEntries(
    EU_LOCALIZED_PAGES.map((p) => [p.locale, `https://labelshelf.org/${p.locale}/${p.slug}`])
  ),
};

export function getEuLocalizedPage(locale: string, slug: string): EuLocalizedLabelPage | undefined {
  return EU_LOCALIZED_PAGES.find((p) => p.locale === locale && p.slug === slug);
}

export function getRelatedEuLocalizedPages(
  currentLocale: Locale,
  limit = 6
): EuLocalizedLabelPage[] {
  return EU_LOCALIZED_PAGES.filter((p) => p.locale !== currentLocale).slice(0, limit);
}
