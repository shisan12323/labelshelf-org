"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, FileText, ShieldCheck, SlidersHorizontal, Sparkles, Upload } from "lucide-react";
import { PaywallModal } from "@/components/PaywallModal";
import { loadDraftState, saveDraftState, trackFunnelEvent } from "@/lib/tracking";
import { renderCode128SvgGroup } from "@/lib/code128";
import { DEDICATED_COMPLIANCE_SLUGS } from "@/lib/dedicated-compliance-slugs";
import { renderDppQrGroupSvg } from "@/lib/dpp-qr";
import { buildImposedLabelPdf, type SheetTemplateId } from "@/lib/pdf-sheet";

export { DEDICATED_COMPLIANCE_SLUGS };

function escXml(s: string): string {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapSvgText(input: string, maxChars: number, maxLines: number): string[] {
  const words = String(input || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else if (!current) {
      lines.push(w.slice(0, maxChars));
      current = w.slice(maxChars);
    } else {
      lines.push(current);
      if (lines.length >= maxLines - 1) {
        current = w;
        break;
      }
      current = w;
    }
  }
  if (current) {
    if (lines.length >= maxLines) {
      lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, Math.max(0, maxChars - 1))}…`;
    } else {
      lines.push(current);
    }
  }
  const usedWords = lines.join(" ").split(/\s+/).length;
  if (usedWords < words.length && lines.length === maxLines) {
    const remaining = [lines[maxLines - 1], ...words.slice(usedWords)].join(" ");
    lines[maxLines - 1] = remaining.length > maxChars ? `${remaining.slice(0, maxChars - 1).trimEnd()}…` : remaining;
  }
  return lines.slice(0, maxLines);
}

function downloadBlob(data: BlobPart, filename: string, mime: string) {
  const blob = new Blob([data], { type: mime });
  const u = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = u;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1200);
}

function downloadSvg(svg: string, filename: string) {
  downloadBlob(svg, filename, "image/svg+xml;charset=utf-8");
}

function addWatermarkToSvg(svg: string): string {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  const w = vb ? Number(vb[1]) : 640;
  const h = vb ? Number(vb[2]) : 300;
  const fs = Math.max(22, Math.round(w * 0.068));
  const overlay = `<g opacity="0.26" pointer-events="none" transform="rotate(-22 ${w / 2} ${h / 2})">` +
    `<text x="${w / 2}" y="${h / 2}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fs}" font-weight="900" fill="#dc2626">LABELSHELF DRAFT</text>` +
    `</g>`;
  return svg.replace("</svg>", `${overlay}</svg>`);
}


async function svgToPngBytes(svg: string, targetWidth: number, targetHeight: number): Promise<Uint8Array> {
  const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("SVG render failed"));
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const dataUrl = canvas.toDataURL("image/png");
    const bin = atob(dataUrl.split(",")[1] || "");
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function downloadSvgAsPdf(
  svg: string,
  w: number,
  h: number,
  templateId: SheetTemplateId,
  filename: string,
  title: string
) {
  const pngBytes = await svgToPngBytes(svg, w * 2, h * 2);
  const pdfBytes = await buildImposedLabelPdf({
    pngBytes,
    templateId,
    showCutGuides: templateId !== "single",
    title,
  });
  downloadBlob(pdfBytes.buffer as ArrayBuffer, filename, "application/pdf");
}

/** Authentic OSHA / UN GHS vector pictograms inside official red-bordered diamond */
function renderGhsDiamondSvg(type: "flammable" | "irritant" | "corrosive", cx: number, cy: number): string {
  const diamond = `<polygon points="${cx},${cy - 34} ${cx + 34},${cy} ${cx},${cy + 34} ${cx - 34},${cy}" fill="#ffffff" stroke="#dc2626" stroke-width="5" stroke-linejoin="miter"/>`;
  if (type === "flammable") {
    // Official GHS02 Flame silhouette + base line
    return (
      diamond +
      `<g transform="translate(${cx - 18},${cy - 20}) scale(0.9)">` +
      `<path d="M20 3 C23 9 27 12 27 19 C27 25 23 29 19 30 C21 26 20 22 18 20 C17 23 15 25 16 29 C11 28 9 23 10 18 C11 13 15 10 15 5 C17 7 18 10 18 13 C20 10 20 6 20 3 Z" fill="#0f172a"/>` +
      `<rect x="8" y="32" width="24" height="3" fill="#0f172a"/>` +
      `</g>`
    );
  }
  if (type === "corrosive") {
    // Official GHS05 Corrosion pictogram (two test tubes dripping onto metal bar & hand)
    return (
      diamond +
      `<g transform="translate(${cx - 22},${cy - 18}) scale(0.88)">` +
      `<rect x="6" y="4" width="13" height="5" rx="1" transform="rotate(-28 6 4)" fill="#0f172a"/>` +
      `<rect x="31" y="0" width="13" height="5" rx="1" transform="rotate(28 31 0)" fill="#0f172a"/>` +
      `<circle cx="15" cy="14" r="1.8" fill="#0f172a"/><circle cx="15" cy="20" r="1.8" fill="#0f172a"/>` +
      `<circle cx="33" cy="14" r="1.8" fill="#0f172a"/><circle cx="33" cy="20" r="1.8" fill="#0f172a"/>` +
      `<path d="M5 27 H21 V32 H16 L15 29 L14 32 H5 Z" fill="#0f172a"/>` +
      `<path d="M26 27 H40 C42 27 43 29 41 31 H36 L34 29 L32 32 H26 Z" fill="#0f172a"/>` +
      `</g>`
    );
  }
  // Official GHS07 Exclamation Mark vector path
  return (
    diamond +
    `<g transform="translate(${cx},${cy})">` +
    `<path d="M-3.5 -17 H3.5 L2.5 5 H-2.5 Z" fill="#0f172a"/>` +
    `<circle cx="0" cy="13" r="3.6" fill="#0f172a"/>` +
    `</g>`
  );
}

/** Authentic France AGEC Triman silhouette + 3 sorting arrows */
function renderTrimanVectorSvg(x: number, y: number): string {
  return `<g transform="translate(${x},${y})">
    <rect x="0" y="0" width="96" height="96" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
    <circle cx="30" cy="24" r="7" fill="#0f172a"/>
    <path d="M22 36 C22 33 25 32 30 32 C35 32 38 34 40 37 L48 42 L45 47 L36 42 V72 H31 V54 H29 V72 H24 V44 L17 52 L13 48 Z" fill="#0f172a"/>
    <path d="M52 24 H76 L70 18 M76 24 L70 30" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M54 44 H82 L76 38 M82 44 L76 50" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 64 H76 L70 58 M76 64 L70 70" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="48" y="88" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="11" font-weight="900">FR</text>
  </g>`;
}

/** Official EU CE twin-circle geometric mark (Decision 768/2008/EC proportions) */
function renderOfficialCeSvg(x: number, y: number): string {
  return `<g transform="translate(${x},${y})">
    <rect x="0" y="0" width="92" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <path d="M38 11 A20 20 0 1 0 38 51" fill="none" stroke="#0f172a" stroke-width="6.5"/>
    <path d="M74 11 A20 20 0 1 0 74 51" fill="none" stroke="#0f172a" stroke-width="6.5"/>
    <line x1="54" y1="31" x2="71" y2="31" stroke="#0f172a" stroke-width="6.5"/>
  </g>`;
}

/** Official UKCA geometric stacked mark */
function renderOfficialUkcaSvg(x: number, y: number): string {
  return `<g transform="translate(${x},${y})">
    <rect x="0" y="0" width="76" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="38" y="29" text-anchor="middle" fill="#0f172a" font-family="Arial Black, Arial, sans-serif" font-size="22" font-weight="900" letter-spacing="1">UK</text>
    <text x="38" y="53" text-anchor="middle" fill="#0f172a" font-family="Arial Black, Arial, sans-serif" font-size="22" font-weight="900" letter-spacing="1">CA</text>
  </g>`;
}

/** Official WEEE 2012/19/EU crossed-out wheelie bin with solid bottom bar */
function renderOfficialWeeeSvg(x: number, y: number): string {
  return `<g transform="translate(${x},${y})">
    <rect x="0" y="0" width="72" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="23" y="13" width="24" height="3" fill="#0f172a"/>
    <polygon points="25,16 45,16 42,42 28,42" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="43" cy="43" r="4" fill="#0f172a"/>
    <line x1="18" y1="15" x2="52" y2="45" stroke="#0f172a" stroke-width="3"/>
    <line x1="52" y1="15" x2="18" y2="45" stroke="#0f172a" stroke-width="3"/>
    <rect x="20" y="50" width="32" height="5" fill="#0f172a"/>
  </g>`;
}

const GPSR_WARNINGS: Record<string, { label: string; text: string }> = {
  en: { label: "English (EN)", text: "WARNING: Keep out of reach of small children. Inspect before use and follow manual." },
  de: { label: "Deutsch (DE)", text: "ACHTUNG: Außerhalb der Reichweite von Kleinkindern aufbewahren. Anleitung beachten." },
  fr: { label: "Français (FR)", text: "AVERTISSEMENT : Tenir hors de portée des jeunes enfants. Lire la notice avant utilisation." },
  es: { label: "Español (ES)", text: "ADVERTENCIA: Mantener fuera del alcance de los niños pequeños. Leer instrucciones." },
  it: { label: "Italiano (IT)", text: "AVVERTENZA: Tenere fuori dalla portata dei bambini piccoli. Leggere le istruzioni." },
  pl: { label: "Polski (PL)", text: "OSTRZEŻENIE: Przechowywać poza zasięgiem małych dzieci. Zapoznaj się z instrukcją." },
};

export function GovComplianceLabelBuilder({ slug }: { slug: string }) {
  const [busy, setBusy] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [paywallLabel, setPaywallLabel] = useState("Clean 300 DPI Compliance Label & Vector SVG");
  const [paywallFallback, setPaywallFallback] = useState<(() => void) | undefined>(undefined);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const deductComplianceCredit = async (reason: string, label: string, fallback: () => void): Promise<boolean> => {
    setBusy(true);
    setExportNotice(null);
    try {
      const res = await fetch("/api/credits/deduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ reason, referenceId: slug, cost: 1 }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; credits?: number; error?: string };
      if (!res.ok) {
        setPaywallLabel(label);
        setPaywallFallback(() => fallback);
        setPaywallOpen(true);
        return false;
      }
      window.dispatchEvent(new Event("ls-auth-updated"));
      setExportNotice(`✓ Clean 300 DPI export unlocked (1 credit used · Remaining balance: ${data.credits ?? 0}).`);
      return true;
    } catch {
      setExportNotice("Unable to verify credits right now. Please retry.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const handleGatedPdf = async (
    svg: string,
    w: number,
    h: number,
    templateId: SheetTemplateId,
    filename: string,
    title: string
  ) => {
    const fallbackDraft = () => {
      void downloadSvgAsPdf(addWatermarkToSvg(svg), w, h, templateId, filename.replace(/\.pdf$/i, "-draft.pdf"), `${title} Draft`);
      trackFunnelEvent("preview_generated", { mode: "gov-compliance-draft", slug });
    };
    const ok = await deductComplianceCredit(`gov_pdf_${slug}`, `${title} — Clean 300 DPI Print Sheet PDF`, fallbackDraft);
    if (!ok) return;
    await downloadSvgAsPdf(svg, w, h, templateId, filename, title);
  };

  const handleGatedSvg = async (svg: string, filename: string, title?: string) => {
    const fallbackDraft = () => {
      downloadSvg(addWatermarkToSvg(svg), filename.replace(/\.svg$/i, "-draft.svg"));
      trackFunnelEvent("preview_generated", { mode: "gov-compliance-svg-draft", slug });
    };
    const ok = await deductComplianceCredit(`gov_svg_${slug}`, `${title || slug} — Clean Vector SVG`, fallbackDraft);
    if (!ok) return;
    downloadSvg(svg, filename);
  };

  const handleFreeDraftPdf = (
    svg: string,
    w: number,
    h: number,
    templateId: SheetTemplateId,
    filename: string,
    title: string
  ) => {
    void downloadSvgAsPdf(
      addWatermarkToSvg(svg),
      w,
      h,
      templateId,
      filename.replace(/\.(svg|pdf)$/i, "-draft.pdf"),
      `${title} Draft`
    );
    trackFunnelEvent("preview_generated", { mode: "gov-compliance-draft", slug });
  };

  const handleFreeDraftSvg = (svg: string, filename: string) => {
    downloadSvg(addWatermarkToSvg(svg), filename.replace(/\.svg$/i, "-draft.svg"));
    trackFunnelEvent("preview_generated", { mode: "gov-compliance-svg-draft", slug });
  };

  const [auSheet, setAuSheet] = useState<SheetTemplateId>("avery-l7160");
  const [govTab, setGovTab] = useState<"direct" | "ai">("direct");
  const [govAiPrompt, setGovAiPrompt] = useState("");
  const [govAiBusy, setGovAiBusy] = useState(false);
  const [govAiMsg, setGovAiMsg] = useState<string | null>(null);
  const draftKey = `ls_gov_draft_${slug}`;
  const draftHydrated = useRef(false);

  // GPSR state
  const [gProduct, setGProduct] = useState("Smart Desk Lamp Pro — Model SL-2026");
  const [gBatch, setGBatch] = useState("BATCH: EU-2612-084 · S/N 884201");
  const [gMfg, setGMfg] = useState("Shenzhen Lumina Tech Co., Ltd. · Nanshan, Shenzhen 518000, CN");
  const [gEurp, setGEurp] = useState("EU RP: Apex Compliance GmbH · Friedrichstr. 118, 10117 Berlin, DE · epr@apex-eu.example");
  const [gLang, setGLang] = useState<string>("en");

  // OSHA GHS state
  const [oChem, setOChem] = useState("ISOPROPYL ALCOHOL 70% (IPA)");
  const [oCas, setOCas] = useState("CAS 67-63-0 · Workplace Secondary Container");
  const [oSignal, setOSignal] = useState<"DANGER" | "WARNING">("DANGER");
  const [oFlammable, setOFlammable] = useState(true);
  const [oIrritant, setOIrritant] = useState(true);
  const [oCorrosive, setOCorrosive] = useState(false);
  const [oHazard, setOHazard] = useState("H225: Highly flammable liquid & vapor. H319: Causes serious eye irritation. Keep away from sparks/open flames.");

  // France EPR Triman state
  const [tBrand, setTBrand] = useState("Maison Nordique · Packaging Stream");
  const [tIdu, setTIdu] = useState("IDU CITEO: FR248910_01ABCD");
  const [tStream, setTStream] = useState<"emballage" | "textile" | "papier">("emballage");

  // CE / UKCA Nameplate state
  const [cModel, setCModel] = useState("Model: NRD-400W · Input: 220-240V~ 50/60Hz 400W");
  const [cMfg, setCMfg] = useState("Nordic Electronics GmbH · Berlin, DE · Made in Germany");
  const [cShowCe, setCShowCe] = useState(true);
  const [cShowUkca, setCShowUkca] = useState(true);
  const [cShowWeee, setCShowWeee] = useState(true);

  // Italy CONAI state
  const [conaiBrand, setConaiBrand] = useState("RACCOLTA DIFFERENZIATA · ITALIA (D.Lgs. 116/2020)");
  const [conaiSelected, setConaiSelected] = useState<string[]>(["PAP21", "LDPE4", "GL70"]);

  // EU PPWR / ESPR DPP QR state
  const [dppCategory, setDppCategory] = useState<"battery" | "textile" | "electronics" | "packaging">("battery");
  const [dppProduct, setDppProduct] = useState("LFP-48V-100Ah Industrial Battery Pack");
  const [dppGtin, setDppGtin] = useState("04012345678901");
  const [dppSerial, setDppSerial] = useState("EU27-B004819");
  const [dppResolver, setDppResolver] = useState("https://id.gs1.org/01/04012345678901/21/EU27-B004819");
  const [dppRecycled, setDppRecycled] = useState("35% Post-Consumer Recycled · PAP 20");

  // 1) Amazon FBA FNSKU Barcode state
  const [fbaCode, setFbaCode] = useState("X003K8N9P2");
  const [fbaTitle, setFbaTitle] = useState("Organic Ceremonial Matcha Tin — 100g Sealed Pouch");
  const [fbaCondition, setFbaCondition] = useState("New");
  const [fbaExpiry, setFbaExpiry] = useState("EXP: 2027-12-31");

  // 2) Australia FSANZ NIP state
  const [auProduct, setAuProduct] = useState("Macadamia & Raw Honey Granola");
  const [auServings, setAuServings] = useState("8");
  const [auServSize, setAuServSize] = useState("45g");
  const [auEnergyKj, setAuEnergyKj] = useState("1960");
  const [auProtein, setAuProtein] = useState("10.4");
  const [auFat, setAuFat] = useState("19.8");
  const [auSatFat, setAuSatFat] = useState("3.4");
  const [auCarb, setAuCarb] = useState("58.2");
  const [auSugars, setAuSugars] = useState("16.5");
  const [auSodiumMg, setAuSodiumMg] = useState("85");
  const [auOriginPct, setAuOriginPct] = useState("85");
  const [auIngredients, setAuIngredients] = useState("Rolled Oats (55%), Australian Macadamia Nuts (18%), Raw Honey (14%), Coconut Oil, Cinnamon. CONTAINS: GLUTEN, TREE NUTS.");

  // 3) Pet Food AAFCO Guaranteed Analysis state
  const [petProduct, setPetProduct] = useState("Peanut & Oat Crunchy Dog Biscuits");
  const [petSpecies, setPetSpecies] = useState<"Dog" | "Cat">("Dog");
  const [petProtein, setPetProtein] = useState("18.5");
  const [petFat, setPetFat] = useState("11.0");
  const [petFiber, setPetFiber] = useState("4.5");
  const [petMoisture, setPetMoisture] = useState("10.0");
  const [petKcalKg, setPetKcalKg] = useState("3650");
  const [petKcalUnit, setPetKcalUnit] = useState("55");
  const [petIngredients, setPetIngredients] = useState("Whole Grain Rolled Oats, Dry Roasted Peanuts, Dehydrated Chicken Protein, Whole Dried Egg, Flaxseed, Mixed Tocopherols (Preservative).");

  // 4) FDA 21 CFR 101.36 Dietary Supplement Facts state
  const [supProduct, setSupProduct] = useState("Magnesium Glycinate + Vitamin D3 Complex");
  const [supServSize, setSupServSize] = useState("2 Vegetable Capsules");
  const [supServCount, setSupServCount] = useState("60");
  const [supRow1Name, setSupRow1Name] = useState("Vitamin D3 (as Cholecalciferol)");
  const [supRow1Amt, setSupRow1Amt] = useState("50 mcg (2000 IU)");
  const [supRow1Dv, setSupRow1Dv] = useState("250%");
  const [supRow2Name, setSupRow2Name] = useState("Magnesium (as Magnesium Bisglycinate)");
  const [supRow2Amt, setSupRow2Amt] = useState("240 mg");
  const [supRow2Dv, setSupRow2Dv] = useState("57%");
  const [supRow3Name, setSupRow3Name] = useState("Organic Ashwagandha Root Extract (5% Withanolides)");
  const [supRow3Amt, setSupRow3Amt] = useState("300 mg");
  const [supRow3Dv, setSupRow3Dv] = useState("†");
  const [supOther, setSupOther] = useState("Hypromellose (Vegetable Capsule), Organic Rice Flour, Bamboo Silica.");

  // 5) Health Canada 2026 FOP Symbol state
  const [caProduct, setCaProduct] = useState("Artisan Salted Caramel Dark Chocolate Bar");
  const [caSatFat, setCaSatFat] = useState(true);
  const [caSugars, setCaSugars] = useState(true);
  const [caSodium, setCaSodium] = useState(false);

  useEffect(() => {
    const saved = loadDraftState<Record<string, unknown>>(draftKey);
    if (saved) {
      if (typeof saved.gProduct === "string") setGProduct(saved.gProduct);
      if (typeof saved.gBatch === "string") setGBatch(saved.gBatch);
      if (typeof saved.gMfg === "string") setGMfg(saved.gMfg);
      if (typeof saved.gEurp === "string") setGEurp(saved.gEurp);
      if (typeof saved.gLang === "string") setGLang(saved.gLang);
      if (typeof saved.oChem === "string") setOChem(saved.oChem);
      if (typeof saved.oCas === "string") setOCas(saved.oCas);
      if (saved.oSignal === "DANGER" || saved.oSignal === "WARNING") setOSignal(saved.oSignal);
      if (typeof saved.oFlammable === "boolean") setOFlammable(saved.oFlammable);
      if (typeof saved.oIrritant === "boolean") setOIrritant(saved.oIrritant);
      if (typeof saved.oCorrosive === "boolean") setOCorrosive(saved.oCorrosive);
      if (typeof saved.oHazard === "string") setOHazard(saved.oHazard);
      if (typeof saved.tBrand === "string") setTBrand(saved.tBrand);
      if (typeof saved.tIdu === "string") setTIdu(saved.tIdu);
      if (saved.tStream === "emballage" || saved.tStream === "textile" || saved.tStream === "papier") setTStream(saved.tStream);
      if (typeof saved.cModel === "string") setCModel(saved.cModel);
      if (typeof saved.cMfg === "string") setCMfg(saved.cMfg);
      if (typeof saved.cShowCe === "boolean") setCShowCe(saved.cShowCe);
      if (typeof saved.cShowUkca === "boolean") setCShowUkca(saved.cShowUkca);
      if (typeof saved.cShowWeee === "boolean") setCShowWeee(saved.cShowWeee);
      if (typeof saved.conaiBrand === "string") setConaiBrand(saved.conaiBrand);
      if (Array.isArray(saved.conaiSelected)) setConaiSelected(saved.conaiSelected.filter((x): x is string => typeof x === "string"));
      if (saved.dppCategory === "battery" || saved.dppCategory === "textile" || saved.dppCategory === "electronics" || saved.dppCategory === "packaging") setDppCategory(saved.dppCategory);
      if (typeof saved.dppProduct === "string") setDppProduct(saved.dppProduct);
      if (typeof saved.dppGtin === "string") setDppGtin(saved.dppGtin);
      if (typeof saved.dppSerial === "string") setDppSerial(saved.dppSerial);
      if (typeof saved.dppResolver === "string") setDppResolver(saved.dppResolver);
      if (typeof saved.dppRecycled === "string") setDppRecycled(saved.dppRecycled);
      if (typeof saved.fbaCode === "string") setFbaCode(saved.fbaCode);
      if (typeof saved.fbaTitle === "string") setFbaTitle(saved.fbaTitle);
      if (typeof saved.fbaCondition === "string") setFbaCondition(saved.fbaCondition);
      if (typeof saved.fbaExpiry === "string") setFbaExpiry(saved.fbaExpiry);
      if (typeof saved.auProduct === "string") setAuProduct(saved.auProduct);
      if (typeof saved.auServings === "string") setAuServings(saved.auServings);
      if (typeof saved.auServSize === "string") setAuServSize(saved.auServSize);
      if (typeof saved.auEnergyKj === "string") setAuEnergyKj(saved.auEnergyKj);
      if (typeof saved.auProtein === "string") setAuProtein(saved.auProtein);
      if (typeof saved.auFat === "string") setAuFat(saved.auFat);
      if (typeof saved.auSatFat === "string") setAuSatFat(saved.auSatFat);
      if (typeof saved.auCarb === "string") setAuCarb(saved.auCarb);
      if (typeof saved.auSugars === "string") setAuSugars(saved.auSugars);
      if (typeof saved.auSodiumMg === "string") setAuSodiumMg(saved.auSodiumMg);
      if (typeof saved.auOriginPct === "string") setAuOriginPct(saved.auOriginPct);
      if (typeof saved.auIngredients === "string") setAuIngredients(saved.auIngredients);
      if (typeof saved.petProduct === "string") setPetProduct(saved.petProduct);
      if (saved.petSpecies === "Dog" || saved.petSpecies === "Cat") setPetSpecies(saved.petSpecies);
      if (typeof saved.petProtein === "string") setPetProtein(saved.petProtein);
      if (typeof saved.petFat === "string") setPetFat(saved.petFat);
      if (typeof saved.petFiber === "string") setPetFiber(saved.petFiber);
      if (typeof saved.petMoisture === "string") setPetMoisture(saved.petMoisture);
      if (typeof saved.petKcalKg === "string") setPetKcalKg(saved.petKcalKg);
      if (typeof saved.petKcalUnit === "string") setPetKcalUnit(saved.petKcalUnit);
      if (typeof saved.petIngredients === "string") setPetIngredients(saved.petIngredients);
      if (typeof saved.supProduct === "string") setSupProduct(saved.supProduct);
      if (typeof saved.supServSize === "string") setSupServSize(saved.supServSize);
      if (typeof saved.supServCount === "string") setSupServCount(saved.supServCount);
      if (typeof saved.supRow1Name === "string") setSupRow1Name(saved.supRow1Name);
      if (typeof saved.supRow1Amt === "string") setSupRow1Amt(saved.supRow1Amt);
      if (typeof saved.supRow1Dv === "string") setSupRow1Dv(saved.supRow1Dv);
      if (typeof saved.supRow2Name === "string") setSupRow2Name(saved.supRow2Name);
      if (typeof saved.supRow2Amt === "string") setSupRow2Amt(saved.supRow2Amt);
      if (typeof saved.supRow2Dv === "string") setSupRow2Dv(saved.supRow2Dv);
      if (typeof saved.supRow3Name === "string") setSupRow3Name(saved.supRow3Name);
      if (typeof saved.supRow3Amt === "string") setSupRow3Amt(saved.supRow3Amt);
      if (typeof saved.supRow3Dv === "string") setSupRow3Dv(saved.supRow3Dv);
      if (typeof saved.supOther === "string") setSupOther(saved.supOther);
      if (typeof saved.caProduct === "string") setCaProduct(saved.caProduct);
      if (typeof saved.caSatFat === "boolean") setCaSatFat(saved.caSatFat);
      if (typeof saved.caSugars === "boolean") setCaSugars(saved.caSugars);
      if (typeof saved.caSodium === "boolean") setCaSodium(saved.caSodium);
    }
    draftHydrated.current = true;
  }, [draftKey]);

  useEffect(() => {
    if (!draftHydrated.current) return;
    saveDraftState(draftKey, {
      gProduct, gBatch, gMfg, gEurp, gLang,
      oChem, oCas, oSignal, oFlammable, oIrritant, oCorrosive, oHazard,
      tBrand, tIdu, tStream,
      cModel, cMfg, cShowCe, cShowUkca, cShowWeee,
      conaiBrand, conaiSelected,
      dppCategory, dppProduct, dppGtin, dppSerial, dppResolver, dppRecycled,
      fbaCode, fbaTitle, fbaCondition, fbaExpiry,
      auProduct, auServings, auServSize, auEnergyKj, auProtein, auFat, auSatFat, auCarb, auSugars, auSodiumMg, auOriginPct, auIngredients,
      petProduct, petSpecies, petProtein, petFat, petFiber, petMoisture, petKcalKg, petKcalUnit, petIngredients,
      supProduct, supServSize, supServCount, supRow1Name, supRow1Amt, supRow1Dv, supRow2Name, supRow2Amt, supRow2Dv, supRow3Name, supRow3Amt, supRow3Dv, supOther,
      caProduct, caSatFat, caSugars, caSodium,
    });
  }, [
    draftKey,
    gProduct, gBatch, gMfg, gEurp, gLang,
    oChem, oCas, oSignal, oFlammable, oIrritant, oCorrosive, oHazard,
    tBrand, tIdu, tStream,
    cModel, cMfg, cShowCe, cShowUkca, cShowWeee,
    conaiBrand, conaiSelected,
    dppCategory, dppProduct, dppGtin, dppSerial, dppResolver, dppRecycled,
    fbaCode, fbaTitle, fbaCondition, fbaExpiry,
    auProduct, auServings, auServSize, auEnergyKj, auProtein, auFat, auSatFat, auCarb, auSugars, auSodiumMg, auOriginPct, auIngredients,
    petProduct, petSpecies, petProtein, petFat, petFiber, petMoisture, petKcalKg, petKcalUnit, petIngredients,
    supProduct, supServSize, supServCount, supRow1Name, supRow1Amt, supRow1Dv, supRow2Name, supRow2Amt, supRow2Dv, supRow3Name, supRow3Amt, supRow3Dv, supOther,
    caProduct, caSatFat, caSugars, caSodium,
  ]);

  let content: ReactNode = null;

  if (slug === "amazon-fba-fnsku-product-label-sheet") {
    const cleanCode = fbaCode.replace(/[^A-Za-z0-9-]/g, "").toUpperCase() || "X003K8N9P2";
    const barcodeGroup = renderCode128SvgGroup(cleanCode, 32, 22, 576, 118);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 245" width="640" height="245">
  <rect width="640" height="245" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  ${barcodeGroup}
  <text x="320" y="164" text-anchor="middle" fill="#000000" font-family="Courier New, monospace" font-size="22" font-weight="800" letter-spacing="3">${escXml(cleanCode)}</text>
  <text x="28" y="196" fill="#0f172a" font-family="Arial, sans-serif" font-size="16" font-weight="700">${escXml(fbaTitle.slice(0, 62))}</text>
  <text x="28" y="224" fill="#0f172a" font-family="Arial, sans-serif" font-size="15" font-weight="800">${escXml(fbaCondition)}</text>
  <text x="612" y="224" text-anchor="end" fill="#475569" font-family="Courier New, monospace" font-size="14" font-weight="700">${escXml(fbaExpiry)}</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #111827 0%, #1e293b 60%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(251,191,36,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(245,158,11,0.22)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#fde68a", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>Amazon FBA · Real ISO/IEC 15417 Code 128B FNSKU Barcode &amp; 30-Up Avery 5160 Engine</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live Scannable Amazon FBA FNSKU Barcode Label &amp; 30-Up Sheet Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#fde68a", display: "grid", gap: 4 }}>
              <span>Amazon FNSKU Barcode (e.g. X00... / B0...)</span>
              <input value={fbaCode} onChange={(e) => setFbaCode(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #d97706", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>Product Title (printed under barcode)</span>
              <input value={fbaTitle} onChange={(e) => setFbaTitle(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
                <span>Item Condition</span>
                <select value={fbaCondition} onChange={(e) => setFbaCondition(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }}>
                  <option value="New">New</option>
                  <option value="Used - Like New">Used - Like New</option>
                  <option value="Refurbished">Refurbished</option>
                </select>
              </label>
              <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
                <span>Expiry / Lot (optional)</span>
                <input value={fbaExpiry} onChange={(e) => setFbaExpiry(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} />
              </label>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 245, "avery-5160", `amazon-fba-fnsku-${cleanCode}-30up.pdf`, `FNSKU ${cleanCode} 30-up`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#f59e0b", color: "#0f172a", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 30-Up Avery 5160 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, `amazon-fba-fnsku-${cleanCode}.svg`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 640, 245, "avery-5160", `amazon-fba-fnsku-${cleanCode}.pdf`, `FNSKU ${cleanCode}`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="245"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "australia-fsanz-nutrition-panel-maker") {
    const servNum = Math.max(1, parseFloat(auServSize) || 45);
    const ratio = servNum / 100;
    const f1 = (v: string) => (Number(v || 0) * ratio).toFixed(1);
    const f0 = (v: string) => Math.round(Number(v || 0) * ratio);
    const pct = Math.max(0, Math.min(100, Math.round(Number(auOriginPct) || 0)));
    const barW = Math.round((pct / 100) * 160);
    const auIngLines = wrapSvgText(auIngredients, 62, 3);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 580" width="460" height="580">
  <rect width="460" height="580" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <rect x="12" y="12" width="436" height="36" fill="#0f172a"/>
  <text x="230" y="36" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="16" font-weight="900">NUTRITION INFORMATION (FSANZ 1.2.8)</text>
  <text x="20" y="68" fill="#0f172a" font-family="Arial, sans-serif" font-size="13.5" font-weight="700">${escXml(auProduct.slice(0, 44))}</text>
  <text x="20" y="88" fill="#334155" font-family="Arial, sans-serif" font-size="12.5">Servings per package: ${escXml(auServings)}  ·  Serving size: ${escXml(auServSize)}</text>
  <line x1="12" y1="98" x2="448" y2="98" stroke="#0f172a" stroke-width="2.5"/>
  <text x="20" y="118" fill="#0f172a" font-family="Arial, sans-serif" font-size="12" font-weight="800">Nutrient</text>
  <text x="315" y="118" text-anchor="end" fill="#0f172a" font-family="Arial, sans-serif" font-size="11.5" font-weight="800">Avg Qty per Serving</text>
  <text x="438" y="118" text-anchor="end" fill="#0f172a" font-family="Arial, sans-serif" font-size="11.5" font-weight="800">Avg Qty per 100g</text>
  <line x1="12" y1="126" x2="448" y2="126" stroke="#0f172a" stroke-width="2"/>
  ${[
    ["Energy", `${f0(auEnergyKj)} kJ`, `${Math.round(Number(auEnergyKj) || 0)} kJ`, true],
    ["Protein", `${f1(auProtein)} g`, `${Number(auProtein || 0).toFixed(1)} g`, true],
    ["Fat, total", `${f1(auFat)} g`, `${Number(auFat || 0).toFixed(1)} g`, true],
    ["   - saturated", `${f1(auSatFat)} g`, `${Number(auSatFat || 0).toFixed(1)} g`, false],
    ["Carbohydrate", `${f1(auCarb)} g`, `${Number(auCarb || 0).toFixed(1)} g`, true],
    ["   - sugars", `${f1(auSugars)} g`, `${Number(auSugars || 0).toFixed(1)} g`, false],
    ["Sodium", `${f0(auSodiumMg)} mg`, `${Math.round(Number(auSodiumMg) || 0)} mg`, true],
  ]
    .map(([lbl, ps, p100, bold], idx) => {
      const y = 152 + idx * 30;
      return `<text x="20" y="${y}" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="${bold ? "700" : "400"}">${escXml(String(lbl))}</text>
  <text x="315" y="${y}" text-anchor="end" fill="#0f172a" font-family="Arial, sans-serif" font-size="13">${escXml(String(ps))}</text>
  <text x="438" y="${y}" text-anchor="end" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="${bold ? "700" : "400"}">${escXml(String(p100))}</text>
  <line x1="12" y1="${y + 9}" x2="448" y2="${y + 9}" stroke="#cbd5e1" stroke-width="1"/>`;
    })
    .join("")}
  <text x="20" y="378" fill="#0f172a" font-family="Arial, sans-serif" font-size="12" font-weight="800">INGREDIENTS &amp; PEAL ALLERGEN SUMMARY:</text>
  ${auIngLines.map((line, i) => `<text x="20" y="${397 + i * 16}" fill="#334155" font-family="Arial, sans-serif" font-size="11.5">${escXml(line)}</text>`).join("\n  ")}
  <rect x="16" y="454" width="428" height="106" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
  <rect x="28" y="472" width="66" height="66" rx="6" fill="#15803d"/>
  <polygon points="61,482 84,526 38,526" fill="#facc15"/>
  <text x="61" y="520" text-anchor="middle" fill="#14532d" font-family="Arial, sans-serif" font-size="12" font-weight="900">AU</text>
  <text x="108" y="490" fill="#0f172a" font-family="Arial, sans-serif" font-size="11.5" font-weight="800">Made in Australia from at least ${pct}% Australian ingredients</text>
  <rect x="108" y="502" width="160" height="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2"/>
  <rect x="108" y="502" width="${barW}" height="14" fill="#ca8a04"/>
  <text x="108" y="536" fill="#475569" font-family="Arial, sans-serif" font-size="10.5">FSANZ Food Standards Code Std. 1.2.8 &amp; Country of Origin</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #052e16 0%, #14532d 55%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(250,204,21,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(250,204,21,0.2)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#fef08a", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>Australia &amp; New Zealand · FSANZ Standard 1.2.8 NIP &amp; Country-of-Origin Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live Australia FSANZ Nutrition Information Panel (kJ · PEAL Allergens · CoOL Bar)</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 9, minWidth: 0 }}>
            <label style={{ fontSize: 12, color: "#fef08a", display: "grid", gap: 3 }}>
              <span>Product Name</span>
              <input value={auProduct} onChange={(e) => setAuProduct(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #15803d", background: "#022c22", color: "#fff", fontSize: 14 }} />
            </label>
            <div className="ls-gov-grid-3">
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Servings/Pack</span><input value={auServings} onChange={(e) => setAuServings(e.target.value)} style={{ padding: "7px 9px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Serving Size</span><input value={auServSize} onChange={(e) => setAuServSize(e.target.value)} style={{ padding: "7px 9px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>AU Origin %</span><input value={auOriginPct} onChange={(e) => setAuOriginPct(e.target.value)} style={{ padding: "7px 9px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
            </div>
            <div className="ls-gov-grid-auto">
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Energy (kJ/100g)</span><input value={auEnergyKj} onChange={(e) => setAuEnergyKj(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Protein (g)</span><input value={auProtein} onChange={(e) => setAuProtein(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Fat (g)</span><input value={auFat} onChange={(e) => setAuFat(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Sat Fat (g)</span><input value={auSatFat} onChange={(e) => setAuSatFat(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Carbs (g)</span><input value={auCarb} onChange={(e) => setAuCarb(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Sugars (g)</span><input value={auSugars} onChange={(e) => setAuSugars(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Sodium (mg)</span><input value={auSodiumMg} onChange={(e) => setAuSodiumMg(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff" }} /></label>
              <label style={{ fontSize: 11, color: "#cbd5e1", display: "grid", gap: 3 }}>
                <span>Print Sheet</span>
                <select value={auSheet} onChange={(e) => setAuSheet(e.target.value as SheetTemplateId)} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff", fontSize: 12 }}>
                  <option value="avery-l7160">A4 Avery L7160 (21-Up)</option>
                  <option value="avery-5163">Avery 5163 (10-Up)</option>
                  <option value="single">Single Die-Cut</option>
                </select>
              </label>
            </div>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 3 }}>
              <span>Ingredients &amp; PEAL Allergen Statement</span>
              <input value={auIngredients} onChange={(e) => setAuIngredients(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #334155", background: "#022c22", color: "#fff", fontSize: 13 }} />
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 460, 580, auSheet, "australia-fsanz-nip-label.pdf", "FSANZ NIP Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#facc15", color: "#0f172a", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 300 DPI FSANZ PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, "australia-fsanz-nip.svg", "FSANZ NIP Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 460, 580, auSheet, "australia-fsanz-nip.pdf", "FSANZ NIP Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14, maxWidth: 420, width: "100%", margin: "0 auto" }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="460" height="580"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "pet-food-guaranteed-analysis-label") {
    const petIngLines = wrapSvgText(petIngredients, 56, 3);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 540" width="460" height="540">
  <rect width="460" height="540" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <rect x="12" y="12" width="436" height="44" fill="#1e293b"/>
  <text x="230" y="32" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="16" font-weight="900">GUARANTEED ANALYSIS (AAFCO)</text>
  <text x="230" y="48" text-anchor="middle" fill="#cbd5e1" font-family="Arial, sans-serif" font-size="11" font-weight="700">${escXml(petSpecies.toUpperCase())} TREAT / PET FOOD LABEL</text>
  <text x="20" y="78" fill="#0f172a" font-family="Arial, sans-serif" font-size="16" font-weight="800">${escXml(petProduct.slice(0, 42))}</text>
  <line x1="12" y1="90" x2="448" y2="90" stroke="#0f172a" stroke-width="2.5"/>
  ${[
    ["Crude Protein (min)", `${Number(petProtein || 0).toFixed(1)}%`],
    ["Crude Fat (min)", `${Number(petFat || 0).toFixed(1)}%`],
    ["Crude Fiber (max)", `${Number(petFiber || 0).toFixed(1)}%`],
    ["Moisture (max)", `${Number(petMoisture || 0).toFixed(1)}%`],
  ]
    .map(([lbl, val], idx) => {
      const y = 122 + idx * 34;
      return `<text x="22" y="${y}" fill="#0f172a" font-family="Arial, sans-serif" font-size="15" font-weight="700">${lbl}</text>
  <text x="436" y="${y}" text-anchor="end" fill="#0f172a" font-family="Arial, sans-serif" font-size="16" font-weight="900">${val}</text>
  <line x1="16" y1="${y + 10}" x2="444" y2="${y + 10}" stroke="#cbd5e1" stroke-width="1"/>`;
    })
    .join("")}
  <rect x="16" y="266" width="428" height="58" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="26" y="288" fill="#0f172a" font-family="Arial, sans-serif" font-size="12.5" font-weight="800">CALORIE CONTENT (ME CALCULATED):</text>
  <text x="26" y="310" fill="#0f172a" font-family="Arial, sans-serif" font-size="13.5" font-weight="700">${escXml(petKcalKg)} kcal/kg  ·  ${escXml(petKcalUnit)} kcal per biscuit/treat</text>
  <text x="20" y="352" fill="#0f172a" font-family="Arial, sans-serif" font-size="12.5" font-weight="800">INGREDIENTS (IN DESCENDING ORDER BY WEIGHT):</text>
  ${petIngLines.map((line, i) => `<text x="20" y="${372 + i * 17}" fill="#334155" font-family="Arial, sans-serif" font-size="11.5">${escXml(line)}</text>`).join("\n  ")}
  <rect x="16" y="428" width="428" height="94" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
  <text x="26" y="450" fill="#92400e" font-family="Arial, sans-serif" font-size="12" font-weight="800">AAFCO NUTRITIONAL ADEQUACY &amp; FEEDING STATEMENT:</text>
  <text x="26" y="470" fill="#1f2937" font-family="Arial, sans-serif" font-size="11.5">Intended for intermittent or supplemental feeding only for ${petSpecies.toLowerCase()}s.</text>
  <text x="26" y="488" fill="#1f2937" font-family="Arial, sans-serif" font-size="11.5">Provide fresh drinking water at all times. Not for human consumption.</text>
  <text x="26" y="508" fill="#64748b" font-family="Arial, sans-serif" font-size="10.5">Formatted per AAFCO Model Pet Food Regulations &amp; FDA CVM</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #271a0c 0%, #78350f 55%, #1c1917 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(251,191,36,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(245,158,11,0.24)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#fde68a", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>AAFCO Pet Food &amp; Treats · Guaranteed Analysis &amp; Calorie Content Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live AAFCO Pet Food Guaranteed Analysis Label Generator (Not Human Nutrition Facts)</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10, minWidth: 0 }}>
            <div className="ls-gov-grid-2">
              <label style={{ fontSize: 12, color: "#fde68a", display: "grid", gap: 3 }}><span>Pet Product Name</span><input value={petProduct} onChange={(e) => setPetProduct(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #d97706", background: "#1c1917", color: "#fff" }} /></label>
              <label style={{ fontSize: 12, color: "#fde68a", display: "grid", gap: 3 }}><span>Species</span><select value={petSpecies} onChange={(e) => setPetSpecies(e.target.value as "Dog" | "Cat")} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #d97706", background: "#1c1917", color: "#fff" }}><option value="Dog">Dog</option><option value="Cat">Cat</option></select></label>
            </div>
            <div className="ls-gov-grid-auto">
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Protein Min %</span><input value={petProtein} onChange={(e) => setPetProtein(e.target.value)} style={{ padding: "7px 8px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Fat Min %</span><input value={petFat} onChange={(e) => setPetFat(e.target.value)} style={{ padding: "7px 8px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Fiber Max %</span><input value={petFiber} onChange={(e) => setPetFiber(e.target.value)} style={{ padding: "7px 8px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Moisture Max %</span><input value={petMoisture} onChange={(e) => setPetMoisture(e.target.value)} style={{ padding: "7px 8px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff" }} /></label>
            </div>
            <div className="ls-gov-grid-2">
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>ME Calorie (kcal/kg)</span><input value={petKcalKg} onChange={(e) => setPetKcalKg(e.target.value)} style={{ padding: "7px 8px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Calories per Treat (kcal)</span><input value={petKcalUnit} onChange={(e) => setPetKcalUnit(e.target.value)} style={{ padding: "7px 8px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff" }} /></label>
            </div>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Pet Ingredients Statement</span><input value={petIngredients} onChange={(e) => setPetIngredients(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #44403c", background: "#1c1917", color: "#fff", fontSize: 13 }} /></label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 460, 540, "avery-5163", "aafco-pet-food-guaranteed-analysis.pdf", "AAFCO Guaranteed Analysis")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#f59e0b", color: "#0f172a", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 300 DPI Sheet PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, "aafco-pet-food-guaranteed-analysis.svg", "AAFCO Guaranteed Analysis")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 460, 540, "avery-5163", "aafco-pet-food-guaranteed-analysis.pdf", "AAFCO Guaranteed Analysis")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14, maxWidth: 420, width: "100%", margin: "0 auto" }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="460" height="540"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "dietary-supplement-facts-maker") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 540" width="460" height="540">
  <rect width="460" height="540" fill="#ffffff" stroke="#000000" stroke-width="3"/>
  <text x="18" y="44" fill="#000000" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="900">Supplement Facts</text>
  <text x="18" y="66" fill="#000000" font-family="Arial, sans-serif" font-size="13.5">Serving Size ${escXml(supServSize)}</text>
  <text x="18" y="84" fill="#000000" font-family="Arial, sans-serif" font-size="13.5">Servings Per Container ${escXml(supServCount)}</text>
  <rect x="14" y="94" width="432" height="10" fill="#000000"/>
  <text x="18" y="122" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="800">Active Dietary Ingredient</text>
  <text x="348" y="122" text-anchor="end" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="800">Amount Per Serving</text>
  <text x="442" y="122" text-anchor="end" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="800">% DV</text>
  <rect x="14" y="130" width="432" height="5" fill="#000000"/>
  ${[
    [supRow1Name, supRow1Amt, supRow1Dv],
    [supRow2Name, supRow2Amt, supRow2Dv],
    [supRow3Name, supRow3Amt, supRow3Dv],
  ]
    .map(([name, amt, dv], idx) => {
      const y = 160 + idx * 42;
      return `<text x="18" y="${y}" fill="#000000" font-family="Arial, sans-serif" font-size="13" font-weight="700">${escXml(name.slice(0, 36))}</text>
  <text x="348" y="${y}" text-anchor="end" fill="#000000" font-family="Arial, sans-serif" font-size="13">${escXml(amt)}</text>
  <text x="442" y="${y}" text-anchor="end" fill="#000000" font-family="Arial, sans-serif" font-size="13.5" font-weight="800">${escXml(dv)}</text>
  <line x1="14" y1="${y + 14}" x2="446" y2="${y + 14}" stroke="#000000" stroke-width="1"/>`;
    })
    .join("")}
  <rect x="14" y="286" width="432" height="6" fill="#000000"/>
  <text x="18" y="310" fill="#000000" font-family="Arial, sans-serif" font-size="11.5">† Daily Value (DV) not established. Percent Daily Values based on a 2,000 calorie diet.</text>
  <text x="18" y="340" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="800">Other Ingredients:</text>
  <text x="18" y="358" fill="#1e293b" font-family="Arial, sans-serif" font-size="12">${escXml(supOther.slice(0, 62))}</text>
  <text x="18" y="376" fill="#1e293b" font-family="Arial, sans-serif" font-size="12">${escXml(supOther.slice(62, 124))}</text>
  <rect x="18" y="406" width="424" height="82" fill="#ffffff" stroke="#000000" stroke-width="2"/>
  <text x="28" y="430" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="700">*These statements have not been evaluated by the Food and Drug</text>
  <text x="28" y="448" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="700">Administration. This product is not intended to diagnose, treat,</text>
  <text x="28" y="466" fill="#000000" font-family="Arial, sans-serif" font-size="12" font-weight="700">cure, or prevent any disease. (21 CFR 101.36 / DSHEA)</text>
  <text x="18" y="516" fill="#475569" font-family="Arial, sans-serif" font-size="11.5">${escXml(supProduct.slice(0, 56))}</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #172554 0%, #1e3a8a 58%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(96,165,250,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(59,130,246,0.24)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#bfdbfe", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>US FDA 21 CFR 101.36 · Dietary Supplement Facts &amp; DSHEA Disclaimer Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live FDA Supplement Facts Label Generator (21 CFR 101.36 Compliant)</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 9, minWidth: 0 }}>
            <label style={{ fontSize: 12, color: "#bfdbfe", display: "grid", gap: 3 }}><span>Supplement Product Name</span><input value={supProduct} onChange={(e) => setSupProduct(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #3b82f6", background: "#0f172a", color: "#fff" }} /></label>
            <div className="ls-gov-grid-2">
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Serving Size</span><input value={supServSize} onChange={(e) => setSupServSize(e.target.value)} style={{ padding: "7px 9px", borderRadius: 8, border: "1px solid #334155", background: "#0f172a", color: "#fff" }} /></label>
              <label style={{ fontSize: 11.5, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Servings / Container</span><input value={supServCount} onChange={(e) => setSupServCount(e.target.value)} style={{ padding: "7px 9px", borderRadius: 8, border: "1px solid #334155", background: "#0f172a", color: "#fff" }} /></label>
            </div>
            <div className="ls-gov-sup-rows">
              <div className="ls-gov-sup-row">
                <input value={supRow1Name} onChange={(e) => setSupRow1Name(e.target.value)} aria-label="Ingredient 1" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
                <input value={supRow1Amt} onChange={(e) => setSupRow1Amt(e.target.value)} aria-label="Amount 1" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
                <input value={supRow1Dv} onChange={(e) => setSupRow1Dv(e.target.value)} aria-label="DV 1" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
              </div>
              <div className="ls-gov-sup-row">
                <input value={supRow2Name} onChange={(e) => setSupRow2Name(e.target.value)} aria-label="Ingredient 2" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
                <input value={supRow2Amt} onChange={(e) => setSupRow2Amt(e.target.value)} aria-label="Amount 2" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
                <input value={supRow2Dv} onChange={(e) => setSupRow2Dv(e.target.value)} aria-label="DV 2" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
              </div>
              <div className="ls-gov-sup-row">
                <input value={supRow3Name} onChange={(e) => setSupRow3Name(e.target.value)} aria-label="Ingredient 3" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
                <input value={supRow3Amt} onChange={(e) => setSupRow3Amt(e.target.value)} aria-label="Amount 3" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
                <input value={supRow3Dv} onChange={(e) => setSupRow3Dv(e.target.value)} aria-label="DV 3" style={{ padding: "6px 8px", borderRadius: 7, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 12.5 }} />
              </div>
            </div>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 3 }}><span>Other Ingredients</span><input value={supOther} onChange={(e) => setSupOther(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #334155", background: "#0f172a", color: "#fff", fontSize: 13 }} /></label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 460, 540, "avery-5163", "fda-supplement-facts-21cfr10136.pdf", "Supplement Facts")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#3b82f6", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 300 DPI Sheet PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, "fda-supplement-facts.svg", "Supplement Facts")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 460, 540, "avery-5163", "fda-supplement-facts-21cfr10136.pdf", "Supplement Facts")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14, maxWidth: 420, width: "100%", margin: "0 auto" }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="460" height="540"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "canada-fop-nutrition-symbol-generator") {
    const activeBars: string[] = [];
    if (caSatFat) activeBars.push("Sat fat / Gras sat.");
    if (caSugars) activeBars.push("Sugars / Sucres");
    if (caSodium) activeBars.push("Sodium");
    if (activeBars.length === 0) activeBars.push("Sugars / Sucres");

    const barWidth = Math.floor(420 / activeBars.length) - 8;
    const barsSvg = activeBars
      .map((lbl, idx) => {
        const bx = 188 + idx * (barWidth + 8);
        return `<rect x="${bx}" y="128" width="${barWidth}" height="56" rx="4" fill="#000000"/>
  <text x="${bx + barWidth / 2}" y="162" text-anchor="middle" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="${activeBars.length === 3 ? 13 : 16}" font-weight="800">${escXml(lbl)}</text>`;
      })
      .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="640" height="270">
  <rect width="640" height="270" rx="8" fill="#ffffff" stroke="#000000" stroke-width="4"/>
  <rect x="0" y="0" width="640" height="58" fill="#000000"/>
  <text x="188" y="38" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="26" font-weight="900">High in  /  Élevé en</text>
  <g transform="translate(36, 74)">
    <circle cx="52" cy="48" r="36" fill="#ffffff" stroke="#000000" stroke-width="11"/>
    <line x1="78" y1="74" x2="112" y2="108" stroke="#000000" stroke-width="14" stroke-linecap="round"/>
  </g>
  <text x="188" y="106" fill="#0f172a" font-family="Helvetica, Arial, sans-serif" font-size="14" font-weight="700">${escXml(caProduct.slice(0, 48))}</text>
  ${barsSvg}
  <line x1="16" y1="214" x2="624" y2="214" stroke="#000000" stroke-width="2.5"/>
  <text x="320" y="246" text-anchor="middle" fill="#000000" font-family="Helvetica, Arial, sans-serif" font-size="16" font-weight="800">Health Canada  /  Santé Canada</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #2b0b0e 0%, #991b1b 55%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(252,165,165,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(220,38,38,0.28)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#fecaca", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>Health Canada 2026 FOP Mandate (SOR/2022-168) · Bilingual Magnifying-Glass Symbol Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live Canada Front-of-Package (FOP) &quot;High in / Élevé en&quot; Nutrition Symbol Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}>
              <span>Product Name</span>
              <input value={caProduct} onChange={(e) => setCaProduct(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #ef4444", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 13.5 }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><input type="checkbox" checked={caSatFat} onChange={(e) => setCaSatFat(e.target.checked)} /><span>Sat fat / Gras sat. (≥15% DV)</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><input type="checkbox" checked={caSugars} onChange={(e) => setCaSugars(e.target.checked)} /><span>Sugars / Sucres (≥15% DV)</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><input type="checkbox" checked={caSodium} onChange={(e) => setCaSodium(e.target.checked)} /><span>Sodium (≥15% DV)</span></label>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 270, "avery-5163", "canada-fop-nutrition-symbol.pdf", "Health Canada FOP Symbol")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#dc2626", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 300 DPI Sheet PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, "canada-fop-high-in-symbol.svg")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftSvg(svg, "canada-fop-high-in-symbol.svg")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="270"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "eu-gpsr-product-safety-label-maker") {
    const warnObj = GPSR_WARNINGS[gLang] || GPSR_WARNINGS.en;
    const eurpLines = wrapSvgText(gEurp, 74, 2);
    const warnLines = wrapSvgText(warnObj.text, 64, 2);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 378" width="640" height="378">
  <rect width="640" height="378" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  <rect x="0" y="0" width="640" height="54" rx="12" fill="#0f172a"/>
  <text x="24" y="33" fill="#ffffff" font-family="Arial, sans-serif" font-size="14.5" font-weight="700">EU GPSR (Reg. 2023/988) · PRODUCT SAFETY &amp; TRACEABILITY LABEL</text>
  <text x="24" y="88" fill="#0f172a" font-family="Arial, sans-serif" font-size="20" font-weight="800">${escXml(gProduct.slice(0, 52))}</text>
  <text x="24" y="114" fill="#475569" font-family="Courier New, monospace" font-size="13.5" font-weight="700">${escXml(gBatch.slice(0, 62))}</text>
  <line x1="24" y1="130" x2="616" y2="130" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="156" fill="#0f172a" font-family="Arial, sans-serif" font-size="12.5" font-weight="700">MANUFACTURER:</text>
  <text x="144" y="156" fill="#334155" font-family="Arial, sans-serif" font-size="12.5">${escXml(gMfg.slice(0, 68))}</text>
  <rect x="24" y="172" width="592" height="68" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
  <text x="38" y="193" fill="#1e3a8a" font-family="Arial, sans-serif" font-size="12" font-weight="800">EU RESPONSIBLE PERSON (EURP · ART. 16 GPSR):</text>
  ${eurpLines.map((line, i) => `<text x="38" y="${212 + i * 17}" fill="#0f172a" font-family="Arial, sans-serif" font-size="12" font-weight="600">${escXml(line)}</text>`).join("\n  ")}
  <rect x="24" y="256" width="592" height="98" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="2"/>
  <polygon points="56,280 78,320 34,320" fill="#dc2626"/>
  <text x="56" y="314" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="900">!</text>
  <text x="96" y="286" fill="#991b1b" font-family="Arial, sans-serif" font-size="13" font-weight="800">SAFETY WARNING (${escXml(gLang.toUpperCase())})</text>
  ${warnLines.map((line, i) => `<text x="96" y="${309 + i * 19}" fill="#1f2937" font-family="Arial, sans-serif" font-size="12.5">${escXml(line)}</text>`).join("\n  ")}
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #111827 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(96,165,250,0.4)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(59,130,246,0.24)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#bfdbfe", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>EU GPSR (Regulation 2023/988) · Live Multilingual Label Engine</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live EU GPSR Product Safety &amp; EU Responsible Person (EURP) Label Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}><span>Product Name &amp; Model #</span><input value={gProduct} onChange={(e) => setGProduct(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}><span>Batch / Serial Number</span><input value={gBatch} onChange={(e) => setGBatch(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}><span>Manufacturer Name &amp; Postal Address</span><input value={gMfg} onChange={(e) => setGMfg(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}><span>EU Responsible Person (EURP Name, EU Address &amp; Email)</span><input value={gEurp} onChange={(e) => setGEurp(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {Object.entries(GPSR_WARNINGS).map(([code, obj]) => (
                <button key={code} type="button" onClick={() => setGLang(code)} style={{ padding: "6px 10px", borderRadius: 8, border: gLang === code ? "2px solid #60a5fa" : "1px solid #475569", background: gLang === code ? "#1d4ed8" : "#0f172a", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  <span>{obj.label}</span>
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 378, "avery-l7160", `eu-gpsr-label-${gLang}.pdf`, "EU GPSR Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#2563eb", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 21-Up A4 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, `eu-gpsr-label-${gLang}.svg`, "EU GPSR Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 640, 378, "avery-l7160", `eu-gpsr-label-${gLang}.pdf`, "EU GPSR Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ width: "100%" }} dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="378"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "osha-ghs-secondary-container-label") {
    const activeTypes: Array<"flammable" | "irritant" | "corrosive"> = [];
    if (oFlammable) activeTypes.push("flammable");
    if (oIrritant) activeTypes.push("irritant");
    if (oCorrosive) activeTypes.push("corrosive");
    const diamonds = activeTypes.map((t, i) => {
      const cx = 568 - (activeTypes.length - 1 - i) * 76;
      return renderGhsDiamondSvg(t, cx, 112);
    });

    const casLines = wrapSvgText(oCas, 46, 2);
    const hazLines = wrapSvgText(oHazard, 72, 3);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 356" width="640" height="356">
  <rect width="640" height="356" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="5"/>
  <rect x="0" y="0" width="640" height="58" fill="${oSignal === "DANGER" ? "#dc2626" : "#d97706"}"/>
  <text x="24" y="38" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="900">${oSignal}  ·  OSHA HCS 2024 (29 CFR 1910.1200)</text>
  <text x="24" y="94" fill="#0f172a" font-family="Arial, sans-serif" font-size="20" font-weight="900">${escXml(oChem.slice(0, 32))}</text>
  ${casLines.map((line, i) => `<text x="24" y="${119 + i * 17}" fill="#475569" font-family="Courier New, monospace" font-size="12.5" font-weight="700">${escXml(line)}</text>`).join("\n  ")}
  ${diamonds.join("")}
  <line x1="24" y1="164" x2="616" y2="164" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="190" fill="#991b1b" font-family="Arial, sans-serif" font-size="13.5" font-weight="800">HAZARD &amp; PRECAUTIONARY STATEMENTS:</text>
  ${hazLines.map((line, i) => `<text x="24" y="${214 + i * 19}" fill="#0f172a" font-family="Arial, sans-serif" font-size="13">${escXml(line)}</text>`).join("\n  ")}
  <rect x="24" y="282" width="592" height="48" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="38" y="311" fill="#0f172a" font-family="Arial, sans-serif" font-size="12.5" font-weight="700">SECONDARY CONTAINER — CONSULT MASTER SDS FOR FIRST AID &amp; PPE REQUIREMENTS</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #271212 0%, #7f1d1d 55%, #18181b 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(248,113,113,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(239,68,68,0.26)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#fecaca", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>US OSHA HCS 2024 (29 CFR 1910.1200) · Authentic Vector GHS Pictogram Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live OSHA Secondary Container Spray-Bottle &amp; Drum GHS Label Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}><span>Chemical / Product Identifier</span><input value={oChem} onChange={(e) => setOChem(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #991b1b", background: "#18181b", color: "#fff", fontSize: 14 }} /></label>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}><span>CAS # / Workplace Department</span><input value={oCas} onChange={(e) => setOCas(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #991b1b", background: "#18181b", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={() => setOSignal("DANGER")} style={{ padding: "6px 12px", borderRadius: 8, background: oSignal === "DANGER" ? "#dc2626" : "#27272a", color: "#fff", border: "1px solid #f87171", fontWeight: 800, cursor: "pointer" }}><span>DANGER</span></button>
              <button type="button" onClick={() => setOSignal("WARNING")} style={{ padding: "6px 12px", borderRadius: 8, background: oSignal === "WARNING" ? "#d97706" : "#27272a", color: "#fff", border: "1px solid #fbbf24", fontWeight: 800, cursor: "pointer" }}><span>WARNING</span></button>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}><input type="checkbox" checked={oFlammable} onChange={(e) => setOFlammable(e.target.checked)} /><span>GHS02 Flame</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}><input type="checkbox" checked={oIrritant} onChange={(e) => setOIrritant(e.target.checked)} /><span>GHS07 Exclamation</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}><input type="checkbox" checked={oCorrosive} onChange={(e) => setOCorrosive(e.target.checked)} /><span>GHS05 Corrosive</span></label>
            </div>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}><span>SDS Section 2 Hazard &amp; Precautionary Statements</span><input value={oHazard} onChange={(e) => setOHazard(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #991b1b", background: "#18181b", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 356, "avery-5163", "osha-ghs-secondary-container.pdf", "OSHA GHS Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#dc2626", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 10-Up Avery 5163 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, "osha-ghs-secondary-container.svg", "OSHA GHS Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 640, 356, "avery-5163", "osha-ghs-secondary-container.pdf", "OSHA GHS Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="356"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "france-epr-triman-packaging-label") {
    const streamCopy =
      tStream === "emballage"
        ? "ÉTUI CARTON + FLACON VERRE → BAC DE TRI (CONSIGNES FR)"
        : tStream === "textile"
        ? "TEXTILE / CHAUSSURES → POINT D'APPORT REFASHION.FR"
        : "NOTICE PAPIER → BAC DE TRI PAPIER (FR)";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 296" width="640" height="296">
  <rect width="640" height="296" rx="12" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  ${renderTrimanVectorSvg(18, 18)}
  <text x="132" y="48" fill="#0f172a" font-family="Arial, sans-serif" font-size="21" font-weight="900">PENSEZ AU TRI !  ·  INFO-TRI FRANCE</text>
  <text x="132" y="76" fill="#0369a1" font-family="Arial, sans-serif" font-size="14" font-weight="700">${escXml(streamCopy)}</text>
  <text x="132" y="102" fill="#475569" font-family="Courier New, monospace" font-size="13.5" font-weight="700">${escXml(tIdu)}</text>
  <line x1="18" y1="130" x2="622" y2="130" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="160" fill="#0f172a" font-family="Arial, sans-serif" font-size="15.5" font-weight="700">${escXml(tBrand.slice(0, 60))}</text>
  <text x="24" y="186" fill="#334155" font-family="Arial, sans-serif" font-size="12.5">Loi AGEC (Art. L541-9-3 Code de l&apos;environnement)</text>
  <text x="24" y="205" fill="#334155" font-family="Arial, sans-serif" font-size="12.5">Consigne pouvant varier localement : www.consignesdetri.fr</text>
  <rect x="24" y="228" width="592" height="44" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
  <text x="40" y="255" fill="#0f766e" font-family="Arial, sans-serif" font-size="12.5" font-weight="800">✓ TRIMAN VECTOR PICTOGRAM + INFO-TRI · CITEO / REFASHION READY</text>
</svg>`;
    content = (
      <section style={{ background: "linear-gradient(135deg, #06282e 0%, #0f766e 55%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(45,212,191,0.4)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(20,184,166,0.22)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#99f6e4", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>France AGEC Law · Vector Triman &amp; Info-Tri Sorting Layout Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live France EPR Triman &amp; Info-Tri Sorting Block Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}><span>Brand &amp; Packaging Description</span><input value={tBrand} onChange={(e) => setTBrand(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #0d9488", background: "#042f2e", color: "#fff", fontSize: 14 }} /></label>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}><span>French EPR Unique Identifier (IDU)</span><input value={tIdu} onChange={(e) => setTIdu(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #0d9488", background: "#042f2e", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ display: "flex", gap: 8 }}>
              {(["emballage", "textile", "papier"] as const).map((st) => (
                <button key={st} type="button" onClick={() => setTStream(st)} style={{ padding: "6px 12px", borderRadius: 8, background: tStream === st ? "#0d9488" : "#042f2e", color: "#fff", border: "1px solid #5eead4", fontWeight: 700, cursor: "pointer", textTransform: "capitalize" }}>
                  <span>{st}</span>
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 296, "avery-l7160", `france-epr-triman-${tStream}.pdf`, "France Triman Info-Tri")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#14b8a6", color: "#042f2e", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 21-Up A4 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, `france-epr-infotri-${tStream}.svg`, "France Triman Info-Tri")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftPdf(svg, 640, 296, "avery-l7160", `france-epr-infotri-${tStream}.pdf`, "France Triman Info-Tri")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft PDF</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="296"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "eu-ce-ukca-compliance-product-label") {
    const marks: string[] = [];
    let mx = 30;
    if (cShowCe) {
      marks.push(renderOfficialCeSvg(mx, 174));
      mx += 108;
    }
    if (cShowUkca) {
      marks.push(renderOfficialUkcaSvg(mx, 174));
      mx += 92;
    }
    if (cShowWeee) {
      marks.push(renderOfficialWeeeSvg(mx, 174));
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="640" height="270">
  <rect width="640" height="270" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  <rect x="0" y="0" width="640" height="50" fill="#1e293b"/>
  <text x="24" y="32" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="800">EU CE / UK UKCA COMPLIANCE RATING NAMEPLATE</text>
  <text x="24" y="92" fill="#0f172a" font-family="Arial, sans-serif" font-size="20" font-weight="800">${escXml(cModel.slice(0, 56))}</text>
  <text x="24" y="124" fill="#334155" font-family="Arial, sans-serif" font-size="15">${escXml(cMfg.slice(0, 68))}</text>
  <line x1="24" y1="150" x2="616" y2="150" stroke="#cbd5e1" stroke-width="2"/>
  ${marks.join("")}
</svg>`;
    content = (
      <section style={{ background: "linear-gradient(135deg, #18181b 0%, #334155 60%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(148,163,184,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(148,163,184,0.2)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#e2e8f0", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>EU CE + UK UKCA + WEEE · Official Geometric Vector Nameplate Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live EU CE / UKCA Product Conformity Nameplate Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}><span>Model &amp; Electrical / Technical Rating</span><input value={cModel} onChange={(e) => setCModel(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #64748b", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}><span>Manufacturer &amp; Origin Line</span><input value={cMfg} onChange={(e) => setCMfg(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #64748b", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" checked={cShowCe} onChange={(e) => setCShowCe(e.target.checked)} /><span>CE Geometric Mark</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" checked={cShowUkca} onChange={(e) => setCShowUkca(e.target.checked)} /><span>UKCA Mark</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" checked={cShowWeee} onChange={(e) => setCShowWeee(e.target.checked)} /><span>WEEE Wheelie Bin</span></label>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 270, "avery-l7160", "ce-ukca-compliance-nameplate.pdf", "CE UKCA Nameplate")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#3b82f6", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 21-Up A4 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, "ce-ukca-compliance-nameplate.svg")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftSvg(svg, "ce-ukca-compliance-nameplate.svg")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="270"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "italy-conai-environmental-packaging-label") {
    const CONAI_ITEMS: Array<{ id: string; code: string; part: string; stream: string; color: string; bg: string }> = [
      { id: "PAP21", code: "PAP 21", part: "Astuccio / Scatola", stream: "CARTA", color: "#1d4ed8", bg: "#dbeafe" },
      { id: "PAP20", code: "PAP 20", part: "Cartone ondulato", stream: "CARTA", color: "#1d4ed8", bg: "#dbeafe" },
      { id: "LDPE4", code: "LDPE 4", part: "Sacchetto / Pellicola", stream: "PLASTICA", color: "#b45309", bg: "#fef3c7" },
      { id: "PET1", code: "PET 1", part: "Bottiglia / Vaschetta", stream: "PLASTICA", color: "#b45309", bg: "#fef3c7" },
      { id: "PP5", code: "PP 5", part: "Tappo / Coperchio", stream: "PLASTICA", color: "#b45309", bg: "#fef3c7" },
      { id: "GL70", code: "GL 70", part: "Vasetto vetro chiaro", stream: "VETRO", color: "#047857", bg: "#d1fae5" },
      { id: "ALU41", code: "ALU 41", part: "Lattina / Foglio", stream: "METALLI", color: "#475569", bg: "#e2e8f0" },
      { id: "FE40", code: "FE 40", part: "Barattolo acciaio", stream: "METALLI", color: "#475569", bg: "#e2e8f0" },
    ];
    const active = CONAI_ITEMS.filter((i) => conaiSelected.includes(i.id)).slice(0, 4);
    const displayItems = active.length > 0 ? active : [CONAI_ITEMS[0]];
    const toggleConai = (id: string) => {
      setConaiSelected((prev) =>
        prev.includes(id)
          ? prev.length > 1
            ? prev.filter((x) => x !== id)
            : prev
          : [...prev.slice(-3), id]
      );
    };

    const cardW = Math.floor(592 / displayItems.length) - 8;
    const cardsSvg = displayItems
      .map((item, idx) => {
        const cx = 24 + idx * (cardW + 10);
        return `<g>
  <rect x="${cx}" y="76" width="${cardW}" height="156" rx="10" fill="${item.bg}" stroke="${item.color}" stroke-width="2.5"/>
  <text x="${cx + cardW / 2}" y="106" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="700">${escXml(item.part)}</text>
  <rect x="${cx + 12}" y="120" width="${cardW - 24}" height="46" rx="8" fill="#ffffff" stroke="${item.color}" stroke-width="2"/>
  <text x="${cx + cardW / 2}" y="150" text-anchor="middle" fill="${item.color}" font-family="Arial, sans-serif" font-size="22" font-weight="900">${escXml(item.code)}</text>
  <text x="${cx + cardW / 2}" y="192" text-anchor="middle" fill="#334155" font-family="Arial, sans-serif" font-size="11" font-weight="700">RACCOLTA</text>
  <text x="${cx + cardW / 2}" y="214" text-anchor="middle" fill="${item.color}" font-family="Arial, sans-serif" font-size="16" font-weight="900">${escXml(item.stream)}</text>
</g>`;
      })
      .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" width="640" height="310">
  <rect width="640" height="310" rx="14" fill="#ffffff" stroke="#065f46" stroke-width="4"/>
  <rect x="0" y="0" width="214" height="8" fill="#059669"/>
  <rect x="214" y="0" width="212" height="8" fill="#f8fafc"/>
  <rect x="426" y="0" width="214" height="8" fill="#dc2626"/>
  <rect x="0" y="8" width="640" height="48" fill="#064e3b"/>
  <text x="24" y="39" fill="#ffffff" font-family="Arial, sans-serif" font-size="17" font-weight="800">${escXml(conaiBrand.slice(0, 56))}</text>
  ${cardsSvg}
  <rect x="24" y="248" width="592" height="42" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="320" y="274" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="14" font-weight="700">Verifica le disposizioni del tuo Comune · Decisione 97/129/CE (CONAI)</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #022c22 0%, #065f46 58%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(52,211,153,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(16,185,129,0.24)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#a7f3d0", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>Italy CONAI · D.Lgs. 116/2020 Multi-Component Packaging Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live Italy CONAI Environmental Packaging Label Generator (PAP 21 / LDPE 4 / GL 70)</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#a7f3d0", display: "grid", gap: 4 }}><span>Header Banner Text (Italian)</span><input value={conaiBrand} onChange={(e) => setConaiBrand(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #10b981", background: "#022c22", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ fontSize: 12, color: "#a7f3d0", fontWeight: 700 }}><span>Select up to 4 Packaging Components (Decision 97/129/EC):</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 6 }}>
              {CONAI_ITEMS.map((item) => {
                const on = conaiSelected.includes(item.id);
                return (
                  <button key={item.id} type="button" onClick={() => toggleConai(item.id)} style={{ padding: "7px 9px", borderRadius: 8, border: on ? "2px solid #34d399" : "1px solid #334155", background: on ? "rgba(16,185,129,0.28)" : "#0f172a", color: "#fff", fontSize: 12, fontWeight: 700, textAlign: "left", cursor: "pointer" }}>
                    <span>{item.code} · {item.stream}</span>
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 310, "avery-l7160", "italy-conai-packaging-label.pdf", "Italy CONAI Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#10b981", color: "#022c22", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 21-Up A4 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, `italy-conai-${displayItems.map((i) => i.id).join("-").toLowerCase()}.svg`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftSvg(svg, `italy-conai-${displayItems.map((i) => i.id).join("-").toLowerCase()}.svg`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="310"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "eu-ppwr-dpp-digital-product-passport-label") {
    const CAT_LABELS: Record<typeof dppCategory, { badge: string; reg: string }> = {
      battery: { badge: "EU BATTERY PASSPORT · MANDATORY FEB 2027", reg: "Reg. (EU) 2023/1542 · ESPR DPP" },
      textile: { badge: "EU TEXTILE DPP · ESPR ECO-DESIGN", reg: "Reg. (EU) 2024/1781 · Textile Passport" },
      electronics: { badge: "EU ELECTRONICS DPP · REPAIRABILITY & WEEE", reg: "Reg. (EU) 2024/1781 · ESPR DPP" },
      packaging: { badge: "EU PPWR PACKAGING · APPLICABLE AUG 2026", reg: "Reg. (EU) 2025/40 · PPWR Sorting" },
    };
    const catInfo = CAT_LABELS[dppCategory];
    const cleanGtin = dppGtin.replace(/[^0-9]/g, "").slice(0, 14) || "04012345678901";
    const qrUrl = (dppResolver || `https://id.gs1.org/01/${cleanGtin}/21/${dppSerial}`).trim();
    const qrGroup = renderDppQrGroupSvg(qrUrl, 456, 78, 162);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="640" height="280">
  <rect width="640" height="280" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  <rect x="0" y="0" width="640" height="54" rx="12" fill="#0f3d5e"/>
  <text x="24" y="34" fill="#ffffff" font-family="Arial, sans-serif" font-size="16" font-weight="800">${escXml(catInfo.badge)}</text>
  <text x="24" y="88" fill="#0f172a" font-family="Arial, sans-serif" font-size="19" font-weight="800">${escXml(dppProduct.slice(0, 38))}</text>
  <text x="24" y="114" fill="#0f766e" font-family="Arial, sans-serif" font-size="13" font-weight="700">${escXml(catInfo.reg)}</text>
  <line x1="24" y1="128" x2="436" y2="128" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="152" fill="#334155" font-family="Courier New, monospace" font-size="13" font-weight="700">GTIN (01): ${escXml(cleanGtin)}</text>
  <text x="24" y="174" fill="#334155" font-family="Courier New, monospace" font-size="13" font-weight="700">SERIAL (21): ${escXml(dppSerial.slice(0, 26))}</text>
  <rect x="24" y="192" width="412" height="62" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/>
  <text x="36" y="214" fill="#115e59" font-family="Arial, sans-serif" font-size="12" font-weight="800">PPWR PACKAGING &amp; CIRCULARITY DISCLOSURE:</text>
  <text x="36" y="236" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="600">${escXml(dppRecycled.slice(0, 50))}</text>
  ${qrGroup}
  <text x="537" y="258" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="11.5" font-weight="800">SCAN FOR EU DPP</text>
</svg>`;

    content = (
      <section style={{ background: "linear-gradient(135deg, #0b2436 0%, #0f3d5e 58%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(56,189,248,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(14,165,233,0.22)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#bae6fd", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>EU PPWR (2025/40) &amp; ESPR DPP · Real Scannable GS1 Digital Link QR Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live EU Digital Product Passport (DPP) Scannable QR Label Generator</span>
        </h2>
        <div className="ls-gov-split">
          <div style={{ display: "grid", gap: 9 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {(["battery", "textile", "electronics", "packaging"] as const).map((cat) => (
                <button key={cat} type="button" onClick={() => setDppCategory(cat)} style={{ padding: "6px 11px", borderRadius: 8, background: dppCategory === cat ? "#0284c7" : "#0f172a", color: "#fff", border: "1px solid #38bdf8", fontWeight: 700, fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>
                  <span>{cat}</span>
                </button>
              ))}
            </div>
            <label style={{ fontSize: 12, color: "#bae6fd", display: "grid", gap: 3 }}><span>Product / Model Name</span><input value={dppProduct} onChange={(e) => setDppProduct(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #0284c7", background: "#0f172a", color: "#fff", fontSize: 14 }} /></label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <label style={{ fontSize: 12, color: "#bae6fd", display: "grid", gap: 3 }}><span>GTIN (14 digits)</span><input value={dppGtin} onChange={(e) => { setDppGtin(e.target.value); setDppResolver(`https://id.gs1.org/01/${e.target.value.replace(/[^0-9]/g, "")}/21/${dppSerial}`); }} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #0284c7", background: "#0f172a", color: "#fff", fontSize: 13 }} /></label>
              <label style={{ fontSize: 12, color: "#bae6fd", display: "grid", gap: 3 }}><span>Batch / Serial (21)</span><input value={dppSerial} onChange={(e) => { setDppSerial(e.target.value); setDppResolver(`https://id.gs1.org/01/${dppGtin.replace(/[^0-9]/g, "")}/21/${e.target.value}`); }} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #0284c7", background: "#0f172a", color: "#fff", fontSize: 13 }} /></label>
            </div>
            <label style={{ fontSize: 12, color: "#bae6fd", display: "grid", gap: 3 }}><span>GS1 Digital Link / DPP Passport URL (encoded in QR)</span><input value={dppResolver} onChange={(e) => setDppResolver(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #0284c7", background: "#0f172a", color: "#fff", fontSize: 13 }} /></label>
            <label style={{ fontSize: 12, color: "#bae6fd", display: "grid", gap: 3 }}><span>PPWR Recycled Content / Material Statement</span><input value={dppRecycled} onChange={(e) => setDppRecycled(e.target.value)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #0284c7", background: "#0f172a", color: "#fff", fontSize: 13 }} /></label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button type="button" disabled={busy} onClick={() => void handleGatedPdf(svg, 640, 280, "avery-l7160", `eu-dpp-qr-label-${dppCategory}.pdf`, "EU DPP QR Label")} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 15px", borderRadius: 10, background: "#0ea5e9", color: "#082f49", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
                <FileText size={15} aria-hidden="true" />
                <span>Clean 21-Up A4 PDF (1 Credit)</span>
              </button>
              <button type="button" disabled={busy} onClick={() => void handleGatedSvg(svg, `eu-dpp-qr-label-${dppCategory}.svg`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.28)", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                <Download size={15} aria-hidden="true" />
                <span>Clean Vector SVG (1 Credit)</span>
              </button>
              <button type="button" onClick={() => handleFreeDraftSvg(svg, `eu-dpp-qr-label-${dppCategory}.svg`)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.22)", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                <Download size={14} aria-hidden="true" />
                <span>Free Watermarked Draft</span>
              </button>
            </div>
          </div>
          <div className="ls-canvas-stage" style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="280"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (!content) return null;

  const isNutritionDedicated =
    slug === "australia-fsanz-nutrition-panel-maker" ||
    slug === "dietary-supplement-facts-maker" ||
    slug === "canada-fop-nutrition-symbol-generator" ||
    slug === "pet-food-guaranteed-analysis-label";

  const applyComplianceFields = (fields: Record<string, unknown>) => {
    if (typeof fields.gProduct === "string") setGProduct(fields.gProduct);
    if (typeof fields.gBatch === "string") setGBatch(fields.gBatch);
    if (typeof fields.gMfg === "string") setGMfg(fields.gMfg);
    if (typeof fields.gEurp === "string") setGEurp(fields.gEurp);
    if (typeof fields.gLang === "string" && GPSR_WARNINGS[fields.gLang]) setGLang(fields.gLang);
    if (typeof fields.oChem === "string") setOChem(fields.oChem);
    if (typeof fields.oCas === "string") setOCas(fields.oCas);
    if (fields.oSignal === "DANGER" || fields.oSignal === "WARNING") setOSignal(fields.oSignal);
    if (typeof fields.oFlammable === "boolean") setOFlammable(fields.oFlammable);
    if (typeof fields.oIrritant === "boolean") setOIrritant(fields.oIrritant);
    if (typeof fields.oCorrosive === "boolean") setOCorrosive(fields.oCorrosive);
    if (typeof fields.oHazard === "string") setOHazard(fields.oHazard);
    if (typeof fields.tBrand === "string") setTBrand(fields.tBrand);
    if (typeof fields.tIdu === "string") setTIdu(fields.tIdu);
    if (fields.tStream === "emballage" || fields.tStream === "textile" || fields.tStream === "papier") setTStream(fields.tStream);
    if (typeof fields.cModel === "string") setCModel(fields.cModel);
    if (typeof fields.cMfg === "string") setCMfg(fields.cMfg);
    if (typeof fields.cShowCe === "boolean") setCShowCe(fields.cShowCe);
    if (typeof fields.cShowUkca === "boolean") setCShowUkca(fields.cShowUkca);
    if (typeof fields.cShowWeee === "boolean") setCShowWeee(fields.cShowWeee);
    if (typeof fields.conaiBrand === "string") setConaiBrand(fields.conaiBrand);
    if (Array.isArray(fields.conaiSelected)) {
      const clean = fields.conaiSelected.filter((x): x is string => typeof x === "string");
      if (clean.length > 0) setConaiSelected(clean);
    }
    if (fields.dppCategory === "battery" || fields.dppCategory === "textile" || fields.dppCategory === "electronics" || fields.dppCategory === "packaging") setDppCategory(fields.dppCategory);
    if (typeof fields.dppProduct === "string") setDppProduct(fields.dppProduct);
    if (typeof fields.dppGtin === "string") setDppGtin(fields.dppGtin);
    if (typeof fields.dppSerial === "string") setDppSerial(fields.dppSerial);
    if (typeof fields.dppRecycled === "string") setDppRecycled(fields.dppRecycled);
    if (typeof fields.fbaCode === "string") setFbaCode(fields.fbaCode);
    if (typeof fields.fbaTitle === "string") setFbaTitle(fields.fbaTitle);
    if (typeof fields.fbaCondition === "string") setFbaCondition(fields.fbaCondition);
    if (typeof fields.fbaExpiry === "string") setFbaExpiry(fields.fbaExpiry);
    if (typeof fields.auProduct === "string") setAuProduct(fields.auProduct);
    if (typeof fields.auServings === "string") setAuServings(fields.auServings);
    if (typeof fields.auServSize === "string") setAuServSize(fields.auServSize);
    if (typeof fields.auEnergyKj === "string") setAuEnergyKj(fields.auEnergyKj);
    if (typeof fields.auProtein === "string") setAuProtein(fields.auProtein);
    if (typeof fields.auFat === "string") setAuFat(fields.auFat);
    if (typeof fields.auSatFat === "string") setAuSatFat(fields.auSatFat);
    if (typeof fields.auCarb === "string") setAuCarb(fields.auCarb);
    if (typeof fields.auSugars === "string") setAuSugars(fields.auSugars);
    if (typeof fields.auSodiumMg === "string") setAuSodiumMg(fields.auSodiumMg);
    if (typeof fields.auOriginPct === "string") setAuOriginPct(fields.auOriginPct);
    if (typeof fields.auIngredients === "string") setAuIngredients(fields.auIngredients);
    if (typeof fields.petProduct === "string") setPetProduct(fields.petProduct);
    if (fields.petSpecies === "Dog" || fields.petSpecies === "Cat") setPetSpecies(fields.petSpecies);
    if (typeof fields.petProtein === "string") setPetProtein(fields.petProtein);
    if (typeof fields.petFat === "string") setPetFat(fields.petFat);
    if (typeof fields.petFiber === "string") setPetFiber(fields.petFiber);
    if (typeof fields.petMoisture === "string") setPetMoisture(fields.petMoisture);
    if (typeof fields.petKcalKg === "string") setPetKcalKg(fields.petKcalKg);
    if (typeof fields.petKcalUnit === "string") setPetKcalUnit(fields.petKcalUnit);
    if (typeof fields.petIngredients === "string") setPetIngredients(fields.petIngredients);
    if (typeof fields.supProduct === "string") setSupProduct(fields.supProduct);
    if (typeof fields.supServSize === "string") setSupServSize(fields.supServSize);
    if (typeof fields.supServCount === "string") setSupServCount(fields.supServCount);
    if (typeof fields.supRow1Name === "string") setSupRow1Name(fields.supRow1Name);
    if (typeof fields.supRow1Amt === "string") setSupRow1Amt(fields.supRow1Amt);
    if (typeof fields.supRow1Dv === "string") setSupRow1Dv(fields.supRow1Dv);
    if (typeof fields.supRow2Name === "string") setSupRow2Name(fields.supRow2Name);
    if (typeof fields.supRow2Amt === "string") setSupRow2Amt(fields.supRow2Amt);
    if (typeof fields.supRow2Dv === "string") setSupRow2Dv(fields.supRow2Dv);
    if (typeof fields.supRow3Name === "string") setSupRow3Name(fields.supRow3Name);
    if (typeof fields.supRow3Amt === "string") setSupRow3Amt(fields.supRow3Amt);
    if (typeof fields.supRow3Dv === "string") setSupRow3Dv(fields.supRow3Dv);
    if (typeof fields.supOther === "string") setSupOther(fields.supOther);
    if (typeof fields.caProduct === "string") setCaProduct(fields.caProduct);
    if (typeof fields.caSatFat === "boolean") setCaSatFat(fields.caSatFat);
    if (typeof fields.caSugars === "boolean") setCaSugars(fields.caSugars);
    if (typeof fields.caSodium === "boolean") setCaSodium(fields.caSodium);
  };

  const runGovAiFill = async (overrideImageDataUrl?: string) => {
    if (!govAiPrompt.trim() && !overrideImageDataUrl) {
      setGovAiMsg("Paste a product listing, SDS safety sheet, or upload a supplier spec photo first.");
      return;
    }
    setGovAiBusy(true);
    setGovAiMsg(null);
    try {
      const res = await fetch("/api/ai/compliance-fill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          prompt: govAiPrompt.trim() || undefined,
          imageDataUrl: overrideImageDataUrl || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        fields?: Record<string, unknown>;
        source?: string;
        error?: string;
      };
      if (!res.ok || !data.fields) {
        setGovAiMsg(data.error || "Unable to extract compliance fields.");
        return;
      }
      applyComplianceFields(data.fields);
      setGovAiMsg(
        `✓ AI auto-filled your live compliance label below (${data.source === "ai" ? "Live Gemini AI" : "Smart Parser"}). Review & export 300 DPI PDF/SVG.`
      );
    } catch {
      setGovAiMsg("Network error during AI compliance fill.");
    } finally {
      setGovAiBusy(false);
    }
  };

  const handleGovAiPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        void runGovAiFill(compact);
      };
      img.onerror = () => void runGovAiFill(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="ls-gov-builder">
      {/* Unified 2-Tab Dual-Engine Bar across all 11 Compliance Label Builders */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 12,
          padding: "8px 10px",
          borderRadius: 12,
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
        }}
      >
        <div role="tablist" aria-label="Compliance Builder Mode" style={{ display: "inline-flex", gap: 4, background: "#e2e8f0", padding: 3, borderRadius: 9 }}>
          <button
            type="button"
            role="tab"
            aria-selected={govTab === "direct"}
            onClick={() => setGovTab("direct")}
            style={{
              padding: "7px 12px",
              borderRadius: 7,
              border: "none",
              background: govTab === "direct" ? "#ffffff" : "transparent",
              color: govTab === "direct" ? "#0f172a" : "#475569",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            <span>Direct Label Editor</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={govTab === "ai"}
            onClick={() => setGovTab("ai")}
            style={{
              padding: "7px 12px",
              borderRadius: 7,
              border: "none",
              background: govTab === "ai" ? "#ffffff" : "transparent",
              color: govTab === "ai" ? "#b45309" : "#475569",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>AI Smart Compliance Fill</span>
          </button>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>
          Draft auto-saved locally · 300 DPI Vector Ready
        </span>
      </div>

      {govTab === "ai" && (
        <div
          style={{
            marginBottom: 14,
            padding: "14px 16px",
            borderRadius: 14,
            background: "#fffbeb",
            border: "1px solid #fcd34d",
            display: "grid",
            gap: 10,
          }}
        >
          <label htmlFor="ls-gov-ai-input" style={{ fontSize: 13, fontWeight: 800, color: "#92400e" }}>
            Paste Product Listing, SDS Safety Sheet, or Supplier Specs — AI Auto-Fills Every Field Below
          </label>
          <textarea
            id="ls-gov-ai-input"
            rows={3}
            value={govAiPrompt}
            onChange={(e) => setGovAiPrompt(e.target.value)}
            placeholder="e.g. Paste Amazon product details, SDS hazard lines, supplement COA, or EU manufacturer + Responsible Person address..."
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #f59e0b",
              background: "#fff",
              color: "#0f172a",
              fontSize: 13.5,
              fontFamily: "inherit",
            }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button
              type="button"
              disabled={govAiBusy}
              onClick={() => void runGovAiFill()}
              style={{
                padding: "9px 16px",
                borderRadius: 9,
                border: "none",
                background: "#b45309",
                color: "#fff",
                fontWeight: 700,
                fontSize: 13.5,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{govAiBusy ? "Extracting..." : "AI Auto-Fill Live Label"}</span>
            </button>
            <label
              style={{
                padding: "9px 14px",
                borderRadius: 9,
                border: "1px solid #d97706",
                background: "#fff",
                color: "#92400e",
                fontWeight: 700,
                fontSize: 13,
                cursor: govAiBusy ? "not-allowed" : "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Upload size={14} aria-hidden="true" />
              <span>Scan Spec Sheet Photo (AI Vision)</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" disabled={govAiBusy} onChange={handleGovAiPhoto} style={{ display: "none" }} />
            </label>
          </div>
          {govAiMsg && (
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#065f46" }}>{govAiMsg}</div>
          )}
        </div>
      )}

      {content}
      {exportNotice && (
        <div className="ls-notice ls-notice-ok" style={{ marginBottom: 18 }}>
          <span>{exportNotice}</span>
        </div>
      )}
      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        deliverableLabel={paywallLabel}
        competitorAnchor={
          isNutritionDedicated
            ? "Beats ReciPal ($29 single recipe / $59/mo) & FoodLabelMaker ($49/mo)"
            : "Beats $49/mo barcode & compliance label software — pay $19 once for 15 clean SKUs"
        }
        previewSummary={{
          badge: `300 DPI COMPLIANCE SHEET · ${slug.slice(0, 24).toUpperCase()}`,
          headline: paywallLabel || "Compliance Label & Barcode Sheet Ready",
          lines: [
            "✓ Exact ISO barcode / QR / statutory regulatory layout",
            "✓ 300 DPI Avery 5160 / 5163 / L7160 sheet PDF + Vector SVG",
            "✓ Commercial retail & Amazon FBA print license included",
          ],
          watermarkText: "WATERMARK REMOVED ON UNLOCK",
        }}
        onFallbackDraft={paywallFallback}
      />
    </div>
  );
}
