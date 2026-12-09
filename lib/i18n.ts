export type Locale = "en" | "de" | "fr" | "ja" | "es" | "pt";

export const SUPPORTED_LOCALES: Locale[] = ["en", "de", "fr", "ja", "es", "pt"];

export const LOCALE_LABELS: Record<Locale, { code: string; native: string; href: string }> = {
  en: { code: "EN", native: "English", href: "/" },
  de: { code: "DE", native: "Deutsch", href: "/de" },
  fr: { code: "FR", native: "Français", href: "/fr" },
  ja: { code: "JA", native: "日本語", href: "/ja" },
  es: { code: "ES", native: "Español", href: "/es" },
  pt: { code: "PT", native: "Português", href: "/pt" },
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
    sectionSheetsH2: "Exakter 300-DPI-Bodendruck für Avery L7160 & US-Bögen",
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
