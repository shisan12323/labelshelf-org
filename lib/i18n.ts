export type Locale =
  | "en"
  | "de"
  | "fr"
  | "es"
  | "pl"
  | "nl"
  | "it"
  | "sv"
  | "nb"
  | "da"
  | "fi"
  | "ja"
  | "pt";

export const SUPPORTED_LOCALES: Locale[] = [
  "en",
  "de",
  "fr",
  "es",
  "pl",
  "nl",
  "it",
  "sv",
  "nb",
  "da",
  "fi",
  "ja",
  "pt",
];

export const NON_EN_LOCALES: Exclude<Locale, "en">[] = [
  "de",
  "fr",
  "es",
  "pl",
  "nl",
  "it",
  "sv",
  "nb",
  "da",
  "fi",
  "ja",
  "pt",
];

export const LOCALE_LABELS: Record<Locale, { code: string; native: string; href: string }> = {
  en: { code: "EN", native: "English", href: "/" },
  de: { code: "DE", native: "Deutsch", href: "/de" },
  fr: { code: "FR", native: "Français", href: "/fr" },
  es: { code: "ES", native: "Español", href: "/es" },
  pl: { code: "PL", native: "Polski", href: "/pl" },
  nl: { code: "NL", native: "Nederlands", href: "/nl" },
  it: { code: "IT", native: "Italiano", href: "/it" },
  sv: { code: "SV", native: "Svenska", href: "/sv" },
  nb: { code: "NB", native: "Norsk Bokmål", href: "/nb" },
  da: { code: "DA", native: "Dansk", href: "/da" },
  fi: { code: "FI", native: "Suomi", href: "/fi" },
  ja: { code: "JA", native: "日本語", href: "/ja" },
  pt: { code: "PT", native: "Português", href: "/pt" },
};

export const HOME_HREFLANG_LANGUAGES: Record<string, string> = {
  "x-default": "https://labelshelf.org/",
  en: "https://labelshelf.org/",
  de: "https://labelshelf.org/de",
  fr: "https://labelshelf.org/fr",
  es: "https://labelshelf.org/es",
  pl: "https://labelshelf.org/pl",
  nl: "https://labelshelf.org/nl",
  it: "https://labelshelf.org/it",
  sv: "https://labelshelf.org/sv",
  nb: "https://labelshelf.org/nb",
  da: "https://labelshelf.org/da",
  fi: "https://labelshelf.org/fi",
  ja: "https://labelshelf.org/ja",
  pt: "https://labelshelf.org/pt",
};

export interface LocaleDictionary {
  metaTitle: string;
  metaDescription: string;
  heroBadge: string;
  heroH1: string;
  heroSubtitle: string;
  navStudio: string;
  navPresets: string;
  navPricing: string;
  navLibrary: string;
  navAbout: string;
  navSignIn: string;
  creditsUnit: string;
  studioTitle: string;
  studioSubtitle: string;
  sectionStandardsH2: string;
  sectionStandardsBody: string;
  sectionDirectoryH2: string;
  sectionDirectoryBody: string;
  sectionSheetsH2: string;
  sectionSheetsBody: string;
  ctaPricing: string;
}

export const I18N_DICT: Record<Locale, LocaleDictionary> = {
  en: {
    metaTitle: "LabelShelf — Compliance Nutrition, Candle, Cosmetics & Care Label Maker",
    metaDescription:
      "Calculate official USDA, BLS 4.0 & MEXT nutrition facts, auto-bold US/EU/Japan allergens, design ASTM/CLP candle, INCI soap & ISO garment care labels, and print 300 DPI Avery or A-One sheets.",
    heroBadge: "USDA FDC · German BLS 4.0 · Japan MEXT · 300 DPI Print Sheets",
    heroH1: "Compliance Nutrition & Product Label Studio for Small-Batch Makers",
    heroSubtitle:
      "Calculate per-100g and per-serving macros from official nutrition tables, sort ingredients by weight with bolded allergens, and export 300 DPI Avery or A-One sticker sheets in minutes.",
    navStudio: "Label Studio",
    navPresets: "28 Templates",
    navPricing: "Credit Packs",
    navLibrary: "Library",
    navAbout: "Data Sources",
    navSignIn: "Sign In",
    creditsUnit: "credits",
    studioTitle: "Interactive Compliance Label Workbench",
    studioSubtitle: "Switch between Food Nutrition, Candle Safety, Cosmetics INCI, and Garment Care.",
    sectionStandardsH2: "Built Around Official Food, Safety & Packaging Standards",
    sectionStandardsBody:
      "Every label layout follows statutory typography rules: FDA 2020 vertical Nutrition Facts with % Daily Values, EU LMIV 1169/2011 Big-7 tables with kJ/kcal and bolded EU-14 allergens, Japan Food Labeling Act boxes, ASTM F2417 & EU CLP candle warnings, EU 1223/2009 INCI soap declarations, and ISO 3758 garment care symbols.",
    sectionDirectoryH2: "28 Ready-to-Print Compliance Label Presets",
    sectionDirectoryBody:
      "Start from a pre-configured regulatory workspace tailored to your exact jar, pouch, candle vessel, or garment tag.",
    sectionSheetsH2: "Exact 300 DPI Sticker Sheet Imposition",
    sectionSheetsBody:
      "Generate crisp single labels or multi-up PDF sheets aligned to Avery 5160 (30-up), Avery 5163 (10-up), Avery 5164 (6-up), Avery L7160 (21-up A4), and Japan A-One 28912 (12-up A4).",
    ctaPricing: "View One-Time Credit Packs",
  },
  de: {
    metaTitle: "LabelShelf — Nährwerttabelle LMIV, Kerzen CLP, INCI & Pflegeetiketten Generator",
    metaDescription:
      "Berechnen Sie Nährwerte nach BLS 4.0 & EU LMIV 1169/2011, heben Sie EU-14 Allergene fett hervor, erstellen Sie CLP-Kerzen-, INCI-Seifen- & ISO-Pflegeetiketten auf Avery L7160 A4-Bögen.",
    heroBadge: "BLS 4.0 (CC BY 4.0) · EU LMIV 1169/2011 · Avery L7160 A4",
    heroH1: "Nährwerttabelle & Produktetiketten-Studio für Manufakturen",
    heroSubtitle:
      "Berechnen Sie Big-7-Nährwerte (kJ/kcal) aus offiziellen BLS-4.0-Daten, sortieren Sie Zutaten automatisch absteigend nach Gewicht mit fettgedruckten EU-14 Allergenen und drucken Sie 300-DPI-Bögen.",
    navStudio: "Etiketten-Studio",
    navPresets: "28 Vorlagen",
    navPricing: "Credit-Pakete",
    navLibrary: "Bibliothek",
    navAbout: "Datenquellen",
    navSignIn: "Anmelden",
    creditsUnit: "Credits",
    studioTitle: "Interaktiver LMIV- & Etiketten-Rechner",
    studioSubtitle: "Wechseln Sie zwischen Nährwerttabelle, Kerzen-CLP, Kosmetik-INCI und Textilpflege.",
    sectionStandardsH2: "Konform mit EU LMIV 1169/2011, CLP & Kosmetikverordnung",
    sectionStandardsBody:
      "Unsere Druckvorlagen richten sich nach europäischen und internationalen Vorschriften: Big-7 Nährwerttabellen mit kJ/kcal und Salzberechnung, CLP-Gefahrensymbole für Duftkerzen, INCI-Listen mit PAO-Tiegel und ISO-3758-Pflegesymbole.",
    sectionDirectoryH2: "28 Spezialisierte Compliance-Etiketten-Vorlagen",
    sectionDirectoryBody:
      "Öffnen Sie direkt das passende Etikettenformat für Honiggläser, Olivenöl, Backwaren, Naturseife oder Duftkerzen.",
    sectionSheetsH2: "Exakter 300-DPI-Bogendruck für Avery L7160 & US-Bögen",
    sectionSheetsBody:
      "Exportieren Sie einzelne Vektor-Etiketten oder druckfertige A4-Aufkleberbögen passgenau für Avery Zweckform L7160 (21-fach), Avery 5160/5163/5164 und A-One 28912.",
    ctaPricing: "Einmalige Credit-Pakete ansehen",
  },
  fr: {
    metaTitle: "LabelShelf — Générateur d'Étiquettes Nutritionnelles INCO, Bougies CLP & INCI",
    metaDescription:
      "Calculez les valeurs nutritionnelles UE 1169/2011 (INCO), mettez en gras les 14 allergènes, créez vos étiquettes bougies CLP, savons INCI et entretien ISO 3758 en PDF 300 DPI.",
    heroBadge: "UE INCO 1169/2011 · USDA · BLS 4.0 · Planches Avery L7160 A4",
    heroH1: "Studio d'Étiquettes Nutritionnelles & Réglementaires pour Artisans",
    heroSubtitle:
      "Calculez automatiquement kJ/kcal et nutriments pour 100 g, triez les ingrédients par poids décroissant avec allergènes en gras et exportez vos planches A4 300 DPI.",
    navStudio: "Studio",
    navPresets: "28 Modèles",
    navPricing: "Packs Crédits",
    navLibrary: "Bibliothèque",
    navAbout: "Sources",
    navSignIn: "Connexion",
    creditsUnit: "crédits",
    studioTitle: "Atelier d'Étiquetage Conforme",
    studioSubtitle: "Alimentation INCO/FDA, Bougies CLP/ASTM, Cosmétiques INCI et Textile ISO 3758.",
    sectionStandardsH2: "Conçu selon les Normes Alimentaires et Sécurité en Vigueur",
    sectionStandardsBody:
      "Chaque gabarit applique la mise en page réglementaire : tableau nutritionnel Big-7 UE, déclaration des 14 allergènes majeurs, pictogrammes CLP pour bougies parfumées, liste INCI 1223/2009 et symboles d'entretien textile.",
    sectionDirectoryH2: "28 Modèles d'Étiquettes Prêts à Imprimer",
    sectionDirectoryBody:
      "Sélectionnez un modèle préconfiguré pour confitures, miel, huile d'olive, café torréfié, savons saponifiés à froid ou bougies artisanales.",
    sectionSheetsH2: "Imposition 300 DPI pour Planches Avery & A-One",
    sectionSheetsBody:
      "Exportez un fichier PDF prêt pour l'imprimerie sur planches Avery L7160 (21 par page A4), Avery 5160, 5163, 5164 et A-One 28912.",
    ctaPricing: "Voir les Packs de Crédits",
  },
  es: {
    metaTitle: "LabelShelf — Creador de Etiquetas Nutricionales FDA, UE LMIV, Velas e INCI",
    metaDescription:
      "Calcula tablas nutricionales con bases USDA, BLS 4.0 y MEXT, resalta alérgenos obligatorios en negrita, diseña etiquetas CLP de velas, INCI de jabones y exporta hojas Avery en PDF 300 DPI.",
    heroBadge: "USDA FDC · UE 1169/2011 · Hojas Avery 300 DPI",
    heroH1: "Estudio de Etiquetas Nutricionales y Normativas para Productores Artesanales",
    heroSubtitle:
      "Calcula valores por 100 g y por ración, ordena ingredientes por peso descendente con alérgenos en negrita y genera pliegos imprimibles a 300 DPI en minutos.",
    navStudio: "Estudio",
    navPresets: "28 Plantillas",
    navPricing: "Paquetes",
    navLibrary: "Biblioteca",
    navAbout: "Fuentes",
    navSignIn: "Entrar",
    creditsUnit: "créditos",
    studioTitle: "Mesa de Etiquetado Normativo",
    studioSubtitle: "Alimentos FDA/UE/Japón, Velas ASTM/CLP, Cosmética INCI y Cuidado Textil ISO.",
    sectionStandardsH2: "Alineado con Normativas Oficiales de Alimentación y Seguridad",
    sectionStandardsBody:
      "Cada formato sigue los requisitos legales de rotulación: tabla Nutrition Facts FDA 2020, cuadro nutricional UE 1169/2011, advertencias ASTM/CLP para velas, listas INCI 1223/2009 y símbolos ISO 3758.",
    sectionDirectoryH2: "28 Plantillas de Etiquetas Listas para Imprimir",
    sectionDirectoryBody:
      "Elige una plantilla preconfigurada para miel, aceite de oliva, panadería, café de especialidad, mermeladas, velas o cosmética artesanal.",
    sectionSheetsH2: "Imposición Exacta a 300 DPI para Pliegos Avery y A-One",
    sectionSheetsBody:
      "Descarga etiquetas individuales o pliegos PDF calibrados para Avery 5160, 5163, 5164, Avery L7160 A4 y A-One 28912.",
    ctaPricing: "Ver Paquetes de Créditos",
  },
  pl: {
    metaTitle: "LabelShelf — Generator Tabeli Wartości Odżywczych UE 1169/2011, CLP i INCI",
    metaDescription:
      "Oblicz tabelę wartości odżywczych na 100 g zgodnie z rozporządzeniem UE 1169/2011 (GIS), automatycznie pogrub 14 alergenów i wygeneruj arkusze etykiet Avery L7160 A4 w 300 DPI.",
    heroBadge: "UE 1169/2011 · GIS · BLS 4.0 · Arkusze Avery L7160 A4",
    heroH1: "Studio Etykiet Żywnościowych i Zgodności dla Manufaktur",
    heroSubtitle:
      "Oblicz wartości odżywcze (kJ/kcal, tłuszcz, cukry, białko, sól) na 100 g z oficjalnych tabel, posortuj składniki malejąco z pogrubieniem 14 alergenów i drukuj arkusze A4 w 300 DPI.",
    navStudio: "Studio Etykiet",
    navPresets: "28 Szablonów",
    navPricing: "Pakiety Kredytów",
    navLibrary: "Biblioteka",
    navAbout: "Źródła Danych",
    navSignIn: "Zaloguj się",
    creditsUnit: "kredytów",
    studioTitle: "Interaktywny Kreator Etykiet Zgodnych z UE",
    studioSubtitle: "Żywność UE 1169/2011 i FDA, Świece CLP/ASTM, Kosmetyki INCI oraz Pielęgnacja Tkanin ISO.",
    sectionStandardsH2: "Zaprojektowane Zgodnie z Przepisami GIS, UE i Bezpieczeństwa Produktów",
    sectionStandardsBody:
      "Każdy układ spełnia wymagania typograficzne prawa: obowiązkowa tabela wartości odżywczych UE 1169/2011 z przelicznikiem soli (sód × 2,5), wyróżnienie 14 alergenów, piktogramy CLP dla świec, listy INCI 1223/2009 oraz symbole ISO 3758.",
    sectionDirectoryH2: "28 Gotowych Szablonów Etykiet do Druku",
    sectionDirectoryBody:
      "Wybierz wstępnie skonfigurowany szablon dla miodu, wypieków, przetworów, kawy, mydeł naturalnych lub świec zapachowych.",
    sectionSheetsH2: "Precyzyjna Impozycja Arkuszy Naklejek 300 DPI",
    sectionSheetsBody:
      "Eksportuj pojedyncze wektorowe etykiety SVG lub arkusze PDF skalibrowane pod europejski format A4 Avery L7160 (21 na arkuszu), Avery 5160/5163/5164 i A-One 28912.",
    ctaPricing: "Zobacz Jednorazowe Pakiety Kredytów",
  },
  nl: {
    metaTitle: "LabelShelf — Voedingswaardetabel EU 1169/2011, CLP Kaarsen & INCI Etiketten",
    metaDescription:
      "Bereken voedingswaarden per 100 g volgens EU-verordening 1169/2011 (NVWA), markeer automatisch de 14 allergenen vetgedrukt en print 300 DPI Avery L7160 A4 etikettenvellen.",
    heroBadge: "EU 1169/2011 · NVWA · BLS 4.0 · Avery L7160 A4 300 DPI",
    heroH1: "Etikettenstudio voor Voedingswaarden & Productconformiteit",
    heroSubtitle:
      "Bereken kJ/kcal, vetten, suikers, eiwitten en zout per 100 g uit officiële tabellen, sorteer ingrediënten op gewicht met vetgedrukte allergenen en exporteer haarscherpe A4-vellen.",
    navStudio: "Etikettenstudio",
    navPresets: "28 Sjablonen",
    navPricing: "Creditpakketten",
    navLibrary: "Bibliotheek",
    navAbout: "Databronnen",
    navSignIn: "Inloggen",
    creditsUnit: "credits",
    studioTitle: "Interactieve Voedingswaarde- & Etikettenmaker",
    studioSubtitle: "Schakel direct tussen EU/FDA Voeding, CLP Kaarsen, INCI Cosmetica en ISO Textielzorg.",
    sectionStandardsH2: "Gebouwd Rond Officiële NVWA-, EU- & Veiligheidsnormen",
    sectionStandardsBody:
      "Elk sjabloon volgt wettelijke opmaakregels: EU 1169/2011 Big-7 voedingswaardetabel met zoutberekening (natrium × 2,5), 14 vetgedrukte allergenen, CLP-gevarensymbolen voor geurkaarsen, INCI 1223/2009 en ISO 3758 wassymbolen.",
    sectionDirectoryH2: "28 Direct Printklare Compliance-Etiketten",
    sectionDirectoryBody:
      "Start vanuit een vooraf ingestelde werkruimte voor bakkerijproducten, honing, olijfolie, specerijen, ambachtelijke zeep of kaarsen.",
    sectionSheetsH2: "Nauwkeurige 300 DPI Etikettenvellen voor Avery & A-One",
    sectionSheetsBody:
      "Download losse vector-SVG's of meervoudige 300 DPI PDF-vellen voor Avery L7160 (21 per A4), Avery 5160/5163/5164 en A-One 28912.",
    ctaPricing: "Bekijk Eenmalige Creditpakketten",
  },
  it: {
    metaTitle: "LabelShelf — Generatore Tabella Nutrizionale UE 1169/2011, CLP & INCI",
    metaDescription:
      "Calcola la dichiarazione nutrizionale per 100 g secondo il Reg. UE 1169/2011, evidenzia in grassetto i 14 allergeni, gestisci QUID e stampa fogli Avery L7160 A4 a 300 DPI.",
    heroBadge: "Reg. UE 1169/2011 · QUID · BLS 4.0 · Fogli Avery L7160 A4",
    heroH1: "Studio di Etichette Nutrizionali e Conformità per Produttori Artigianali",
    heroSubtitle:
      "Calcola energia (kJ/kcal), grassi saturi, zuccheri, proteine e sale per 100 g, ordina gli ingredienti per peso decrescente con allergeni in grassetto ed esporta PDF A4 a 300 DPI.",
    navStudio: "Studio Etichette",
    navPresets: "28 Modelli",
    navPricing: "Pacchetti Crediti",
    navLibrary: "Libreria",
    navAbout: "Fonti Dati",
    navSignIn: "Accedi",
    creditsUnit: "crediti",
    studioTitle: "Banco di Lavoro per Etichettatura Conforme",
    studioSubtitle: "Alimentari UE/FDA, Candele CLP/ASTM, Cosmetici INCI e Manutenzione Tessile ISO 3758.",
    sectionStandardsH2: "Progettato Secondo le Normative Alimentari e di Sicurezza Ufficiali",
    sectionStandardsBody:
      "Ogni layout rispetta le regole tipografiche di legge: tabella nutrizionale Big-7 UE 1169/2011 con conversione sale (sodio × 2,5), 14 allergeni in evidenza, pittogrammi CLP per candele, elenchi INCI 1223/2009 e simboli ISO 3758.",
    sectionDirectoryH2: "28 Modelli di Etichette Pronti per la Stampa",
    sectionDirectoryBody:
      "Parti da modelli preconfigurati per olio extravergine, miele, prodotti da forno, confetture, cioccolato, saponi artigianali o candele profumate.",
    sectionSheetsH2: "Imposizione Precisa a 300 DPI per Fogli Avery e A-One",
    sectionSheetsBody:
      "Esporta file SVG vettoriali o fogli PDF pronti per la stampa su Avery L7160 (21 etichette A4), Avery 5160/5163/5164 e A-One 28912.",
    ctaPricing: "Vedi Pacchetti Crediti Una Tantum",
  },
  sv: {
    metaTitle: "LabelShelf — Näringsdeklaration EU 1169/2011, CLP-ljus & INCI Etiketter",
    metaDescription:
      "Beräkna näringsvärde per 100 g enligt EU 1169/2011 och Livsmedelsverkets regler, fetmarkera 14 allergener automatiskt och skriv ut 300 DPI Avery L7160 A4-ark.",
    heroBadge: "EU 1169/2011 · Livsmedelsverket · Avery L7160 A4 300 DPI",
    heroH1: "Etikettstudio för Näringsdeklaration & Produktmärkning för Småskaliga Producenter",
    heroSubtitle:
      "Beräkna kJ/kcal, mättat fett, sockerarter, protein och salt per 100 g från officiella tabeller, sortera ingredienser i fallande viktordning med fetmarkerade allergener och exportera 300 DPI A4-ark.",
    navStudio: "Etikettstudio",
    navPresets: "28 Mallar",
    navPricing: "Kreditpaket",
    navLibrary: "Bibliotek",
    navAbout: "Datakällor",
    navSignIn: "Logga in",
    creditsUnit: "krediter",
    studioTitle: "Interaktiv Etikettgenerator för Livsmedel & Hantverk",
    studioSubtitle: "Växla mellan EU/FDA Näringsdeklaration, CLP-ljus, INCI-kosmetik och ISO 3758 skötselråd.",
    sectionStandardsH2: "Byggd Kring Officiella Livsmedels- och Säkerhetsregler",
    sectionStandardsBody:
      "Varje etikett följer lagstadgade formkrav: EU 1169/2011 Big-7 näringsdeklaration med saltberäkning (natrium × 2,5), 14 tydligt framhävda allergener, CLP-varningssymboler, INCI 1223/2009 och ISO 3758 tvättsymboler.",
    sectionDirectoryH2: "28 Färdiga Etikettmallar för Direkt Utskrift",
    sectionDirectoryBody:
      "Börja med en förinställd mall för knäckebröd, honung, sylt, kaffe, hantverkstvål eller doftljus.",
    sectionSheetsH2: "Exakt 300 DPI Arkutskrift för Avery L7160 & A-One",
    sectionSheetsBody:
      "Exportera skarpa vektor-SVG:er eller tryckfärdiga A4-etikettark anpassade för Avery L7160 (21 per A4), Avery 5160/5163/5164 och A-One 28912.",
    ctaPricing: "Se Engångspaket för Krediter",
  },
  nb: {
    metaTitle: "LabelShelf — Næringsinnhold & Matmerking (Mattilsynet / EØS) Etikettgenerator",
    metaDescription:
      "Beregn næringsinnhold per 100 g etter Matinformasjonsforskriften (EU 1169/2011 / Mattilsynet), uthev 14 allergener i fet skrift og skriv ut 300 DPI Avery L7160 A4-ark.",
    heroBadge: "Mattilsynet · Matinformasjonsforskriften · Avery L7160 A4",
    heroH1: "Etikettstudio for Næringsinnhold og Produktmerking for Lokalmatprodusenter",
    heroSubtitle:
      "Beregn kJ/kcal, mettet fett, sukkerarter, protein og salt per 100 g fra offisielle tabeller, sorter ingredienser etter fallende vekt med uthevede allergener og eksporter 300 DPI A4-ark.",
    navStudio: "Etikettstudio",
    navPresets: "28 Maler",
    navPricing: "Kredittpakker",
    navLibrary: "Bibliotek",
    navAbout: "Datakilder",
    navSignIn: "Logg inn",
    creditsUnit: "kreditter",
    studioTitle: "Interaktiv Etikettgenerator for Næringsinnhold",
    studioSubtitle: "Bytt mellom Matmerking (EØS/FDA), CLP-lys, INCI-kosmetikk og ISO 3758 vaskesymboler.",
    sectionStandardsH2: "Utformet Etter Norske og Europeiske Merkekrav",
    sectionStandardsBody:
      "Hver mal følger kravene i Matinformasjonsforskriften (EØS-gjennomføring av forordning 1169/2011): Big-7 næringsdeklarasjon med salt (natrium × 2,5), 14 fremhevede allergener, CLP-faresymboler, INCI 1223/2009 og ISO 3758.",
    sectionDirectoryH2: "28 Utskriftsklare Etikettmaler for Småskalaprodusenter",
    sectionDirectoryBody:
      "Velg en ferdig oppsatt mal for knekkebrød, honning, syltetøy, bakst, kaffe, håndlaget såpe eller duftlys.",
    sectionSheetsH2: "Presis 300 DPI Etikettutskrift på Avery L7160 A4",
    sectionSheetsBody:
      "Last ned skarpe SVG-vektorer eller trykkklare PDF-ark kalibrert for Avery L7160 (21 per A4), Avery 5160/5163/5164 og A-One 28912.",
    ctaPricing: "Se Engangspakker med Kreditter",
  },
  da: {
    metaTitle: "LabelShelf — Næringsdeklaration EU 1169/2011, CLP-lys & INCI Etiketgenerator",
    metaDescription:
      "Beregn næringsindhold pr. 100 g efter Fødevarestyrelsens og EU 1169/2011-regler, fremhæv de 14 allergener med fed og udskriv 300 DPI Avery L7160 A4-etiketark.",
    heroBadge: "EU 1169/2011 · Fødevarestyrelsen · Avery L7160 A4 300 DPI",
    heroH1: "Etiketstudio til Næringsdeklaration & Produktmærkning for Mikrovirksomheder",
    heroSubtitle:
      "Beregn kJ/kcal, mættede fedtsyrer, sukkerarter, protein og salt pr. 100 g ud fra officielle databaser, sorter ingredienser efter faldende vægt med fede allergener og eksportér 300 DPI A4-ark.",
    navStudio: "Etiketstudio",
    navPresets: "28 Skabeloner",
    navPricing: "Kreditpakker",
    navLibrary: "Bibliotek",
    navAbout: "Datakilder",
    navSignIn: "Log ind",
    creditsUnit: "kreditter",
    studioTitle: "Interaktiv Etiket- og Næringsberegner",
    studioSubtitle: "Skift mellem EU/FDA Fødevarer, CLP-lys, INCI-kosmetik og ISO 3758 vaskeanvisning.",
    sectionStandardsH2: "Bygget Efter Fødevarestyrelsens og EU's Lovkrav",
    sectionStandardsBody:
      "Hvert layout overholder lovpligtige mærkningsregler: EU 1169/2011 Big-7 næringsdeklaration med saltberegning (natrium × 2,5), 14 fremhævede allergener, CLP-farepiktogrammer, INCI 1223/2009 og ISO 3758.",
    sectionDirectoryH2: "28 Trykklare Etiketskabeloner",
    sectionDirectoryBody:
      "Start direkte fra en opsat skabelon til rugknækbrød, honning, marmelade, specialkaffe, håndlavet sæbe eller duftlys.",
    sectionSheetsH2: "Præcis 300 DPI Arkopsætning til Avery L7160 & A-One",
    sectionSheetsBody:
      "Eksportér skarpe SVG-etiketter eller trykklare PDF-ark til Avery L7160 (21 pr. A4), Avery 5160/5163/5164 og A-One 28912.",
    ctaPricing: "Se Engangspakker med Kreditter",
  },
  fi: {
    metaTitle: "LabelShelf — Ravintosisältölaskuri & Pakkausmerkinnät (Ruokavirasto / EU 1169/2011)",
    metaDescription:
      "Laske ravintosisältö per 100 g EU 1169/2011- ja Ruokaviraston ohjeiden mukaisesti, korosta 14 allergeenia lihavoituna (FI/SV) ja tulosta 300 DPI Avery L7160 A4 -tarra-arkkeja.",
    heroBadge: "EU 1169/2011 · Ruokavirasto · FI/SV · Avery L7160 A4",
    heroH1: "Ravintosisältö- ja Pakkausmerkintästudio Pientuottajille",
    heroSubtitle:
      "Laske energia (kJ/kcal), tyydyttynyt rasva, sokerit, proteiini ja suola per 100 g virallisista taulukoista, järjestä ainesosat painon mukaan allergeenit lihavoituna ja tulosta 300 DPI A4-arkit.",
    navStudio: "Etikettistudio",
    navPresets: "28 Pohjaa",
    navPricing: "Krediittipaketit",
    navLibrary: "Kirjasto",
    navAbout: "Tietolähteet",
    navSignIn: "Kirjaudu",
    creditsUnit: "krediittiä",
    studioTitle: "Interaktiivinen Pakkausmerkintätyöpöytä",
    studioSubtitle: "Elintarvikkeet (EU/FDA), CLP-kynttilät, INCI-kosmetiikka ja ISO 3758 -pesuohjeet.",
    sectionStandardsH2: "Suunniteltu Ruokaviraston ja EU-asetusten Mukaisesti",
    sectionStandardsBody:
      "Jokainen etiketti noudattaa lakisääteistä esitystapaa: EU 1169/2011 Big-7 ravintoarvoilmoitus suolakertoimella (natrium × 2,5), 14 lihavoitua allergeenia, CLP-varoitusmerkit, INCI 1223/2009 ja ISO 3758 -hoito-ohjeet.",
    sectionDirectoryH2: "28 Tulostusvalmista Etikettipohjaa",
    sectionDirectoryBody:
      "Aloita valmiista pohjasta granolalle, hunajalle, hilloille, leivonnaisille, kahville, käsintehdylle saippualle tai tuoksukynttilöille.",
    sectionSheetsH2: "Tarkka 300 DPI Tarra-arkkiasettelu Avery L7160 -arkeille",
    sectionSheetsBody:
      "Vie yksittäisiä SVG-vektoreita tai painovalmiita A4-PDF-arkkeja Avery L7160 (21 tarraa/A4), Avery 5160/5163/5164 ja A-One 28912 -arkeille.",
    ctaPricing: "Katso Kertamaksulliset Krediittipaketit",
  },
  ja: {
    metaTitle: "LabelShelf — 食品表示法 栄養成分表示・アレルゲン・ラベル作成ツール",
    metaDescription:
      "文部科学省「日本食品標準成分表（MEXT）」・USDA・BLSデータから栄養成分表示を自動計算。特定原材料8品目・推奨20品目を自動判定し、エーワン28912（12面A4）300 DPI PDFを出力。",
    heroBadge: "MEXT食品成分表 · 食品表示法対応 · エーワン28912 A4対応",
    heroH1: "小規模食品・クラフト作家のための法定ラベル＆栄養成分スタジオ",
    heroSubtitle:
      "原材料と重量（g）を入力するだけで100g・1食あたりの熱量や食塩相当量を自動計算。重量順ソートとアレルゲン判定を行い、300 DPIのA4ラベルシートPDFを生成します。",
    navStudio: "ラベル作成",
    navPresets: "28テンプレート",
    navPricing: "クレジット購入",
    navLibrary: "保存済み",
    navAbout: "データ出典",
    navSignIn: "ログイン",
    creditsUnit: "クレジット",
    studioTitle: "法定表示ラベル ワークベンチ",
    studioSubtitle: "食品表示法・米国FDA・欧州LMIV・キャンドル警告・石けんINCI・洗濯表示に対応。",
    sectionStandardsH2: "日本・米国・欧州の法定表示ルールに準拠",
    sectionStandardsBody:
      "食品表示法の栄養成分表示（熱量・たんぱく質・脂質・炭水化物・食塩相当量）とアレルゲン表記に加え、海外輸出向けの米国FDA 2020、EU LMIV、ASTM/CLPキャンドル警告、ISO 3758洗濯絵表示を一画面で作成できます。",
    sectionDirectoryH2: "用途別28種類のコンプライアンス・ラベルテンプレート",
    sectionDirectoryBody:
      "焼き菓子、ジャム、はちみつ、コーヒー豆、クラフトビール、手作り石けん、アロマキャンドル向けの初期レシピ付きテンプレートをご用意しています。",
    sectionSheetsH2: "エーワン28912（12面）＆Avery用紙に正確レイアウト",
    sectionSheetsBody:
      "単体高解像度SVG/PNGだけでなく、日本定番のエーワン28912（A4 12面）やAvery 5160/5163/L7160の面付けPDFを300 DPIで即時出力します。",
    ctaPricing: "買い切りクレジットを見る",
  },
  pt: {
    metaTitle: "LabelShelf — Criador de Rótulos Nutricionais FDA, UE LMIV, Velas e INCI",
    metaDescription:
      "Calcule tabelas nutricionais com dados USDA, BLS 4.0 e MEXT, destaque alergênicos em negrito, crie rótulos de velas ASTM/CLP, sabonetes INCI e exporte folhas Avery em PDF 300 DPI.",
    heroBadge: "USDA FDC · UE 1169/2011 · Folhas Avery 300 DPI",
    heroH1: "Estúdio de Rótulos Nutricionais e Regulatórios para Produtores Artesanais",
    heroSubtitle:
      "Calcule nutrientes por 100 g e por porção, ordene ingredientes em ordem decrescente de peso com alergênicos em negrito e imprima cartelas a 300 DPI.",
    navStudio: "Estúdio",
    navPresets: "28 Modelos",
    navPricing: "Pacotes",
    navLibrary: "Biblioteca",
    navAbout: "Fontes",
    navSignIn: "Entrar",
    creditsUnit: "créditos",
    studioTitle: "Bancada de Rotulagem Regulatória",
    studioSubtitle: "Alimentos FDA/UE/Japão, Velas ASTM/CLP, Cosméticos INCI e Cuidados Têxteis ISO.",
    sectionStandardsH2: "Projetado para Normas Oficiais de Alimentos e Embalagens",
    sectionStandardsBody:
      "Cada layout segue as exigências de rotulagem: FDA 2020 com %VD, tabela europeia LMIV 1169/2011, avisos de segurança ASTM/CLP para velas, declarações INCI 1223/2009 e símbolos ISO 3758.",
    sectionDirectoryH2: "28 Modelos de Rótulos Prontos para Impressão",
    sectionDirectoryBody:
      "Comece com receitas e parâmetros prontos para mel, azeite, cafés, geleias, chocolates, velas aromáticas e saboaria artesanal.",
    sectionSheetsH2: "Imposição Precisa em 300 DPI para Cartelas Avery e A-One",
    sectionSheetsBody:
      "Gere rótulos individuais ou cartelas PDF prontas para Avery 5160, 5163, 5164, Avery L7160 A4 e A-One 28912.",
    ctaPricing: "Ver Pacotes de Créditos",
  },
};

export function isValidLocale(val: string): val is Locale {
  return SUPPORTED_LOCALES.includes(val as Locale);
}
