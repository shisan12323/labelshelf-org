"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Lock, SlidersHorizontal, Sparkles, Upload } from "lucide-react";
import { PaywallModal } from "@/components/PaywallModal";
import { loadDraftState, saveDraftState, trackFunnelEvent } from "@/lib/tracking";
import {
  calculateNutrition,
  EU_14_MAP,
  NUTRITION_DATABASE,
  searchIngredients,
  type AllergenCode,
  type NutritionIngredient,
  type RecipeItem,
} from "@/lib/nutrition-db";
import type { LabelCategory, LabelJurisdiction, LabelPresetConfig } from "@/lib/label-presets";
import { buildImposedLabelPdf, SHEET_TEMPLATES, type SheetTemplateId } from "@/lib/pdf-sheet";

interface LabelStudioProps {
  initialCategory?: LabelCategory;
  initialJurisdiction?: LabelJurisdiction;
  initialSheetTemplate?: SheetTemplateId;
  initialConfig?: LabelPresetConfig;
  presetSlug?: string;
  locale?: string;
}

const STUDIO_CHROME_UI: Record<
  string,
  {
    directTab: string;
    aiTab: string;
    readySaved: string;
    readyDefault: string;
    cutGuides: string;
    unlockCta: string;
    downloadCta: string;
    svgCta: string;
    freeDraftCta: string;
    saveCloudCta: string;
    addCustomSummary: string;
    addBtn: string;
  }
> = {
  de: {
    directTab: "Direkt-Editor",
    aiTab: "KI-Rezept-Parser",
    readySaved: "Änderungen lokal gespeichert · Bereit für 300 DPI Export",
    readyDefault: "Live-Vorschau aktiv · Ohne Anmeldung · Automatisch gespeichert",
    cutGuides: "Feine Schnittlinien zeichnen (für ungeschnittenes Etikettenpapier)",
    unlockCta: "Sauberes 300 DPI Bogen-PDF freischalten (1 Credit)",
    downloadCta: "Sauberes 300 DPI Bogen-PDF herunterladen",
    svgCta: "Vektor-SVG (1 Credit)",
    freeDraftCta: "Gratis Entwurf-PDF",
    saveCloudCta: "Bearbeitbare Formel in Cloud-Bibliothek speichern",
    addCustomSummary: "+ Eigene Lieferanten-Zutat hinzufügen (Optional)",
    addBtn: "Hinzufügen",
  },
  fr: {
    directTab: "Éditeur Direct",
    aiTab: "Analyseur IA Recette",
    readySaved: "Modifications enregistrées localement · Prêt en 300 DPI",
    readyDefault: "Aperçu en direct · Sans inscription · Sauvegarde auto",
    cutGuides: "Afficher des repères de coupe discrets (papier pleine page)",
    unlockCta: "Débloquer le PDF 300 DPI sans filigrane (1 Crédit)",
    downloadCta: "Télécharger la planche PDF 300 DPI",
    svgCta: "SVG Vectoriel (1 Crédit)",
    freeDraftCta: "PDF Brouillon Gratuit",
    saveCloudCta: "Enregistrer la formule dans la bibliothèque",
    addCustomSummary: "+ Ajouter un ingrédient fournisseur (Optionnel)",
    addBtn: "Ajouter",
  },
  it: {
    directTab: "Editor Diretto",
    aiTab: "Parser Ricette IA",
    readySaved: "Modifiche salvate in locale · Pronto per export 300 DPI",
    readyDefault: "Anteprima dal vivo · Senza account · Salvataggio auto",
    cutGuides: "Mostra guide di taglio sottili (per fogli adesivi interi)",
    unlockCta: "Sblocca PDF 300 DPI senza filigrana (1 Credito)",
    downloadCta: "Scarica Foglio PDF 300 DPI",
    svgCta: "SVG Vettoriale (1 Credito)",
    freeDraftCta: "Bozza PDF Gratis",
    saveCloudCta: "Salva formula modificabile nella libreria",
    addCustomSummary: "+ Aggiungi ingrediente fornitore (Opzionale)",
    addBtn: "Aggiungi",
  },
  es: {
    directTab: "Editor Directo",
    aiTab: "Analizador IA Recetas",
    readySaved: "Cambios guardados en local · Listo para PDF 300 DPI",
    readyDefault: "Vista previa en vivo · Sin registro · Guardado automático",
    cutGuides: "Dibujar guías de corte suaves (papel adhesivo completo)",
    unlockCta: "Desbloquear PDF 300 DPI limpio (1 Crédito)",
    downloadCta: "Descargar Hoja PDF 300 DPI",
    svgCta: "SVG Vectorial (1 Crédito)",
    freeDraftCta: "Borrador PDF Gratis",
    saveCloudCta: "Guardar fórmula editable en la biblioteca",
    addCustomSummary: "+ Añadir ingrediente personalizado (Opcional)",
    addBtn: "Añadir",
  },
  nl: {
    directTab: "Directe Editor",
    aiTab: "AI Recept-Parser",
    readySaved: "Lokaal opgeslagen · Klaar voor 300 DPI export",
    readyDefault: "Live voorbeeld · Geen account · Automatisch opgeslagen",
    cutGuides: "Lichte snijlijnen tekenen (voor ongesneden stickervel)",
    unlockCta: "Schone 300 DPI PDF ontgrendelen (1 Credit)",
    downloadCta: "Download 300 DPI Etiketten-PDF",
    svgCta: "Vector SVG (1 Credit)",
    freeDraftCta: "Gratis Proef-PDF",
    saveCloudCta: "Bewerkbare formule opslaan in bibliotheek",
    addCustomSummary: "+ Eigen leveranciersingrediënt toevoegen (Optioneel)",
    addBtn: "Toevoegen",
  },
  pl: {
    directTab: "Edytor Bezpośredni",
    aiTab: "Parser Przepisów AI",
    readySaved: "Zapisano lokalnie · Gotowe do eksportu 300 DPI",
    readyDefault: "Podgląd na żywo · Bez konta · Autozapis",
    cutGuides: "Rysuj delikatne linie cięcia (dla arkuszy nieciętych)",
    unlockCta: "Odblokuj czysty PDF 300 DPI (1 Kredyt)",
    downloadCta: "Pobierz arkusz PDF 300 DPI",
    svgCta: "Wektor SVG (1 Kredyt)",
    freeDraftCta: "Darmowy szkic PDF",
    saveCloudCta: "Zapisz recepturę w bibliotece",
    addCustomSummary: "+ Dodaj własny składnik dostawcy (Opcjonalnie)",
    addBtn: "Dodaj",
  },
  sv: {
    directTab: "Direktredigerare",
    aiTab: "AI-Recepttolk",
    readySaved: "Ändringar sparade lokalt · Klar för 300 DPI-export",
    readyDefault: "Liveförhandsvisning · Inget konto · Autosparad",
    cutGuides: "Visa svaga skärmärken (för oskurna etikettark)",
    unlockCta: "Lås upp ren 300 DPI PDF (1 Kredit)",
    downloadCta: "Ladda ner 300 DPI Etikett-PDF",
    svgCta: "Vektor-SVG (1 Kredit)",
    freeDraftCta: "Gratis utkast PDF",
    saveCloudCta: "Spara recept i molnbibliotek",
    addCustomSummary: "+ Lägg till egen ingrediens (Valfritt)",
    addBtn: "Lägg till",
  },
  nb: {
    directTab: "Direkte Redigering",
    aiTab: "AI-Oppskriftstolk",
    readySaved: "Endringer lagret lokalt · Klar for 300 DPI-eksport",
    readyDefault: "Live forhåndsvisning · Uten konto · Autolagret",
    cutGuides: "Tegn svake skjærelinjer (for uskjærte etikettark)",
    unlockCta: "Lås opp ren 300 DPI PDF (1 Kreditt)",
    downloadCta: "Last ned 300 DPI Etikett-PDF",
    svgCta: "Vektor-SVG (1 Kreditt)",
    freeDraftCta: "Gratis utkast PDF",
    saveCloudCta: "Lagre oppskrift i biblioteket",
    addCustomSummary: "+ Legg til egen ingrediens (Valgfritt)",
    addBtn: "Legg til",
  },
  da: {
    directTab: "Direkte Editor",
    aiTab: "AI-Opskriftsparser",
    readySaved: "Ændringer gemt lokalt · Klar til 300 DPI eksport",
    readyDefault: "Live forhåndsvisning · Ingen konto · Autogemt",
    cutGuides: "Tegn svage skærelinjer (til helsides etiketark)",
    unlockCta: "Lås op for ren 300 DPI PDF (1 Kredit)",
    downloadCta: "Download 300 DPI Etiket-PDF",
    svgCta: "Vektor-SVG (1 Kredit)",
    freeDraftCta: "Gratis udkast PDF",
    saveCloudCta: "Gem redigerbar formel i biblioteket",
    addCustomSummary: "+ Tilføj egen ingrediens (Valgfri)",
    addBtn: "Tilføj",
  },
  fi: {
    directTab: "Suora Editori",
    aiTab: "AI-Reseptijäsennin",
    readySaved: "Muutokset tallennettu paikallisesti · Valmis 300 DPI vientiin",
    readyDefault: "Live-esikatselu · Ei tiliä · Automaattinen tallennus",
    cutGuides: "Piirrä hennot leikkausviivat (leikkaamattomalle arkille)",
    unlockCta: "Avaa puhdas 300 DPI PDF (1 Krediitti)",
    downloadCta: "Lataa 300 DPI Tarra-PDF",
    svgCta: "Vektori-SVG (1 Krediitti)",
    freeDraftCta: "Ilmainen vedos PDF",
    saveCloudCta: "Tallenna resepti pilvikirjastoon",
    addCustomSummary: "+ Lisää oma raaka-aine (Valinnainen)",
    addBtn: "Lisää",
  },
  ja: {
    directTab: "直接ラベル編集",
    aiTab: "AIレシピ解析",
    readySaved: "編集内容を自動保存済み · 300 DPI出力準備完了",
    readyDefault: "リアルタイムプレビュー · 登録不要 · 自動保存",
    cutGuides: "カットガイド線を描画（ノーカット用紙用）",
    unlockCta: "透かしなし 300 DPI PDF を出力 (1クレジット)",
    downloadCta: "300 DPI ラベルシートPDFを保存",
    svgCta: "ベクターSVG (1クレジット)",
    freeDraftCta: "無料下書きPDF",
    saveCloudCta: "レシピをクラウド保存庫に保存",
    addCustomSummary: "+ 独自原材料を追加（任意）",
    addBtn: "追加",
  },
  pt: {
    directTab: "Editor Direto",
    aiTab: "Parser de Receitas IA",
    readySaved: "Alterações salvas localmente · Pronto para 300 DPI",
    readyDefault: "Prévia ao vivo · Sem conta · Salvo automaticamente",
    cutGuides: "Desenhar linhas de corte suaves (folha inteira)",
    unlockCta: "Desbloquear PDF 300 DPI limpo (1 Crédito)",
    downloadCta: "Baixar Folha PDF 300 DPI",
    svgCta: "SVG Vetorial (1 Crédito)",
    freeDraftCta: "PDF Rascunho Grátis",
    saveCloudCta: "Salvar fórmula na biblioteca na nuvem",
    addCustomSummary: "+ Adicionar ingrediente personalizado (Opcional)",
    addBtn: "Adicionar",
  },
};

const EU_LMIV_LABELS: Record<
  string,
  {
    header: string;
    per100: string;
    perServ: (g: number) => string;
    energy: string;
    fat: string;
    satFat: string;
    carbs: string;
    sugars: string;
    fiber: string;
    protein: string;
    salt: string;
    ingredients: string;
    allergenLabel: string;
    noneWord: string;
    regFooter: string;
  }
> = {
  en: {
    header: "Nutrition Information",
    per100: "Per 100g",
    perServ: (g) => `Per ${g}g`,
    energy: "Energy",
    fat: "Fat",
    satFat: "  of which saturates",
    carbs: "Carbohydrate",
    sugars: "  of which sugars",
    fiber: "Fibre",
    protein: "Protein",
    salt: "Salt (Na × 2.5)",
    ingredients: "Ingredients (EU-14 allergens in CAPS):",
    allergenLabel: "EU-14 ALLERGENS",
    noneWord: "NONE",
    regFooter: "Regulation (EU) No 1169/2011",
  },
  de: {
    header: "Nährwertdeklaration",
    per100: "Pro 100 g",
    perServ: (g) => `Pro ${g} g`,
    energy: "Brennwert",
    fat: "Fett",
    satFat: "  davon gesättigte Fettsäuren",
    carbs: "Kohlenhydrate",
    sugars: "  davon Zucker",
    fiber: "Ballaststoffe",
    protein: "Eiweiß",
    salt: "Salz (Na × 2,5)",
    ingredients: "Zutaten (EU-14 Allergene in GROSSBUCHSTABEN):",
    allergenLabel: "EU-14 ALLERGENE",
    noneWord: "KEINE",
    regFooter: "Verordnung (EU) Nr. 1169/2011 (LMIV)",
  },
  fr: {
    header: "Valeurs nutritionnelles",
    per100: "Pour 100 g",
    perServ: (g) => `Par ${g} g`,
    energy: "Énergie",
    fat: "Matières grasses",
    satFat: "  dont acides gras saturés",
    carbs: "Glucides",
    sugars: "  dont sucres",
    fiber: "Fibres alimentaires",
    protein: "Protéines",
    salt: "Sel (Na × 2,5)",
    ingredients: "Ingrédients (allergènes UE-14 en MAJUSCULES) :",
    allergenLabel: "ALLERGÈNES UE-14",
    noneWord: "AUCUN",
    regFooter: "Règlement (UE) n° 1169/2011 (INCO)",
  },
  es: {
    header: "Información nutricional",
    per100: "Por 100 g",
    perServ: (g) => `Por ${g} g`,
    energy: "Valor energético",
    fat: "Grasas",
    satFat: "  de las cuales saturadas",
    carbs: "Hidratos de carbono",
    sugars: "  de los cuales azúcares",
    fiber: "Fibra alimentaria",
    protein: "Proteínas",
    salt: "Sal (Na × 2,5)",
    ingredients: "Ingredientes (alérgenos UE-14 en MAYÚSCULAS):",
    allergenLabel: "ALÉRGENOS UE-14",
    noneWord: "NINGUNO",
    regFooter: "Reglamento (UE) n.º 1169/2011",
  },
  it: {
    header: "Dichiarazione nutrizionale",
    per100: "Per 100 g",
    perServ: (g) => `Per ${g} g`,
    energy: "Energia",
    fat: "Grassi",
    satFat: "  di cui acidi grassi saturi",
    carbs: "Carboidrati",
    sugars: "  di cui zuccheri",
    fiber: "Fibre",
    protein: "Proteine",
    salt: "Sale (Na × 2,5)",
    ingredients: "Ingredienti (allergeni UE-14 in MAIUSCOLO):",
    allergenLabel: "ALLERGENI UE-14",
    noneWord: "NESSUNO",
    regFooter: "Regolamento (UE) n. 1169/2011",
  },
  pl: {
    header: "Wartość odżywcza",
    per100: "W 100 g",
    perServ: (g) => `W ${g} g`,
    energy: "Wartość energetyczna",
    fat: "Tłuszcz",
    satFat: "  w tym kwasy nasycone",
    carbs: "Węglowodany",
    sugars: "  w tym cukry",
    fiber: "Błonnik",
    protein: "Białko",
    salt: "Sól (Na × 2,5)",
    ingredients: "Składniki (alergeny UE-14 WIELKIMI LITERAMI):",
    allergenLabel: "ALERGENY UE-14",
    noneWord: "BRAK",
    regFooter: "Rozporządzenie (UE) nr 1169/2011",
  },
  nl: {
    header: "Voedingswaarden",
    per100: "Per 100 g",
    perServ: (g) => `Per ${g} g`,
    energy: "Energie",
    fat: "Vetten",
    satFat: "  waarvan verzadigde vetzuren",
    carbs: "Koolhydraten",
    sugars: "  waarvan suikers",
    fiber: "Vezels",
    protein: "Eiwitten",
    salt: "Zout (Na × 2,5)",
    ingredients: "Ingrediënten (EU-14 allergenen in HOOFDLETTERS):",
    allergenLabel: "EU-14 ALLERGENEN",
    noneWord: "GEEN",
    regFooter: "Verordening (EU) nr. 1169/2011",
  },
  sv: {
    header: "Näringsvärde",
    per100: "Per 100 g",
    perServ: (g) => `Per ${g} g`,
    energy: "Energi",
    fat: "Fett",
    satFat: "  varav mättat fett",
    carbs: "Kolhydrat",
    sugars: "  varav sockerarter",
    fiber: "Fiber",
    protein: "Protein",
    salt: "Salt (Na × 2,5)",
    ingredients: "Ingredienser (EU-14 allergener i VERSALER):",
    allergenLabel: "EU-14 ALLERGENER",
    noneWord: "INGA",
    regFooter: "Förordning (EU) nr 1169/2011",
  },
  nb: {
    header: "Næringsinnhold",
    per100: "Per 100 g",
    perServ: (g) => `Per ${g} g`,
    energy: "Energi",
    fat: "Fett",
    satFat: "  hvorav mettede fettsyrer",
    carbs: "Karbohydrater",
    sugars: "  hvorav sukkerarter",
    fiber: "Kostfiber",
    protein: "Protein",
    salt: "Salt (Na × 2,5)",
    ingredients: "Ingredienser (EU-14 allergener i STORE BOKSTAVER):",
    allergenLabel: "EU-14 ALLERGENER",
    noneWord: "INGEN",
    regFooter: "Forordning (EU) nr. 1169/2011",
  },
  da: {
    header: "Næringsindhold",
    per100: "Pr. 100 g",
    perServ: (g) => `Pr. ${g} g`,
    energy: "Energi",
    fat: "Fedt",
    satFat: "  heraf mættede fedtsyrer",
    carbs: "Kulhydrat",
    sugars: "  heraf sukkerarter",
    fiber: "Kostfibre",
    protein: "Protein",
    salt: "Salt (Na × 2,5)",
    ingredients: "Ingredienser (EU-14 allergener med VERSALER):",
    allergenLabel: "EU-14 ALLERGENER",
    noneWord: "INGEN",
    regFooter: "Forordning (EU) nr. 1169/2011",
  },
  fi: {
    header: "Ravintosisältö",
    per100: "Per 100 g",
    perServ: (g) => `Per ${g} g`,
    energy: "Energia",
    fat: "Rasva",
    satFat: "  josta tyydyttynyttä",
    carbs: "Hiilihydraatit",
    sugars: "  joista sokereita",
    fiber: "Ravintokuitu",
    protein: "Proteiini",
    salt: "Suola (Na × 2,5)",
    ingredients: "Ainesosat (EU-14 allergeenit ISOILLA KIRJAIMILLA):",
    allergenLabel: "EU-14 ALLERGEENIT",
    noneWord: "EI OLE",
    regFooter: "Asetus (EU) N:o 1169/2011",
  },
};

const DEFAULT_CONFIG: LabelPresetConfig = {
  productName: "Maple Walnut Oat Granola",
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
  candleWaxType: "100% Natural Soy Wax · Cotton Wick",
  candleBurnHours: "45–50 Hour Burn Time",
  clpUfiCode: "4K9P-802M-700A-V19X",
  clpSignalWord: "WARNING",
  clpHazards: ["irritant", "environment"],
  clpStatements: [
    "Burn within sight. Keep away from flammable objects.",
    "Keep away from children and pets.",
    "Trim wick to 1/4 inch (6mm) before every lighting.",
    "Do not burn for more than 4 hours at a time.",
  ],
  paoMonths: 12,
  cosmeticDirections: "Apply to clean skin as needed. External use only.",
  inciList: [
    "Sodium Olivate (Saponified Olive Oil)",
    "Sodium Cocoate (Saponified Coconut Oil)",
    "Aqua (Water)",
    "Butyrospermum Parkii (Shea) Butter",
    "Glycerin",
    "Lavandula Angustifolia Oil",
    "Linalool*",
  ],
  fiberComposition: "70% Organic Linen, 30% Combed Cotton",
  washTemp: "30",
  bleachRule: "no_bleach",
  tumbleDryRule: "no_tumble",
  ironRule: "medium",
  dryCleanRule: "any",
  countryOfOrigin: "Made in Portugal",
};

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length <= maxChars) {
      current = (current + " " + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

async function svgElementToPngBytes(svgEl: SVGSVGElement, scale = 3): Promise<Uint8Array> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  const width = Number(clone.getAttribute("width")) || 420;
  const height = Number(clone.getAttribute("height")) || 560;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const svgStr = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("SVG rasterization failed"));
      img.src = url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const pngBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png")
    );
    if (!pngBlob) throw new Error("PNG export failed");
    const arr = await pngBlob.arrayBuffer();
    return new Uint8Array(arr);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function downloadBytes(bytes: Uint8Array, filename: string, mime: string) {
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function LabelStudio({
  initialCategory = "food",
  initialJurisdiction = "fda",
  initialSheetTemplate = "avery-5163",
  initialConfig,
  presetSlug,
  locale = "en",
}: LabelStudioProps) {
  const euDict = EU_LMIV_LABELS[locale] || EU_LMIV_LABELS.en;
  const chromeUi = STUDIO_CHROME_UI[locale];
  const merged = { ...DEFAULT_CONFIG, ...initialConfig };
  const safeInitCat: LabelCategory = initialCategory === "compliance" ? "food" : initialCategory;
  const safeInitJur: LabelJurisdiction =
    initialJurisdiction === "compliance" || initialJurisdiction === "au" ? "eu" : initialJurisdiction;
  const [category, setCategory] = useState<LabelCategory>(safeInitCat);
  const [jurisdiction, setJurisdiction] = useState<LabelJurisdiction>(safeInitJur);
  const [sheetTemplate, setSheetTemplate] = useState<SheetTemplateId>(initialSheetTemplate);
  const [showCutGuides, setShowCutGuides] = useState(false);

  // Common metadata
  const [productName, setProductName] = useState(merged.productName);
  const [brandLine, setBrandLine] = useState(merged.brandLine);
  const [netWeightText, setNetWeightText] = useState(merged.netWeightText);
  const [batchCode, setBatchCode] = useState(merged.batchCode);

  // Food state
  const [servingSizeG, setServingSizeG] = useState(merged.servingSizeG);
  const [servingSizeLabel, setServingSizeLabel] = useState(merged.servingSizeLabel);
  const [servingsPerContainer, setServingsPerContainer] = useState(merged.servingsPerContainer);
  const [items, setItems] = useState<RecipeItem[]>(
    merged.items.length > 0 ? merged.items : DEFAULT_CONFIG.items
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [customIngName, setCustomIngName] = useState("");
  const [customIngGrams, setCustomIngGrams] = useState(25);
  const [customIngKcal, setCustomIngKcal] = useState(220);

  // Candle state
  const [candleWaxType, setCandleWaxType] = useState(merged.candleWaxType || DEFAULT_CONFIG.candleWaxType!);
  const [candleBurnHours, setCandleBurnHours] = useState(merged.candleBurnHours || DEFAULT_CONFIG.candleBurnHours!);
  const [clpUfiCode, setClpUfiCode] = useState(merged.clpUfiCode || DEFAULT_CONFIG.clpUfiCode!);
  const [clpSignalWord, setClpSignalWord] = useState<"WARNING" | "DANGER">(merged.clpSignalWord || "WARNING");
  const [clpHazards, setClpHazards] = useState<("flammable" | "irritant" | "environment")[]>(
    merged.clpHazards || ["irritant", "environment"]
  );
  const [clpStatementsText, setClpStatementsText] = useState(
    (merged.clpStatements || DEFAULT_CONFIG.clpStatements!).join("\n")
  );

  // Cosmetics state
  const [paoMonths, setPaoMonths] = useState(merged.paoMonths || 12);
  const [cosmeticDirections, setCosmeticDirections] = useState(
    merged.cosmeticDirections || DEFAULT_CONFIG.cosmeticDirections!
  );
  const [inciText, setInciText] = useState((merged.inciList || DEFAULT_CONFIG.inciList!).join(", "));

  // Garment state
  const [fiberComposition, setFiberComposition] = useState(
    merged.fiberComposition || DEFAULT_CONFIG.fiberComposition!
  );
  const [washTemp, setWashTemp] = useState<"30" | "40" | "60" | "hand" | "no_wash">(merged.washTemp || "30");
  const [bleachRule, setBleachRule] = useState<"any" | "non_chlorine" | "no_bleach">(
    merged.bleachRule || "no_bleach"
  );
  const [tumbleDryRule, setTumbleDryRule] = useState<"low" | "normal" | "no_tumble">(
    merged.tumbleDryRule || "no_tumble"
  );
  const [ironRule, setIronRule] = useState<"low" | "medium" | "high" | "no_iron">(merged.ironRule || "medium");
  const [dryCleanRule, setDryCleanRule] = useState<"any" | "no_dry_clean">(merged.dryCleanRule || "any");
  const [countryOfOrigin, setCountryOfOrigin] = useState(merged.countryOfOrigin || "Made in Portugal");

  // Export & Save status
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [paywallLabel, setPaywallLabel] = useState("Clean 300 DPI Sheet PDF & Vector SVG");
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err" | "info"; text: string } | null>(null);
  const draftKey = `ls_studio_${presetSlug || `${safeInitCat}_${safeInitJur}`}_${locale}`;
  const draftHydrated = useRef(false);

  useEffect(() => {
    const saved = loadDraftState<{
      productName?: string;
      brandLine?: string;
      netWeightText?: string;
      batchCode?: string;
      servingSizeG?: number;
      servingSizeLabel?: string;
      servingsPerContainer?: number;
      items?: RecipeItem[];
      candleWaxType?: string;
      candleBurnHours?: string;
      clpUfiCode?: string;
      clpSignalWord?: "WARNING" | "DANGER";
      clpHazards?: ("flammable" | "irritant" | "environment")[];
      clpStatementsText?: string;
      paoMonths?: number;
      cosmeticDirections?: string;
      inciText?: string;
      fiberComposition?: string;
      washTemp?: "30" | "40" | "60" | "hand" | "no_wash";
      bleachRule?: "any" | "non_chlorine" | "no_bleach";
      tumbleDryRule?: "low" | "normal" | "no_tumble";
      ironRule?: "low" | "medium" | "high" | "no_iron";
      dryCleanRule?: "any" | "no_dry_clean";
      countryOfOrigin?: string;
    }>(draftKey);
    if (saved) {
      if (saved.productName) setProductName(saved.productName);
      if (saved.brandLine) setBrandLine(saved.brandLine);
      if (saved.netWeightText) setNetWeightText(saved.netWeightText);
      if (saved.batchCode) setBatchCode(saved.batchCode);
      if (typeof saved.servingSizeG === "number") setServingSizeG(saved.servingSizeG);
      if (saved.servingSizeLabel) setServingSizeLabel(saved.servingSizeLabel);
      if (typeof saved.servingsPerContainer === "number") setServingsPerContainer(saved.servingsPerContainer);
      if (Array.isArray(saved.items) && saved.items.length > 0) setItems(saved.items);
      if (saved.candleWaxType) setCandleWaxType(saved.candleWaxType);
      if (saved.candleBurnHours) setCandleBurnHours(saved.candleBurnHours);
      if (saved.clpUfiCode) setClpUfiCode(saved.clpUfiCode);
      if (saved.clpSignalWord) setClpSignalWord(saved.clpSignalWord);
      if (Array.isArray(saved.clpHazards)) setClpHazards(saved.clpHazards);
      if (typeof saved.clpStatementsText === "string") setClpStatementsText(saved.clpStatementsText);
      if (typeof saved.paoMonths === "number") setPaoMonths(saved.paoMonths);
      if (typeof saved.cosmeticDirections === "string") setCosmeticDirections(saved.cosmeticDirections);
      if (typeof saved.inciText === "string") setInciText(saved.inciText);
      if (typeof saved.fiberComposition === "string") setFiberComposition(saved.fiberComposition);
      if (saved.washTemp) setWashTemp(saved.washTemp);
      if (saved.bleachRule) setBleachRule(saved.bleachRule);
      if (saved.tumbleDryRule) setTumbleDryRule(saved.tumbleDryRule);
      if (saved.ironRule) setIronRule(saved.ironRule);
      if (saved.dryCleanRule) setDryCleanRule(saved.dryCleanRule);
      if (typeof saved.countryOfOrigin === "string") setCountryOfOrigin(saved.countryOfOrigin);
    }
    draftHydrated.current = true;
  }, [draftKey]);

  useEffect(() => {
    if (!draftHydrated.current) return;
    saveDraftState(draftKey, {
      productName,
      brandLine,
      netWeightText,
      batchCode,
      servingSizeG,
      servingSizeLabel,
      servingsPerContainer,
      items,
      candleWaxType,
      candleBurnHours,
      clpUfiCode,
      clpSignalWord,
      clpHazards,
      clpStatementsText,
      paoMonths,
      cosmeticDirections,
      inciText,
      fiberComposition,
      washTemp,
      bleachRule,
      tumbleDryRule,
      ironRule,
      dryCleanRule,
      countryOfOrigin,
    });
  }, [
    draftKey,
    productName,
    brandLine,
    netWeightText,
    batchCode,
    servingSizeG,
    servingSizeLabel,
    servingsPerContainer,
    items,
    candleWaxType,
    candleBurnHours,
    clpUfiCode,
    clpSignalWord,
    clpHazards,
    clpStatementsText,
    paoMonths,
    cosmeticDirections,
    inciText,
    fiberComposition,
    washTemp,
    bleachRule,
    tumbleDryRule,
    ironRule,
    dryCleanRule,
    countryOfOrigin,
  ]);
  const [studioTab, setStudioTab] = useState<"ai" | "classic">("classic");
  const [fdaLayout, setFdaLayout] = useState<"vertical" | "tabular" | "linear">("vertical");
  const [editedOnce, setEditedOnce] = useState(false);
  const [aiRecipeText, setAiRecipeText] = useState("");
  const [aiParsing, setAiParsing] = useState(false);
  const [aiConversions, setAiConversions] = useState<Array<{ label: string; conversionNote: string }>>([]);
  const [aiClaims, setAiClaims] = useState<Array<{ claim: string; allowed: boolean; reason: string }>>([]);
  const [aiParseSource, setAiParseSource] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const AI_RECIPE_SAMPLES = [
    {
      label: "Artisan Brioche Rolls",
      text: "500g bread flour, 80g unsalted butter, 2 large eggs, 260ml whole milk, 45g cane sugar, 8g sea salt, 60g walnuts — makes 8 rolls",
    },
    {
      label: "German Oat Walnut Granola",
      text: "220g rolled oats, 60g maple syrup, 50g walnuts, 30g raw almonds, 2 tbsp coconut oil, 1 tsp cinnamon, 4g sea salt — makes 6 servings",
    },
    {
      label: "Japan Honey Matcha Financier",
      text: "120g almond flour, 100g unsalted butter, 3 large eggs, 70g honey, 15g matcha powder, 2g sea salt — makes 8 servings",
    },
  ];

  const handleAiParseRecipe = async (overrideText?: string, overrideImageDataUrl?: string) => {
    const raw = (overrideText ?? aiRecipeText).trim();
    if (!raw && !overrideImageDataUrl) {
      setStatusMsg({ type: "err", text: "Paste a natural-language recipe or upload a recipe/spec photo first." });
      return;
    }
    setAiParsing(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/ai/parse-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipeText: raw || undefined,
          imageDataUrl: overrideImageDataUrl || undefined,
          region: jurisdiction.toUpperCase(),
          servings: servingsPerContainer,
        }),
      });
      const data = (await res.json()) as {
        productName?: string;
        servings?: number;
        servingSizeG?: number;
        totalGrams?: number;
        items?: Array<{ ingredientId: string; label: string; grams: number; conversionNote: string }>;
        claims?: Array<{ claim: string; allowed: boolean; reason: string }>;
        source?: string;
        error?: string;
      };
      if (!res.ok || !data.items) {
        setStatusMsg({ type: "err", text: data.error || "Unable to parse recipe." });
        return;
      }
      setCategory("food");
      setItems(data.items.map((it) => ({ ingredientId: it.ingredientId, grams: it.grams })));
      if (data.productName) setProductName(data.productName);
      if (data.servings) setServingsPerContainer(data.servings);
      if (data.servingSizeG) {
        setServingSizeG(data.servingSizeG);
        setServingSizeLabel(`1 serving (${data.servingSizeG}g)`);
      }
      if (data.totalGrams) setNetWeightText(`NET WT ${data.totalGrams}g`);
      setAiConversions(data.items.map((it) => ({ label: it.label, conversionNote: it.conversionNote })));
      setAiClaims(Array.isArray(data.claims) ? data.claims : []);
      setAiParseSource(data.source || "ai");
      setStatusMsg({
        type: "ok",
        text: `Converted ${data.items.length} ingredients into your live nutrition label & checked legal claim thresholds!`,
      });
    } catch {
      setStatusMsg({ type: "err", text: "Network error while parsing recipe." });
    } finally {
      setAiParsing(false);
    }
  };

  const handleAiRecipePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || "");
      if (!rawUrl) return;
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1280 / Math.max(img.width || 1, img.height || 1));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        const ctx = c.getContext("2d");
        let compact = rawUrl;
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          compact = c.toDataURL("image/jpeg", 0.84);
        }
        void handleAiParseRecipe(aiRecipeText, compact);
      };
      img.onerror = () => void handleAiParseRecipe(aiRecipeText, rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  const searchResults: NutritionIngredient[] = useMemo(
    () => searchIngredients(searchQuery, 12),
    [searchQuery]
  );

  const nutrition = useMemo(
    () => calculateNutrition(items, servingSizeG, servingsPerContainer),
    [items, servingSizeG, servingsPerContainer]
  );

  const handleCategorySwitch = (next: LabelCategory) => {
    setCategory(next);
    if (next === "food") setJurisdiction("fda");
    if (next === "candle") setJurisdiction("astm");
    if (next === "cosmetics") setJurisdiction("inci");
    if (next === "garment") setJurisdiction("iso");
  };

  const addIngredient = (ing: NutritionIngredient) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.ingredientId === ing.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], grams: copy[idx].grams + 50 };
        return copy;
      }
      return [...prev, { ingredientId: ing.id, grams: 50 }];
    });
  };

  const addCustomIngredient = () => {
    const clean = customIngName.trim();
    if (!clean) return;
    setItems((prev) => [
      ...prev,
      {
        ingredientId: `custom-${Date.now()}`,
        customName: clean,
        grams: Math.max(1, Number(customIngGrams) || 25),
        customNutrition: {
          kcal: Math.max(0, Number(customIngKcal) || 0),
          kj: Math.round(Math.max(0, Number(customIngKcal) || 0) * 4.184),
          fatG: 0,
          satFatG: 0,
          carbsG: 10,
          sugarsG: 2,
          addedSugarsG: 0,
          fiberG: 1,
          proteinG: 2,
          sodiumMg: 10,
          saltG: 0.03,
          allergens: [],
        },
      },
    ]);
    setCustomIngName("");
  };

  const updateItemGrams = (index: number, grams: number) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, grams: Math.max(0, grams) } : item))
    );
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleHazard = (h: "flammable" | "irritant" | "environment") => {
    setClpHazards((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));
  };

  const handleExportPdf = async (cleanExport: boolean) => {
    if (!svgRef.current) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      if (cleanExport && !isUnlocked) {
        const deductRes = await fetch("/api/credits/deduct", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            reason: `pdf_${sheetTemplate}`,
            referenceId: productName.slice(0, 48),
            cost: 1,
          }),
        });
        const deductData = (await deductRes.json()) as { ok?: boolean; credits?: number; error?: string };
        if (!deductRes.ok) {
          setPaywallLabel(`Clean 300 DPI ${sheetTemplate.toUpperCase()} Print Sheet (${productName})`);
          setPaywallOpen(true);
          setStatusMsg({
            type: "err",
            text: deductData.error || "Unlock clean 300 DPI print sheets with a one-time pack starting at $19 (your recipe is saved).",
          });
          setBusy(false);
          return;
        }
        window.dispatchEvent(new Event("ls-auth-updated"));
        setIsUnlocked(true);
        // Let React repaint without watermark before rasterizing
        await new Promise((r) => setTimeout(r, 80));
      }

      const pngBytes = await svgElementToPngBytes(svgRef.current, 3);
      const pdfBytes = await buildImposedLabelPdf({
        pngBytes,
        templateId: sheetTemplate,
        showCutGuides,
        title: `${productName} - ${sheetTemplate}`,
      });
      const safeSlug = productName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "label";
      downloadBytes(
        pdfBytes,
        `labelshelf-${safeSlug}-${sheetTemplate}${cleanExport ? "-300dpi" : "-draft"}.pdf`,
        "application/pdf"
      );
      if (!cleanExport) trackFunnelEvent("preview_generated", { category, jurisdiction, sheetTemplate });
      setStatusMsg({
        type: "ok",
        text: cleanExport
          ? `Clean 300 DPI ${sheetTemplate.toUpperCase()} PDF downloaded.`
          : `Free watermarked draft proof PDF downloaded. Unlock a permanent pack from $19 for clean 300 DPI sheets.`,
      });
    } catch {
      setStatusMsg({ type: "err", text: "Could not build PDF in this browser session. Please retry." });
    } finally {
      setBusy(false);
    }
  };

  const handleExportSvg = async () => {
    if (!svgRef.current) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      if (!isUnlocked) {
        const deductRes = await fetch("/api/credits/deduct", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: "svg_vector_export", referenceId: productName.slice(0, 48), cost: 1 }),
        });
        const deductData = (await deductRes.json()) as { error?: string };
        if (!deductRes.ok) {
          setPaywallLabel(`Clean Scalable Vector SVG (${productName})`);
          setPaywallOpen(true);
          setStatusMsg({
            type: "err",
            text: deductData.error || "Unlock clean vector SVG exports with a permanent one-time pack from $19.",
          });
          setBusy(false);
          return;
        }
        window.dispatchEvent(new Event("ls-auth-updated"));
        setIsUnlocked(true);
        await new Promise((r) => setTimeout(r, 80));
      }
      const clone = svgRef.current.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const str = new XMLSerializer().serializeToString(clone);
      const bytes = new TextEncoder().encode(str);
      const safeSlug = productName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "label";
      downloadBytes(bytes, `labelshelf-${safeSlug}-vector.svg`, "image/svg+xml");
      setStatusMsg({ type: "ok", text: "Clean vector SVG downloaded." });
    } catch {
      setStatusMsg({ type: "err", text: "SVG export failed." });
    } finally {
      setBusy(false);
    }
  };

  const handleSaveRecipe = async () => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: productName,
          category,
          jurisdiction,
          sheetTemplate,
          payload: {
            productName,
            brandLine,
            netWeightText,
            batchCode,
            servingSizeG,
            servingSizeLabel,
            servingsPerContainer,
            items,
          },
        }),
      });
      if (!res.ok) throw new Error("Save failed");
      setStatusMsg({
        type: "ok",
        text: "Saved to your LabelShelf Library. Open Library in the top bar anytime to review.",
      });
    } catch {
      setStatusMsg({ type: "err", text: "Could not save recipe right now." });
    } finally {
      setBusy(false);
    }
  };

  // Build formatted ingredient lines
  const ingredientStatementEn = nutrition.sortedItems
    .map((it) => {
      const hasEuAllergen = it.allergens.some((a) => Boolean(EU_14_MAP[a]));
      return jurisdiction === "eu" || jurisdiction === "uk"
        ? hasEuAllergen
          ? it.name.toUpperCase()
          : it.name
        : it.name;
    })
    .join(", ");

  const ingredientStatementJa = nutrition.sortedItems.map((it) => it.nameJa).join("、");

  // Traffic light color helper (UK FSA per 100g)
  const tlColor = (val: number, lowMax: number, medMax: number) =>
    val <= lowMax ? "#15803d" : val <= medMax ? "#d97706" : "#b91c1c";

  const showWatermark = !isUnlocked;

  return (
    <section id="studio" className="ls-studio-shell" aria-label="Compliance Label Studio">
      {/* Unified Top Bar: Direct Label Editor First + AI Recipe Parser Second + Live Readiness Pill */}
      <div className="ls-wb-topbar">
        <div role="tablist" aria-label="Studio Input Mode" className="ls-wb-seg">
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "classic"}
            onClick={() => setStudioTab("classic")}
            className={`ls-wb-seg-btn ${studioTab === "classic" ? "ls-wb-seg-active" : ""}`}
          >
            <SlidersHorizontal size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
            <span>{chromeUi?.directTab || "Direct Label Editor"}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "ai"}
            onClick={() => setStudioTab("ai")}
            className={`ls-wb-seg-btn ${studioTab === "ai" ? "ls-wb-seg-active" : ""}`}
          >
            <Sparkles size={14} aria-hidden="true" style={{ flexShrink: 0, color: studioTab === "ai" ? "#b45309" : "currentColor" }} />
            <span>{chromeUi?.aiTab || "AI Recipe Parser"}</span>
          </button>
        </div>
        <div className="ls-readiness-bar">
          <span className="ls-readiness-dot" aria-hidden="true" />
          <span>
            {editedOnce
              ? chromeUi?.readySaved || "Label edits auto-saved locally · Ready for 300 DPI export"
              : chromeUi?.readyDefault || "Live proof synced · Zero signup · Draft auto-saved"}
          </span>
        </div>
      </div>

      {studioTab === "ai" && (
        <div
          style={{
            background: "#fff",
            borderBottom: "1px solid #e7e5e4",
            padding: "18px 20px",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
            <div>
              <label htmlFor="ls-ai-recipe" className="ls-label">
                Paste recipe or ingredients
              </label>
              <textarea
                id="ls-ai-recipe"
                rows={4}
                className="ls-textarea"
                style={{ fontSize: 15 }}
                value={aiRecipeText}
                onChange={(e) => setAiRecipeText(e.target.value)}
                placeholder="e.g. 500g flour, 80g butter, 2 eggs, 260ml milk, 8g salt, 60g walnuts — 8 servings"
              />
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                {AI_RECIPE_SAMPLES.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setAiRecipeText(s.text);
                      void handleAiParseRecipe(s.text);
                    }}
                    style={{
                      padding: "6px 11px",
                      borderRadius: 999,
                      border: "1px solid #e7e5e4",
                      background: "#faf9f7",
                      color: "#44403c",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="ls-btn ls-btn-primary"
                  style={{ flex: "1 1 190px" }}
                  disabled={aiParsing}
                  onClick={() => void handleAiParseRecipe()}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>{aiParsing ? "Converting..." : "Build Nutrition Label"}</span>
                </button>
                <label
                  className="ls-btn ls-btn-secondary"
                  style={{ cursor: aiParsing ? "not-allowed" : "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}
                >
                  <Upload size={15} aria-hidden="true" />
                  <span>Scan Recipe Photo (AI Vision)</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={aiParsing}
                    onChange={handleAiRecipePhotoUpload}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
            </div>

            <div style={{ background: "#faf9f7", border: "1px solid #e7e5e4", borderRadius: 12, padding: 16 }}>
              <strong style={{ display: "block", fontSize: 14, marginBottom: 8 }}>
                Unit Conversion &amp; Claims Check {aiParseSource ? `(${aiParseSource === "ai" ? "AI" : "Local"})` : ""}
              </strong>
              {aiConversions.length === 0 ? (
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>
                  Converts cups/eggs/mL to grams, bolds US/EU/JP allergens, and checks FDA/LMIV claims.
                </p>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {aiConversions.map((c, idx) => (
                      <span key={idx} style={{ fontSize: 12, background: "#fff", border: "1px solid #e5dccb", borderRadius: 8, padding: "4px 8px" }}>
                        <strong>{c.label}</strong>: {c.conversionNote}
                      </span>
                    ))}
                  </div>
                  {aiClaims.length > 0 && (
                    <div style={{ display: "grid", gap: 6 }}>
                      {aiClaims.map((cl, idx) => (
                        <div key={idx} style={{ fontSize: 12, padding: "6px 8px", borderRadius: 8, background: cl.allowed ? "#f0fdf4" : "#fef2f2", border: `1px solid ${cl.allowed ? "#bbf7d0" : "#fecaca"}` }}>
                          <strong style={{ color: cl.allowed ? "#15803d" : "#b91c1c" }}>
                            {cl.allowed ? "✓ Permitted: " : "✕ Restricted: "}
                            {cl.claim}
                          </strong>
                          <div style={{ color: "#374151", marginTop: 2 }}>{cl.reason}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="ls-studio-topbar">
        <div className="ls-mode-tabs" role="tablist" aria-label="Label Category">
          {(
            [
              ["food", "Food Nutrition"],
              ["candle", "Candle Safety"],
              ["cosmetics", "Cosmetics & Soap INCI"],
              ["garment", "Garment Care ISO"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={category === id}
              className={`ls-tab ${category === id ? "ls-tab-active" : ""}`}
              onClick={() => handleCategorySwitch(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {category === "food" && (
            <select
              aria-label="Food Jurisdiction"
              className="ls-select"
              style={{ width: "auto", minWidth: 190 }}
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as LabelJurisdiction)}
            >
              <option value="fda">US FDA 2020 Nutrition Facts</option>
              <option value="eu">EU LMIV 1169/2011 (Big-7)</option>
              <option value="jp">Japan 食品表示法 (MEXT)</option>
              <option value="uk">UK Traffic Light + Natasha&apos;s Law</option>
              <option value="ca">Canada Bilingual EN/FR</option>
            </select>
          )}
          {category === "candle" && (
            <select
              aria-label="Candle Standard"
              className="ls-select"
              style={{ width: "auto", minWidth: 190 }}
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as LabelJurisdiction)}
            >
              <option value="astm">US ASTM F2417 Warning</option>
              <option value="clp">EU / UK CLP 1272/2008 Hazard</option>
            </select>
          )}
        </div>
      </div>

      <div className="ls-studio-grid">
        {/* Left Controls */}
        <div className="ls-controls-pane" onInput={() => setEditedOnce(true)}>
          <div className="ls-step-head">
            <span className="ls-step-num">1</span>
            <span>Product &amp; Packaging Details</span>
          </div>
          <div className="ls-field-grid ls-field-grid-2">
            <div>
              <label className="ls-label" htmlFor="ls-prod-name">Product Name</label>
              <input
                id="ls-prod-name"
                className="ls-input"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
            </div>
            <div>
              <label className="ls-label" htmlFor="ls-brand-line">Maker / Brand Line</label>
              <input
                id="ls-brand-line"
                className="ls-input"
                value={brandLine}
                onChange={(e) => setBrandLine(e.target.value)}
              />
            </div>
            <div>
              <label className="ls-label" htmlFor="ls-net-wt">Net Weight / Volume</label>
              <input
                id="ls-net-wt"
                className="ls-input"
                value={netWeightText}
                onChange={(e) => setNetWeightText(e.target.value)}
              />
            </div>
            <div>
              <label className="ls-label" htmlFor="ls-batch">Batch / Lot / Best By</label>
              <input
                id="ls-batch"
                className="ls-input"
                value={batchCode}
                onChange={(e) => setBatchCode(e.target.value)}
              />
            </div>
          </div>

          {category === "food" && (
            <>
              <div className="ls-field-grid ls-field-grid-3">
                <div>
                  <label className="ls-label" htmlFor="ls-serv-g">Serving Weight (g)</label>
                  <input
                    id="ls-serv-g"
                    type="number"
                    min={1}
                    className="ls-input"
                    value={servingSizeG}
                    onChange={(e) => setServingSizeG(Math.max(1, Number(e.target.value) || 1))}
                  />
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-serv-lbl">Serving Measure</label>
                  <input
                    id="ls-serv-lbl"
                    className="ls-input"
                    value={servingSizeLabel}
                    onChange={(e) => setServingSizeLabel(e.target.value)}
                  />
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-serv-cnt">Servings / Pack</label>
                  <input
                    id="ls-serv-cnt"
                    type="number"
                    min={1}
                    className="ls-input"
                    value={servingsPerContainer}
                    onChange={(e) => setServingsPerContainer(Math.max(1, Number(e.target.value) || 1))}
                  />
                </div>
              </div>

              <div className="ls-picker-box">
                <label className="ls-label" htmlFor="ls-ing-search">
                  Add Official Ingredients ({NUTRITION_DATABASE.length} USDA FDC / BLS 4.0 / MEXT records)
                </label>
                <input
                  id="ls-ing-search"
                  className="ls-input"
                  placeholder="Search oats, honey, olive oil, butter, matcha, sesame, soy..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="ls-picker-results">
                  {searchResults.map((ing) => (
                    <button
                      key={ing.id}
                      type="button"
                      className="ls-picker-item"
                      onClick={() => addIngredient(ing)}
                    >
                      <span>
                        <strong>{ing.name}</strong>{" "}
                        <span style={{ fontSize: 12, color: "var(--ls-ink-muted)" }}>
                          ({ing.source} · {ing.kcal} kcal/100g)
                        </span>
                      </span>
                      <span style={{ fontWeight: 700, color: "var(--ls-accent)" }}>+ Add</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ls-recipe-rows">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="ls-label" style={{ margin: 0 }}>
                    Batch Formula (Auto-sorted descending by weight · Total {nutrition.totalGrams}g)
                  </span>
                </div>
                {items.map((item, idx) => {
                  const base = NUTRITION_DATABASE.find((d) => d.id === item.ingredientId);
                  return (
                    <div key={`${item.ingredientId}-${idx}`} className="ls-recipe-row">
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>
                          {item.customName || base?.name || item.ingredientId}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--ls-ink-muted)" }}>
                          {base ? `${base.source} · ${base.kcal} kcal/100g` : "Custom ingredient"}
                        </div>
                      </div>
                      <input
                        type="number"
                        min={0}
                        aria-label={`Grams for ${item.customName || base?.name}`}
                        className="ls-input"
                        value={item.grams}
                        onChange={(e) => updateItemGrams(idx, Number(e.target.value) || 0)}
                      />
                      <button
                        type="button"
                        className="ls-btn ls-btn-outline"
                        style={{ padding: 0, width: 44 }}
                        aria-label="Remove ingredient"
                        onClick={() => removeItem(idx)}
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>

              <details className="ls-optional-drawer">
                <summary>
                  <span>{chromeUi?.addCustomSummary || "+ Add Custom Supplier Ingredient (Optional)"}</span>
                  <span style={{ fontSize: 11.5, color: "#78716c" }}>Manual kcal &amp; grams</span>
                </summary>
                <div className="ls-custom-ing-grid">
                  <input
                    className="ls-input"
                    placeholder="Ingredient name"
                    value={customIngName}
                    onChange={(e) => setCustomIngName(e.target.value)}
                  />
                  <input
                    type="number"
                    className="ls-input"
                    placeholder="g"
                    title="Batch grams"
                    value={customIngGrams}
                    onChange={(e) => setCustomIngGrams(Number(e.target.value) || 0)}
                  />
                  <input
                    type="number"
                    className="ls-input"
                    placeholder="kcal"
                    title="kcal per 100g"
                    value={customIngKcal}
                    onChange={(e) => setCustomIngKcal(Number(e.target.value) || 0)}
                  />
                  <button type="button" className="ls-btn ls-btn-outline" onClick={addCustomIngredient}>
                    {chromeUi?.addBtn || "Add"}
                  </button>
                </div>
              </details>

              <details className="ls-optional-drawer">
                <summary>
                  <span>Live Allergen Detection ({nutrition.detectedAllergens.usBig9.length + nutrition.detectedAllergens.eu14.length} flags)</span>
                  <span style={{ fontSize: 11.5, color: "#b45309", fontWeight: 700 }}>US Big-9 · EU-14 · JP</span>
                </summary>
                <div style={{ marginTop: 10, fontSize: 13 }}>
                  <div style={{ marginBottom: 4 }}>
                    <strong>US Big-9:</strong>{" "}
                    {nutrition.detectedAllergens.usBig9.length > 0 ? (
                      nutrition.detectedAllergens.usBig9.map((a) => (
                        <span key={a} className="ls-chip ls-chip-alert">{a}</span>
                      ))
                    ) : (
                      <span className="ls-chip">None detected</span>
                    )}
                  </div>
                  <div style={{ marginBottom: 4 }}>
                    <strong>EU-14 LMIV:</strong>{" "}
                    {nutrition.detectedAllergens.eu14.length > 0 ? (
                      nutrition.detectedAllergens.eu14.map((a) => (
                        <span key={a} className="ls-chip ls-chip-alert">{a}</span>
                      ))
                    ) : (
                      <span className="ls-chip">None detected</span>
                    )}
                  </div>
                  <div>
                    <strong>Japan 特定原材料8品目:</strong>{" "}
                    {nutrition.detectedAllergens.jpMandatory8.length > 0 ? (
                      nutrition.detectedAllergens.jpMandatory8.map((a) => (
                        <span key={a} className="ls-chip ls-chip-alert">{a}</span>
                      ))
                    ) : (
                      <span className="ls-chip">該当なし</span>
                    )}
                    {nutrition.detectedAllergens.jpRecommended20.length > 0 && (
                      <span style={{ marginLeft: 6 }}>
                        <strong>推奨20:</strong>{" "}
                        {nutrition.detectedAllergens.jpRecommended20.map((a) => (
                          <span key={a} className="ls-chip">{a}</span>
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              </details>
            </>
          )}

          {category === "candle" && (
            <div className="ls-field-grid">
              <div className="ls-field-grid ls-field-grid-2">
                <div>
                  <label className="ls-label" htmlFor="ls-wax">Wax / Composition</label>
                  <input
                    id="ls-wax"
                    className="ls-input"
                    value={candleWaxType}
                    onChange={(e) => setCandleWaxType(e.target.value)}
                  />
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-burn">Burn Time / Allergens Line</label>
                  <input
                    id="ls-burn"
                    className="ls-input"
                    value={candleBurnHours}
                    onChange={(e) => setCandleBurnHours(e.target.value)}
                  />
                </div>
              </div>
              {jurisdiction === "clp" && (
                <>
                  <div className="ls-field-grid ls-field-grid-2">
                    <div>
                      <label className="ls-label" htmlFor="ls-ufi">EU CLP UFI Code</label>
                      <input
                        id="ls-ufi"
                        className="ls-input"
                        value={clpUfiCode}
                        onChange={(e) => setClpUfiCode(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="ls-label" htmlFor="ls-sig">Signal Word</label>
                      <select
                        id="ls-sig"
                        className="ls-select"
                        value={clpSignalWord}
                        onChange={(e) => setClpSignalWord(e.target.value as "WARNING" | "DANGER")}
                      >
                        <option value="WARNING">WARNING</option>
                        <option value="DANGER">DANGER</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <span className="ls-label">GHS Red-Bordered Pictograms</span>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {(["flammable", "irritant", "environment"] as const).map((h) => (
                        <button
                          key={h}
                          type="button"
                          className={`ls-tab ${clpHazards.includes(h) ? "ls-tab-active" : ""}`}
                          onClick={() => toggleHazard(h)}
                        >
                          <span>{h === "flammable" ? "GHS02 Flammable" : h === "irritant" ? "GHS07 Irritant" : "GHS09 Environment"}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              <div>
                <label className="ls-label" htmlFor="ls-clp-st">Safety / H &amp; P Statements (one per line)</label>
                <textarea
                  id="ls-clp-st"
                  className="ls-textarea"
                  value={clpStatementsText}
                  onChange={(e) => setClpStatementsText(e.target.value)}
                />
              </div>
            </div>
          )}

          {category === "cosmetics" && (
            <div className="ls-field-grid">
              <div>
                <label className="ls-label" htmlFor="ls-inci">INCI Ingredients (descending order, comma separated)</label>
                <textarea
                  id="ls-inci"
                  className="ls-textarea"
                  value={inciText}
                  onChange={(e) => setInciText(e.target.value)}
                />
              </div>
              <div className="ls-field-grid ls-field-grid-2">
                <div>
                  <label className="ls-label" htmlFor="ls-pao">PAO Open-Jar Shelf Life</label>
                  <select
                    id="ls-pao"
                    className="ls-select"
                    value={paoMonths}
                    onChange={(e) => setPaoMonths(Number(e.target.value))}
                  >
                    <option value={6}>6M (6 Months)</option>
                    <option value={12}>12M (12 Months)</option>
                    <option value={18}>18M (18 Months)</option>
                    <option value={24}>24M (24 Months)</option>
                  </select>
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-cos-dir">Usage Directions</label>
                  <input
                    id="ls-cos-dir"
                    className="ls-input"
                    value={cosmeticDirections}
                    onChange={(e) => setCosmeticDirections(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {category === "garment" && (
            <div className="ls-field-grid">
              <div className="ls-field-grid ls-field-grid-2">
                <div>
                  <label className="ls-label" htmlFor="ls-fiber">Fiber Composition (%)</label>
                  <input
                    id="ls-fiber"
                    className="ls-input"
                    value={fiberComposition}
                    onChange={(e) => setFiberComposition(e.target.value)}
                  />
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-origin">Country of Origin</label>
                  <input
                    id="ls-origin"
                    className="ls-input"
                    value={countryOfOrigin}
                    onChange={(e) => setCountryOfOrigin(e.target.value)}
                  />
                </div>
              </div>
              <div className="ls-field-grid ls-field-grid-3">
                <div>
                  <label className="ls-label" htmlFor="ls-wash">Wash (ISO 3758)</label>
                  <select
                    id="ls-wash"
                    className="ls-select"
                    value={washTemp}
                    onChange={(e) => setWashTemp(e.target.value as typeof washTemp)}
                  >
                    <option value="30">Machine Wash 30°C</option>
                    <option value="40">Machine Wash 40°C</option>
                    <option value="60">Machine Wash 60°C</option>
                    <option value="hand">Hand Wash Only</option>
                    <option value="no_wash">Do Not Wash</option>
                  </select>
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-bleach">Bleach</label>
                  <select
                    id="ls-bleach"
                    className="ls-select"
                    value={bleachRule}
                    onChange={(e) => setBleachRule(e.target.value as typeof bleachRule)}
                  >
                    <option value="no_bleach">Do Not Bleach</option>
                    <option value="non_chlorine">Non-Chlorine Only</option>
                    <option value="any">Any Bleach Allowed</option>
                  </select>
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-tumble">Tumble Dry</label>
                  <select
                    id="ls-tumble"
                    className="ls-select"
                    value={tumbleDryRule}
                    onChange={(e) => setTumbleDryRule(e.target.value as typeof tumbleDryRule)}
                  >
                    <option value="no_tumble">Do Not Tumble Dry</option>
                    <option value="low">Tumble Dry Low</option>
                    <option value="normal">Tumble Dry Normal</option>
                  </select>
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-iron">Iron</label>
                  <select
                    id="ls-iron"
                    className="ls-select"
                    value={ironRule}
                    onChange={(e) => setIronRule(e.target.value as typeof ironRule)}
                  >
                    <option value="low">Low Iron (110°C)</option>
                    <option value="medium">Medium Iron (150°C)</option>
                    <option value="high">High Iron (200°C)</option>
                    <option value="no_iron">Do Not Iron</option>
                  </select>
                </div>
                <div>
                  <label className="ls-label" htmlFor="ls-dryclean">Dry Clean</label>
                  <select
                    id="ls-dryclean"
                    className="ls-select"
                    value={dryCleanRule}
                    onChange={(e) => setDryCleanRule(e.target.value as typeof dryCleanRule)}
                  >
                    <option value="any">Professional Dry Clean</option>
                    <option value="no_dry_clean">Do Not Dry Clean</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Live Print Proof & Sheet Imposition */}
        <div className="ls-output-pane">
          {category === "food" && jurisdiction === "fda" && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#57534e" }}>FDA 21 CFR 101 Format:</span>
              <div style={{ display: "inline-flex", gap: 4, background: "#f5f5f4", padding: 3, borderRadius: 8, border: "1px solid #e7e5e4" }}>
                {(["vertical", "tabular", "linear"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFdaLayout(fmt)}
                    style={{
                      padding: "4px 9px",
                      borderRadius: 6,
                      border: "none",
                      background: fdaLayout === fmt ? "#1c1917" : "transparent",
                      color: fdaLayout === fmt ? "#fff" : "#57534e",
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {fmt === "vertical" ? "Vertical" : fmt === "tabular" ? "Tabular (Wide)" : "Linear (Small)"}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="ls-canvas-stage">
            <svg
              ref={svgRef}
              width={420}
              height={540}
              viewBox="0 0 420 540"
              style={{ width: "100%", maxWidth: 420, height: "auto", background: "#ffffff" }}
              role="img"
              aria-label={`${productName} compliance label artwork`}
            >
              <rect x="0" y="0" width="420" height="540" fill="#ffffff" />

              {/* FOOD: FDA 2020 (Standard Vertical / Tabular Wide / Linear Compact) */}
              {category === "food" && jurisdiction === "fda" && fdaLayout === "tabular" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="64" width="392" height="290" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <line x1="138" y1="64" x2="138" y2="354" stroke="#111111" strokeWidth="1.5" />
                  <text x="22" y="92" fontSize="19" fontWeight="900">Nutrition</text>
                  <text x="22" y="114" fontSize="19" fontWeight="900">Facts</text>
                  <line x1="22" y1="122" x2="130" y2="122" stroke="#111111" strokeWidth="1" />
                  <text x="22" y="138" fontSize="10.5">{nutrition.servingsPerContainer} serv. per container</text>
                  <text x="22" y="156" fontSize="11.5" fontWeight="800">Serving size</text>
                  <text x="22" y="172" fontSize="11.5" fontWeight="700">{servingSizeLabel.slice(0, 18)}</text>
                  <rect x="22" y="182" width="108" height="6" fill="#111111" />
                  <text x="22" y="206" fontSize="14" fontWeight="900">Calories</text>
                  <text x="22" y="238" fontSize="30" fontWeight="900">{nutrition.perServing.kcal}</text>
                  <text x="22" y="255" fontSize="9.5" fill="#444444">per serving</text>
                  <text x="148" y="84" fontSize="9.8" fontWeight="800">Amount/serving</text>
                  <text x="266" y="84" fontSize="9.8" fontWeight="800" textAnchor="end">% DV*</text>
                  <text x="278" y="84" fontSize="9.8" fontWeight="800">Amount/serving</text>
                  <text x="396" y="84" fontSize="9.8" fontWeight="800" textAnchor="end">% DV*</text>
                  <rect x="146" y="90" width="252" height="5" fill="#111111" />
                  <line x1="272" y1="70" x2="272" y2="272" stroke="#111111" strokeWidth="1" />
                  {[
                    ["Total Fat", `${nutrition.perServing.fatG}g`, `${nutrition.dvPercent.fat}%`, "Total Carb.", `${nutrition.perServing.carbsG}g`, `${nutrition.dvPercent.carbs}%`],
                    ["  Sat. Fat", `${nutrition.perServing.satFatG}g`, `${nutrition.dvPercent.satFat}%`, "  Fiber", `${nutrition.perServing.fiberG}g`, `${nutrition.dvPercent.fiber}%`],
                    ["  Trans Fat", `${nutrition.perServing.transFatG}g`, "", "  Sugars", `${nutrition.perServing.sugarsG}g`, ""],
                    ["Cholest.", `${nutrition.perServing.cholesterolMg}mg`, `${nutrition.dvPercent.cholesterol}%`, "  Incl. Added", `${nutrition.perServing.addedSugarsG}g`, `${nutrition.dvPercent.addedSugars}%`],
                    ["Sodium", `${nutrition.perServing.sodiumMg}mg`, `${nutrition.dvPercent.sodium}%`, "Protein", `${nutrition.perServing.proteinG}g`, `${nutrition.dvPercent.protein}%`],
                  ].map(([l1, v1, d1, l2, v2, d2], i) => {
                    const y = 114 + i * 32;
                    return (
                      <g key={l1}>
                        <line x1="146" y1={y + 10} x2="398" y2={y + 10} stroke="#111111" strokeWidth="0.7" />
                        <text x="148" y={y} fontSize="10" fontWeight={l1.startsWith(" ") ? "400" : "800"}>{l1} <tspan fontWeight="400">{v1}</tspan></text>
                        <text x="266" y={y} fontSize="10" fontWeight="800" textAnchor="end">{d1}</text>
                        <text x="278" y={y} fontSize="10" fontWeight={l2.startsWith(" ") ? "400" : "800"}>{l2} <tspan fontWeight="400">{v2}</tspan></text>
                        <text x="396" y={y} fontSize="10" fontWeight="800" textAnchor="end">{d2}</text>
                      </g>
                    );
                  })}
                  <text x="148" y="292" fontSize="9.2">Vit. D {nutrition.dvPercent.vitaminD}% · Calc. {nutrition.dvPercent.calcium}% · Iron {nutrition.dvPercent.iron}% · Potas. {nutrition.dvPercent.potassium}%</text>
                  <line x1="146" y1="300" x2="398" y2="300" stroke="#111111" strokeWidth="1" />
                  {wrapLines(
                    nutrition.detectedAllergens.usBig9.length > 0
                      ? `CONTAINS: ${nutrition.detectedAllergens.usBig9.join(", ").toUpperCase()}`
                      : "NO US BIG-9 ALLERGENS",
                    40
                  )
                    .slice(0, 2)
                    .map((line, i) => (
                      <text key={i} x="148" y={314 + i * 11} fontSize="8.8" fontWeight="700">
                        {line}
                      </text>
                    ))}
                  <text x="148" y="344" fontSize="8.8" fill="#444444">{productName.slice(0, 34)} · {netWeightText.slice(0, 18)}</text>
                </g>
              )}

              {category === "food" && jurisdiction === "fda" && fdaLayout === "linear" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="130" width="392" height="248" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="24" y="158" fontSize="17" fontWeight="900">Nutrition Facts</text>
                  <text x="164" y="158" fontSize="11.5" fontWeight="700">Servings: {nutrition.servingsPerContainer}, Serv. size: {servingSizeLabel.slice(0, 18)},</text>
                  {wrapLines(
                    `Amount per serving: Calories ${nutrition.perServing.kcal}, Total Fat ${nutrition.perServing.fatG}g (${nutrition.dvPercent.fat}% DV), Sat. Fat ${nutrition.perServing.satFatG}g (${nutrition.dvPercent.satFat}% DV), Trans Fat ${nutrition.perServing.transFatG}g, Cholest. ${nutrition.perServing.cholesterolMg}mg (${nutrition.dvPercent.cholesterol}% DV), Sodium ${nutrition.perServing.sodiumMg}mg (${nutrition.dvPercent.sodium}% DV), Total Carb. ${nutrition.perServing.carbsG}g (${nutrition.dvPercent.carbs}% DV), Fiber ${nutrition.perServing.fiberG}g (${nutrition.dvPercent.fiber}% DV), Total Sugars ${nutrition.perServing.sugarsG}g (Incl. ${nutrition.perServing.addedSugarsG}g Added Sugars, ${nutrition.dvPercent.addedSugars}% DV), Protein ${nutrition.perServing.proteinG}g, Vit. D (${nutrition.dvPercent.vitaminD}% DV), Calcium (${nutrition.dvPercent.calcium}% DV), Iron (${nutrition.dvPercent.iron}% DV), Potas. (${nutrition.dvPercent.potassium}% DV).`,
                    56
                  ).slice(0, 7).map((line, i) => (
                    <text key={i} x="24" y={180 + i * 16} fontSize="11">{line}</text>
                  ))}
                  <line x1="22" y1="298" x2="398" y2="298" stroke="#111111" strokeWidth="1" />
                  {wrapLines(`INGREDIENTS: ${ingredientStatementEn}`, 58).slice(0, 2).map((line, i) => (
                    <text key={i} x="24" y={316 + i * 14} fontSize="10">{line}</text>
                  ))}
                  {wrapLines(
                    nutrition.detectedAllergens.usBig9.length > 0
                      ? `CONTAINS: ${nutrition.detectedAllergens.usBig9.join(", ").toUpperCase()}.`
                      : "CONTAINS: No US Big-9 major allergens.",
                    54
                  )
                    .slice(0, 2)
                    .map((line, i) => (
                      <text key={i} x="24" y={350 + i * 13} fontSize="10" fontWeight="800">
                        {line}
                      </text>
                    ))}
                </g>
              )}

              {category === "food" && jurisdiction === "fda" && fdaLayout === "vertical" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="24" y="42" fontSize="29" fontWeight="900">Nutrition Facts</text>
                  <line x1="22" y1="50" x2="398" y2="50" stroke="#111111" strokeWidth="1" />
                  <text x="24" y="68" fontSize="13">{nutrition.servingsPerContainer} servings per container</text>
                  <text x="24" y="88" fontSize="15" fontWeight="800">Serving size</text>
                  <text x="396" y="88" fontSize="15" fontWeight="800" textAnchor="end">{servingSizeLabel}</text>
                  <rect x="22" y="96" width="376" height="10" fill="#111111" />
                  <text x="24" y="120" fontSize="11" fontWeight="800">Amount per serving</text>
                  <text x="24" y="148" fontSize="26" fontWeight="900">Calories</text>
                  <text x="396" y="150" fontSize="34" fontWeight="900" textAnchor="end">{nutrition.perServing.kcal}</text>
                  <rect x="22" y="158" width="376" height="5" fill="#111111" />
                  <text x="396" y="175" fontSize="11" fontWeight="800" textAnchor="end">% Daily Value*</text>
                  {[
                    ["Total Fat", `${nutrition.perServing.fatG}g`, `${nutrition.dvPercent.fat}%`, true, 0],
                    ["Saturated Fat", `${nutrition.perServing.satFatG}g`, `${nutrition.dvPercent.satFat}%`, false, 14],
                    ["Trans Fat", `${nutrition.perServing.transFatG}g`, "", false, 14],
                    ["Cholesterol", `${nutrition.perServing.cholesterolMg}mg`, `${nutrition.dvPercent.cholesterol}%`, true, 0],
                    ["Sodium", `${nutrition.perServing.sodiumMg}mg`, `${nutrition.dvPercent.sodium}%`, true, 0],
                    ["Total Carbohydrate", `${nutrition.perServing.carbsG}g`, `${nutrition.dvPercent.carbs}%`, true, 0],
                    ["Dietary Fiber", `${nutrition.perServing.fiberG}g`, `${nutrition.dvPercent.fiber}%`, false, 14],
                    ["Total Sugars", `${nutrition.perServing.sugarsG}g`, "", false, 14],
                    [`Includes ${nutrition.perServing.addedSugarsG}g Added Sugars`, "", `${nutrition.dvPercent.addedSugars}%`, false, 24],
                    ["Protein", `${nutrition.perServing.proteinG}g`, `${nutrition.dvPercent.protein}%`, true, 0],
                  ].map(([lbl, val, dv, bold, indent], i) => {
                    const y = 196 + i * 21;
                    return (
                      <g key={String(lbl)}>
                        <line x1="22" y1={y - 14} x2="398" y2={y - 14} stroke="#111111" strokeWidth="0.8" />
                        <text x={24 + Number(indent)} y={y} fontSize="12.5" fontWeight={bold ? "800" : "400"}>
                          {String(lbl)} <tspan fontWeight="400">{String(val)}</tspan>
                        </text>
                        <text x="396" y={y} fontSize="12.5" fontWeight="800" textAnchor="end">{String(dv)}</text>
                      </g>
                    );
                  })}
                  <rect x="22" y="394" width="376" height="8" fill="#111111" />
                  <text x="24" y="416" fontSize="11.5">Vitamin D {nutrition.perServing.vitaminDMcg}mcg · Calcium {nutrition.perServing.calciumMg}mg</text>
                  <text x="396" y="416" fontSize="11.5" textAnchor="end">{nutrition.dvPercent.vitaminD}% · {nutrition.dvPercent.calcium}%</text>
                  <line x1="22" y1="423" x2="398" y2="423" stroke="#111111" strokeWidth="0.8" />
                  <text x="24" y="438" fontSize="11.5">Iron {nutrition.perServing.ironMg}mg · Potassium {nutrition.perServing.potassiumMg}mg</text>
                  <text x="396" y="438" fontSize="11.5" textAnchor="end">{nutrition.dvPercent.iron}% · {nutrition.dvPercent.potassium}%</text>
                  <line x1="22" y1="446" x2="398" y2="446" stroke="#111111" strokeWidth="1.5" />
                  {wrapLines(`INGREDIENTS: ${ingredientStatementEn}`, 58).slice(0, 2).map((line, i) => (
                    <text key={i} x="24" y={463 + i * 14} fontSize="10.5">{line}</text>
                  ))}
                  <text x="24" y="495" fontSize="11" fontWeight="800">
                    {nutrition.detectedAllergens.usBig9.length > 0
                      ? `CONTAINS: ${nutrition.detectedAllergens.usBig9.join(", ").toUpperCase()}.`
                      : "CONTAINS: No US Big-9 major allergens."}
                  </text>
                  <text x="24" y="516" fontSize="10" fill="#444444">{brandLine} · {netWeightText} · {batchCode}</text>
                </g>
              )}

              {/* FOOD: EU LMIV 1169/2011 (11-Language Localized Table) */}
              {category === "food" && jurisdiction === "eu" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="24" y="38" fontSize="18" fontWeight="800">{productName.slice(0, 34)}</text>
                  <text x="24" y="56" fontSize="12" fill="#444444">{brandLine} · {netWeightText}</text>
                  <rect x="22" y="68" width="376" height="28" fill="#1f1d1a" />
                  <text x="30" y="86" fontSize="12" fontWeight="800" fill="#ffffff">{euDict.header}</text>
                  <text x="285" y="86" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="end">{euDict.per100}</text>
                  <text x="390" y="86" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="end">{euDict.perServ(servingSizeG)}</text>
                  {[
                    [euDict.energy, `${nutrition.per100g.kj} kJ / ${nutrition.per100g.kcal} kcal`, `${nutrition.perServing.kj} kJ / ${nutrition.perServing.kcal} kcal`, true],
                    [euDict.fat, `${nutrition.per100g.fatG} g`, `${nutrition.perServing.fatG} g`, true],
                    [euDict.satFat, `${nutrition.per100g.satFatG} g`, `${nutrition.perServing.satFatG} g`, false],
                    [euDict.carbs, `${nutrition.per100g.carbsG} g`, `${nutrition.perServing.carbsG} g`, true],
                    [euDict.sugars, `${nutrition.per100g.sugarsG} g`, `${nutrition.perServing.sugarsG} g`, false],
                    [euDict.fiber, `${nutrition.per100g.fiberG} g`, `${nutrition.perServing.fiberG} g`, false],
                    [euDict.protein, `${nutrition.per100g.proteinG} g`, `${nutrition.perServing.proteinG} g`, true],
                    [euDict.salt, `${nutrition.per100g.saltG} g`, `${nutrition.perServing.saltG} g`, true],
                  ].map(([lbl, p100, pServ, bold], idx) => {
                    const y = 118 + idx * 30;
                    return (
                      <g key={String(lbl)}>
                        <line x1="22" y1={y + 8} x2="398" y2={y + 8} stroke="#cccccc" strokeWidth="1" />
                        <text x="26" y={y} fontSize="12" fontWeight={bold ? "800" : "400"}>{String(lbl)}</text>
                        <text x="285" y={y} fontSize="11.5" fontWeight={bold ? "700" : "400"} textAnchor="end">{String(p100)}</text>
                        <text x="390" y={y} fontSize="11.5" textAnchor="end">{String(pServ)}</text>
                      </g>
                    );
                  })}
                  <text x="24" y="376" fontSize="11.5" fontWeight="800">{euDict.ingredients}</text>
                  {wrapLines(ingredientStatementEn, 56).slice(0, 4).map((line, i) => (
                    <text key={i} x="24" y={396 + i * 16} fontSize="11.5">{line}</text>
                  ))}
                  <rect x="24" y="466" width="372" height="28" rx="4" fill="#f5f0e6" stroke="#c7bba7" />
                  <text x="32" y="484" fontSize="11" fontWeight="800">
                    {euDict.allergenLabel}: {nutrition.detectedAllergens.eu14.join(", ") || euDict.noneWord}
                  </text>
                  <text x="24" y="514" fontSize="10.5" fill="#444444">{euDict.regFooter} · {batchCode}</text>
                </g>
              )}

              {/* FOOD: JAPAN 食品表示法 */}
              {category === "food" && jurisdiction === "jp" && (
                <g fontFamily="Hiragino Sans, Noto Sans JP, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <rect x="22" y="20" width="376" height="30" fill="#111111" />
                  <text x="210" y="40" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
                    食品表示法 一括表示・栄養成分表示
                  </text>
                  {[
                    ["名称", productName.slice(0, 24)],
                    ["原材料名", ingredientStatementJa.slice(0, 44)],
                    ["内容量", netWeightText.slice(0, 24)],
                    ["製造・ロット", `${brandLine} / ${batchCode}`.slice(0, 32)],
                  ].map(([k, v], i) => {
                    const y = 76 + i * 32;
                    const isLongCjk = k === "原材料名" && v.length > 22;
                    return (
                      <g key={k}>
                        <line x1="22" y1={y + 10} x2="398" y2={y + 10} stroke="#111111" strokeWidth="1" />
                        <line x1="115" y1={y - 22} x2="115" y2={y + 10} stroke="#111111" strokeWidth="1" />
                        <text x="28" y={y} fontSize="12" fontWeight="700">{k}</text>
                        {isLongCjk ? (
                          <text x="124" y={y - 7} fontSize="10">
                            <tspan x="124" dy="0">{v.slice(0, 22)}</tspan>
                            <tspan x="124" dy="12">{v.slice(22, 44)}</tspan>
                          </text>
                        ) : (
                          <text x="124" y={y} fontSize="11">{v}</text>
                        )}
                      </g>
                    );
                  })}
                  <text x="24" y="220" fontSize="13" fontWeight="800">
                    栄養成分表示（100g当たり / {servingSizeLabel}）推定値
                  </text>
                  <rect x="22" y="228" width="376" height="170" fill="none" stroke="#111111" strokeWidth="1.5" />
                  {[
                    ["熱量 (Energy)", `${nutrition.per100g.kcal} kcal`, `${nutrition.perServing.kcal} kcal`],
                    ["たんぱく質 (Protein)", `${nutrition.per100g.proteinG} g`, `${nutrition.perServing.proteinG} g`],
                    ["脂質 (Fat)", `${nutrition.per100g.fatG} g`, `${nutrition.perServing.fatG} g`],
                    ["炭水化物 (Carbs)", `${nutrition.per100g.carbsG} g`, `${nutrition.perServing.carbsG} g`],
                    ["食塩相当量 (Na×2.54)", `${nutrition.per100g.jpSaltG} g`, `${nutrition.perServing.jpSaltG} g`],
                  ].map(([k, p100, pServ], i) => {
                    const y = 254 + i * 33;
                    return (
                      <g key={k}>
                        {i > 0 && <line x1="22" y1={y - 22} x2="398" y2={y - 22} stroke="#111111" strokeWidth="0.8" />}
                        <text x="30" y={y} fontSize="12.5" fontWeight="700">{k}</text>
                        <text x="275" y={y} fontSize="12.5" textAnchor="end">{p100}</text>
                        <text x="388" y={y} fontSize="12.5" fontWeight="700" textAnchor="end">{pServ}</text>
                      </g>
                    );
                  })}
                  <text x="24" y="424" fontSize="12" fontWeight="800">
                    特定原材料（義務8品目）: {nutrition.detectedAllergens.jpMandatory8.join("・") || "なし"}
                  </text>
                  <text x="24" y="448" fontSize="11.5">
                    特定原材料に準ずるもの（推奨20品目）: {nutrition.detectedAllergens.jpRecommended20.join("・") || "なし"}
                  </text>
                  <text x="24" y="512" fontSize="10" fill="#555555">参照データベース: MEXT日本食品標準成分表 / USDA / BLS 4.0</text>
                </g>
              )}

              {/* FOOD: UK TRAFFIC LIGHT */}
              {category === "food" && jurisdiction === "uk" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="24" y="38" fontSize="17" fontWeight="800">{productName.slice(0, 34)}</text>
                  <text x="24" y="56" fontSize="11.5" fill="#444444">Each {servingSizeG}g portion contains (UK FSA Traffic Light):</text>
                  {[
                    { label: "Energy", val: `${nutrition.perServing.kcal}kcal`, sub: `${nutrition.perServing.kj}kJ`, ri: `${Math.round((nutrition.perServing.kcal / 2000) * 100)}%`, color: "#4b5563" },
                    { label: "Fat", val: `${nutrition.perServing.fatG}g`, sub: "100g: " + nutrition.per100g.fatG + "g", ri: `${Math.round((nutrition.perServing.fatG / 70) * 100)}%`, color: tlColor(nutrition.per100g.fatG, 3, 17.5) },
                    { label: "Saturates", val: `${nutrition.perServing.satFatG}g`, sub: "100g: " + nutrition.per100g.satFatG + "g", ri: `${Math.round((nutrition.perServing.satFatG / 20) * 100)}%`, color: tlColor(nutrition.per100g.satFatG, 1.5, 5) },
                    { label: "Sugars", val: `${nutrition.perServing.sugarsG}g`, sub: "100g: " + nutrition.per100g.sugarsG + "g", ri: `${Math.round((nutrition.perServing.sugarsG / 90) * 100)}%`, color: tlColor(nutrition.per100g.sugarsG, 5, 22.5) },
                    { label: "Salt", val: `${nutrition.perServing.saltG}g`, sub: "100g: " + nutrition.per100g.saltG + "g", ri: `${Math.round((nutrition.perServing.saltG / 6) * 100)}%`, color: tlColor(nutrition.per100g.saltG, 0.3, 1.5) },
                  ].map((b, i) => {
                    const x = 22 + i * 76;
                    return (
                      <g key={b.label}>
                        <rect x={x} y="68" width="70" height="104" rx="10" fill={b.color} />
                        <text x={x + 35} y="88" fontSize="11" fontWeight="800" fill="#ffffff" textAnchor="middle">{b.label}</text>
                        <rect x={x + 4} y="96" width="62" height="44" rx="6" fill="#ffffff" />
                        <text x={x + 35} y="116" fontSize="13" fontWeight="900" fill="#111111" textAnchor="middle">{b.val}</text>
                        <text x={x + 35} y="132" fontSize="8.5" fill="#444444" textAnchor="middle">{b.sub}</text>
                        <text x={x + 35} y="160" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="middle">{b.ri} RI</text>
                      </g>
                    );
                  })}
                  <text x="24" y="204" fontSize="12.5" fontWeight="800">Typical Values per 100g</text>
                  <text x="24" y="226" fontSize="12">Energy: {nutrition.per100g.kj} kJ / {nutrition.per100g.kcal} kcal · Protein: {nutrition.per100g.proteinG}g</text>
                  <text x="24" y="246" fontSize="12">Fat: {nutrition.per100g.fatG}g (Saturates: {nutrition.per100g.satFatG}g) · Carbs: {nutrition.per100g.carbsG}g (Sugars: {nutrition.per100g.sugarsG}g)</text>
                  <text x="24" y="266" fontSize="12">Fibre: {nutrition.per100g.fiberG}g · Salt: {nutrition.per100g.saltG}g</text>
                  <line x1="22" y1="284" x2="398" y2="284" stroke="#111111" strokeWidth="1.5" />
                  <text x="24" y="308" fontSize="12.5" fontWeight="800">Natasha&apos;s Law Ingredients (Allergens in CAPS):</text>
                  {wrapLines(ingredientStatementEn, 54).slice(0, 5).map((line, i) => (
                    <text key={i} x="24" y={330 + i * 18} fontSize="11.5">{line}</text>
                  ))}
                  <text x="24" y="454" fontSize="11.5" fontWeight="800">
                    ALLERGY ADVICE: Contains {nutrition.detectedAllergens.eu14.join(", ") || "no UK 14 allergens"}.
                  </text>
                  <text x="24" y="510" fontSize="10.5" fill="#444444">{brandLine} · {netWeightText} · {batchCode}</text>
                </g>
              )}

              {/* FOOD: CANADA BILINGUAL */}
              {category === "food" && jurisdiction === "ca" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="24" y="38" fontSize="22" fontWeight="900">Nutrition Facts</text>
                  <text x="24" y="60" fontSize="20" fontWeight="900">Valeur nutritive</text>
                  <text x="24" y="80" fontSize="11.5">Per {servingSizeLabel}</text>
                  <rect x="22" y="88" width="376" height="8" fill="#111111" />
                  <text x="24" y="114" fontSize="20" fontWeight="900">Calories {nutrition.perServing.kcal}</text>
                  <text x="396" y="114" fontSize="11" fontWeight="800" textAnchor="end">% Daily Value / % valeur quotidienne*</text>
                  {[
                    ["Fat / Lipides", `${nutrition.perServing.fatG} g`, `${nutrition.dvPercent.fat} %`],
                    ["Saturated / saturés", `${nutrition.perServing.satFatG} g`, `${nutrition.dvPercent.satFat} %`],
                    ["Carbohydrate / Glucides", `${nutrition.perServing.carbsG} g`, ""],
                    ["Fibre / Fibres", `${nutrition.perServing.fiberG} g`, `${nutrition.dvPercent.fiber} %`],
                    ["Sugars / Sucres", `${nutrition.perServing.sugarsG} g`, `${Math.round((nutrition.perServing.sugarsG / 100) * 100)} %`],
                    ["Protein / Protéines", `${nutrition.perServing.proteinG} g`, ""],
                    ["Sodium", `${nutrition.perServing.sodiumMg} mg`, `${nutrition.dvPercent.sodium} %`],
                    ["Potassium", `${nutrition.perServing.potassiumMg} mg`, `${nutrition.dvPercent.potassium} %`],
                    ["Calcium", `${nutrition.perServing.calciumMg} mg`, `${nutrition.dvPercent.calcium} %`],
                    ["Iron / Fer", `${nutrition.perServing.ironMg} mg`, `${nutrition.dvPercent.iron} %`],
                  ].map(([lbl, val, dv], i) => {
                    const y = 140 + i * 24;
                    return (
                      <g key={String(lbl)}>
                        <line x1="22" y1={y - 16} x2="398" y2={y - 16} stroke="#111111" strokeWidth="0.8" />
                        <text x="24" y={y} fontSize="12" fontWeight="700">{lbl} <tspan fontWeight="400">{val}</tspan></text>
                        <text x="396" y={y} fontSize="12" fontWeight="800" textAnchor="end">{dv}</text>
                      </g>
                    );
                  })}
                  <rect x="22" y="372" width="376" height="5" fill="#111111" />
                  {wrapLines(`Ingredients / Ingrédients: ${ingredientStatementEn}`, 56).slice(0, 3).map((line, i) => (
                    <text key={i} x="24" y={396 + i * 15} fontSize="10.5">{line}</text>
                  ))}
                  <text x="24" y="456" fontSize="11" fontWeight="800">
                    Contains / Contient: {nutrition.detectedAllergens.usBig9.join(", ") || "None / Aucun"}
                  </text>
                  <text x="24" y="512" fontSize="10.5" fill="#444444">{brandLine} · {netWeightText} · {batchCode}</text>
                </g>
              )}

              {/* CANDLE: ASTM F2417 */}
              {category === "candle" && jurisdiction === "astm" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2.5" />
                  <rect x="14" y="12" width="392" height="68" rx="6" fill="#1f1d1a" />
                  <polygon points="48,26 68,62 28,62" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                  <text x="48" y="56" fontSize="22" fontWeight="900" fill="#111111" textAnchor="middle">!</text>
                  <text x="84" y="54" fontSize="28" fontWeight="900" fill="#ffffff" letterSpacing="2">WARNING</text>
                  <text x="24" y="108" fontSize="16" fontWeight="800">{productName}</text>
                  <text x="24" y="130" fontSize="12.5" fill="#444444">{candleWaxType} · {candleBurnHours}</text>
                  <line x1="24" y1="146" x2="396" y2="146" stroke="#111111" strokeWidth="1.5" />
                  <text x="24" y="172" fontSize="13" fontWeight="800">TO PREVENT FIRE AND SERIOUS INJURY:</text>
                  {clpStatementsText
                    .split("\n")
                    .filter(Boolean)
                    .slice(0, 6)
                    .map((st, idx) => (
                      <g key={idx}>
                        <circle cx="30" cy={202 + idx * 36} r="3.5" fill="#b45309" />
                        {wrapLines(st, 48).slice(0, 2).map((ln, li) => (
                          <text key={li} x="42" y={206 + idx * 36 + li * 15} fontSize="12.5">{ln}</text>
                        ))}
                      </g>
                    ))}
                  <line x1="24" y1="448" x2="396" y2="448" stroke="#111111" strokeWidth="1.5" />
                  <text x="24" y="476" fontSize="13" fontWeight="800">{brandLine}</text>
                  <text x="24" y="498" fontSize="12">{netWeightText} · {batchCode}</text>
                  <text x="396" y="498" fontSize="11" fill="#555555" textAnchor="end">ASTM F2417 Standard</text>
                </g>
              )}

              {/* CANDLE: EU CLP 1272/2008 */}
              {category === "candle" && jurisdiction === "clp" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" rx="6" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="24" y="42" fontSize="17" fontWeight="900">{productName.slice(0, 34)}</text>
                  <text x="24" y="62" fontSize="12" fill="#444444">{candleWaxType}</text>
                  <text x="24" y="82" fontSize="12" fontWeight="700">{candleBurnHours}</text>
                  <rect x="24" y="96" width="372" height="34" rx="4" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
                  <text x="36" y="119" fontSize="18" fontWeight="900" fill="#b91c1c">{clpSignalWord}</text>
                  <text x="386" y="118" fontSize="11.5" fontWeight="800" fill="#111111" textAnchor="end">UFI: {clpUfiCode}</text>

                  {/* Red-bordered GHS Diamonds */}
                  <g transform="translate(0, 148)">
                    {clpHazards.map((hz, i) => {
                      const cx = 86 + i * 115;
                      const cy = 44;
                      return (
                        <g key={hz}>
                          <polygon
                            points={`${cx},${cy - 38} ${cx + 38},${cy} ${cx},${cy + 38} ${cx - 38},${cy}`}
                            fill="#ffffff"
                            stroke="#dc2626"
                            strokeWidth="6"
                          />
                          {hz === "irritant" && (
                            <text x={cx} y={cy + 14} fontSize="38" fontWeight="900" textAnchor="middle" fill="#111111">!</text>
                          )}
                          {hz === "flammable" && (
                            <path
                              d={`M${cx} ${cy - 18} C${cx + 12} ${cy - 2} ${cx + 14} ${cy + 12} ${cx} ${cy + 18} C${cx - 14} ${cy + 12} ${cx - 12} ${cy - 2} ${cx} ${cy - 18} Z`}
                              fill="#111111"
                            />
                          )}
                          {hz === "environment" && (
                            <g stroke="#111111" strokeWidth="2.5" fill="none">
                              <line x1={cx - 12} y1={cy + 12} x2={cx + 14} y2={cy + 12} />
                              <line x1={cx - 6} y1={cy + 12} x2={cx - 6} y2={cy - 12} />
                              <line x1={cx - 6} y1={cy - 4} x2={cx - 16} y2={cy - 12} />
                              <line x1={cx - 6} y1={cy - 2} x2={cx + 4} y2={cy - 10} />
                              <ellipse cx={cx + 10} cy={cy + 4} rx="8" ry="4" fill="#111111" />
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <line x1="24" y1="248" x2="396" y2="248" stroke="#111111" strokeWidth="1" />
                  {clpStatementsText
                    .split("\n")
                    .filter(Boolean)
                    .slice(0, 6)
                    .map((st, idx) => (
                      <g key={idx}>
                        {wrapLines(st, 52).slice(0, 2).map((ln, li) => (
                          <text key={li} x="24" y={272 + idx * 32 + li * 14} fontSize="11.5">{ln}</text>
                        ))}
                      </g>
                    ))}
                  <line x1="24" y1="468" x2="396" y2="468" stroke="#111111" strokeWidth="1" />
                  <text x="24" y="492" fontSize="12" fontWeight="800">{brandLine} · {netWeightText}</text>
                  <text x="24" y="512" fontSize="10.5" fill="#444444">EC Regulation 1272/2008 (CLP) · {batchCode}</text>
                </g>
              )}

              {/* COSMETICS & SOAP INCI */}
              {category === "cosmetics" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <rect x="24" y="24" width="372" height="6" fill="#3f6212" />
                  <text x="24" y="58" fontSize="20" fontWeight="900">{productName.slice(0, 30)}</text>
                  <text x="24" y="80" fontSize="13" fontWeight="700" fill="#57524b">{brandLine}</text>
                  <line x1="24" y1="96" x2="396" y2="96" stroke="#111111" strokeWidth="1" />
                  <text x="24" y="120" fontSize="12.5" fontWeight="800">INGREDIENTS (INCI):</text>
                  {wrapLines(inciText, 50).slice(0, 8).map((line, i) => (
                    <text key={i} x="24" y={142 + i * 19} fontSize="12.5">{line}</text>
                  ))}
                  <line x1="24" y1="308" x2="396" y2="308" stroke="#111111" strokeWidth="1" />
                  <text x="24" y="332" fontSize="12" fontWeight="800">DIRECTIONS:</text>
                  {wrapLines(cosmeticDirections, 54).slice(0, 3).map((line, i) => (
                    <text key={i} x="24" y={352 + i * 17} fontSize="11.5">{line}</text>
                  ))}
                  <text x="24" y="410" fontSize="10.5" fill="#555555">*Naturally occurring in essential oils.</text>

                  {/* PAO Open Jar SVG Icon */}
                  <g transform="translate(316, 422)">
                    <path d="M10 18 L54 18 L50 58 L14 58 Z" fill="none" stroke="#111111" strokeWidth="2.5" />
                    <path d="M10 18 L50 4 L54 11 L16 21" fill="none" stroke="#111111" strokeWidth="2.5" />
                    <text x="32" y="44" fontSize="14" fontWeight="900" textAnchor="middle">{paoMonths}M</text>
                  </g>

                  <text x="24" y="458" fontSize="15" fontWeight="900">{netWeightText}</text>
                  <text x="24" y="482" fontSize="12" fontWeight="700">{batchCode}</text>
                  <text x="24" y="508" fontSize="10.5" fill="#444444">EU Reg. 1223/2009 · FDA Cosmetic INCI Compliant</text>
                </g>
              )}

              {/* GARMENT CARE ISO 3758 */}
              {category === "garment" && (
                <g fontFamily="Helvetica, Arial, sans-serif" fill="#111111">
                  <rect x="14" y="12" width="392" height="516" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <text x="210" y="54" fontSize="19" fontWeight="900" textAnchor="middle">{brandLine.toUpperCase()}</text>
                  <text x="210" y="78" fontSize="14" fontWeight="700" textAnchor="middle" fill="#444444">{productName}</text>
                  <line x1="40" y1="96" x2="380" y2="96" stroke="#111111" strokeWidth="1.5" />
                  <text x="210" y="128" fontSize="13" fontWeight="800" textAnchor="middle">FIBER COMPOSITION</text>
                  <text x="210" y="154" fontSize="15" textAnchor="middle">{fiberComposition}</text>
                  <text x="210" y="182" fontSize="13" fontWeight="700" textAnchor="middle">{countryOfOrigin.toUpperCase()}</text>
                  <line x1="40" y1="204" x2="380" y2="204" stroke="#111111" strokeWidth="1.5" />
                  <text x="210" y="232" fontSize="12.5" fontWeight="800" textAnchor="middle">ISO 3758 CARE SYMBOLS</text>

                  {/* 5 Vector ISO 3758 Icons */}
                  <g transform="translate(36, 252)" stroke="#111111" strokeWidth="2.6" fill="none">
                    {/* 1. Wash Tub */}
                    <g transform="translate(0, 0)">
                      <path d="M4 14 L12 48 L48 48 L56 14" />
                      <path d="M8 22 Q20 16 30 22 T52 22" />
                      {washTemp !== "hand" && washTemp !== "no_wash" && (
                        <text x="30" y="41" fontSize="14" fontWeight="800" fill="#111111" stroke="none" textAnchor="middle">{washTemp}°</text>
                      )}
                      {washTemp === "hand" && (
                        <text x="30" y="40" fontSize="10" fontWeight="800" fill="#111111" stroke="none" textAnchor="middle">HAND</text>
                      )}
                      {washTemp === "no_wash" && (
                        <>
                          <line x1="8" y1="10" x2="52" y2="52" />
                          <line x1="52" y1="10" x2="8" y2="52" />
                        </>
                      )}
                    </g>
                    {/* 2. Bleach Triangle */}
                    <g transform="translate(72, 0)">
                      <polygon points="30,10 54,48 6,48" />
                      {bleachRule === "non_chlorine" && (
                        <>
                          <line x1="22" y1="48" x2="38" y2="24" />
                          <line x1="34" y1="48" x2="46" y2="30" />
                        </>
                      )}
                      {bleachRule === "no_bleach" && (
                        <>
                          <line x1="8" y1="12" x2="52" y2="52" />
                          <line x1="52" y1="12" x2="8" y2="52" />
                        </>
                      )}
                    </g>
                    {/* 3. Tumble Dry Square */}
                    <g transform="translate(144, 0)">
                      <rect x="8" y="10" width="44" height="38" />
                      <circle cx="30" cy="29" r="14" />
                      {tumbleDryRule === "low" && <circle cx="30" cy="29" r="2.5" fill="#111111" />}
                      {tumbleDryRule === "normal" && (
                        <>
                          <circle cx="25" cy="29" r="2.5" fill="#111111" />
                          <circle cx="35" cy="29" r="2.5" fill="#111111" />
                        </>
                      )}
                      {tumbleDryRule === "no_tumble" && (
                        <>
                          <line x1="6" y1="8" x2="54" y2="50" />
                          <line x1="54" y1="8" x2="6" y2="50" />
                        </>
                      )}
                    </g>
                    {/* 4. Iron */}
                    <g transform="translate(216, 0)">
                      <path d="M10 46 L52 46 L48 26 L22 26 C12 26 10 36 10 46 Z" />
                      <path d="M22 26 L26 16 L46 16" />
                      {ironRule === "low" && <circle cx="32" cy="37" r="2.5" fill="#111111" />}
                      {ironRule === "medium" && (
                        <>
                          <circle cx="27" cy="37" r="2.5" fill="#111111" />
                          <circle cx="37" cy="37" r="2.5" fill="#111111" />
                        </>
                      )}
                      {ironRule === "high" && (
                        <>
                          <circle cx="23" cy="37" r="2.2" fill="#111111" />
                          <circle cx="32" cy="37" r="2.2" fill="#111111" />
                          <circle cx="41" cy="37" r="2.2" fill="#111111" />
                        </>
                      )}
                      {ironRule === "no_iron" && (
                        <>
                          <line x1="8" y1="12" x2="52" y2="50" />
                          <line x1="52" y1="12" x2="8" y2="50" />
                        </>
                      )}
                    </g>
                    {/* 5. Dry Clean Circle */}
                    <g transform="translate(288, 0)">
                      <circle cx="30" cy="29" r="19" />
                      {dryCleanRule === "any" && (
                        <text x="30" y="35" fontSize="16" fontWeight="800" fill="#111111" stroke="none" textAnchor="middle">P</text>
                      )}
                      {dryCleanRule === "no_dry_clean" && (
                        <>
                          <line x1="8" y1="10" x2="52" y2="48" />
                          <line x1="52" y1="10" x2="8" y2="48" />
                        </>
                      )}
                    </g>
                  </g>

                  <text x="210" y="346" fontSize="12" textAnchor="middle" fill="#444444">
                    Wash: {washTemp === "hand" ? "Hand Wash" : washTemp === "no_wash" ? "Do Not Wash" : `${washTemp}°C`} · Bleach: {bleachRule.replace("_", " ")} · Dry: {tumbleDryRule.replace("_", " ")}
                  </text>
                  <line x1="40" y1="382" x2="380" y2="382" stroke="#111111" strokeWidth="1" />
                  <text x="210" y="422" fontSize="13" fontWeight="800" textAnchor="middle">{netWeightText}</text>
                  <text x="210" y="446" fontSize="12" textAnchor="middle">{batchCode}</text>
                  <text x="210" y="502" fontSize="10.5" fill="#555555" textAnchor="middle">ISO 3758:2023 Textile Care Standard</text>
                </g>
              )}

              {/* Draft Watermark (removed automatically when unlocked with 1 credit) */}
              {showWatermark && (
                <g opacity="0.16" transform="rotate(-30 210 270)">
                  <text
                    x="210"
                    y="270"
                    fontSize="30"
                    fontWeight="900"
                    fill="#b45309"
                    textAnchor="middle"
                    letterSpacing="2"
                  >
                    LABELSHELF DRAFT
                  </text>
                </g>
              )}
            </svg>

            {showWatermark && (
              <span className="ls-watermark-tag">
                Draft Proof · 1 credit removes watermark for 300 DPI PDF &amp; SVG
              </span>
            )}
          </div>

          {/* Sheet Imposition Selector */}
          <div className="ls-card" style={{ padding: 14 }}>
            <label className="ls-label" htmlFor="ls-sheet-select">
              300 DPI Print Sheet Imposition (Avery / A-One / Single)
            </label>
            <select
              id="ls-sheet-select"
              className="ls-select"
              value={sheetTemplate}
              onChange={(e) => setSheetTemplate(e.target.value as SheetTemplateId)}
            >
              {SHEET_TEMPLATES.map((tpl) => (
                <option key={tpl.id} value={tpl.id}>
                  {tpl.name} — {tpl.dimensionsLabel} ({tpl.region})
                </option>
              ))}
            </select>

            <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 14, cursor: "pointer", minHeight: 36 }}>
              <input
                type="checkbox"
                checked={showCutGuides}
                onChange={(e) => setShowCutGuides(e.target.checked)}
                style={{ width: 18, height: 18 }}
              />
              <span>{chromeUi?.cutGuides || "Draw faint cut guides (for uncut full-sheet sticker paper)"}</span>
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8, marginTop: 12 }}>
              <button
                type="button"
                className="ls-btn ls-btn-primary ls-cta-hero"
                disabled={busy}
                onClick={() => handleExportPdf(true)}
              >
                <Lock size={15} aria-hidden="true" />
                <span>
                  {isUnlocked
                    ? chromeUi?.downloadCta || "Download Clean 300 DPI Sheet PDF"
                    : chromeUi?.unlockCta || "Unlock Clean 300 DPI Sheet PDF (1 Credit)"}
                </span>
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <button
                  type="button"
                  className="ls-btn ls-btn-olive"
                  disabled={busy}
                  onClick={handleExportSvg}
                >
                  {chromeUi?.svgCta || "Vector SVG (1 Credit)"}
                </button>
                <button
                  type="button"
                  className="ls-btn ls-btn-outline"
                  disabled={busy}
                  onClick={() => handleExportPdf(false)}
                >
                  {chromeUi?.freeDraftCta || "Free Draft PDF"}
                </button>
              </div>

              <button
                type="button"
                className="ls-quiet-link"
                disabled={busy}
                onClick={handleSaveRecipe}
              >
                {chromeUi?.saveCloudCta || "Save Editable Formula to Cloud Library"}
              </button>
            </div>

            {statusMsg && (
              <div
                className={`ls-notice ${
                  statusMsg.type === "ok" ? "ls-notice-ok" : statusMsg.type === "err" ? "ls-notice-err" : ""
                }`}
                style={{ marginTop: 10 }}
              >
                <span>{statusMsg.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        deliverableLabel={paywallLabel}
        previewSummary={{
          badge: `${jurisdiction.toUpperCase()} · 300 DPI ${sheetTemplate.toUpperCase()}`,
          headline: `${productName || "Compliance Label"}${brandLine ? ` — ${brandLine}` : ""}`,
          lines: [
            `Category: ${category.toUpperCase()} · Net Weight: ${netWeightText || "Configured"}`,
            `Sheet Spec: ${sheetTemplate} · Commercial Retail Print License`,
            "✓ Unwatermarked 300 DPI PDF Sheet + Crisp Vector SVG",
          ],
          watermarkText: "WATERMARK REMOVED ON UNLOCK",
        }}
        onFallbackDraft={() => void handleExportPdf(false)}
        fallbackDraftLabel="Download Free Watermarked Sample PDF First"
      />
    </section>
  );
}
