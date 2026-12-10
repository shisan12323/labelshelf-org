"use client";

import { useState } from "react";
import { Download, ShieldCheck } from "lucide-react";
import { renderDppQrGroupSvg } from "@/lib/dpp-qr";

function escXml(s: string): string {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function downloadSvg(svg: string, filename: string) {
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const u = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = u;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1200);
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

  // Italy CONAI Environmental Packaging state
  const [conaiBrand, setConaiBrand] = useState("RACCOLTA DIFFERENZIATA · ITALIA (D.Lgs. 116/2020)");
  const [conaiSelected, setConaiSelected] = useState<string[]>(["PAP21", "LDPE4", "GL70"]);

  // EU PPWR / ESPR Digital Product Passport (DPP) QR state
  const [dppCategory, setDppCategory] = useState<"battery" | "textile" | "electronics" | "packaging">("battery");
  const [dppProduct, setDppProduct] = useState("LFP-48V-100Ah Industrial Battery Pack");
  const [dppGtin, setDppGtin] = useState("04012345678901");
  const [dppSerial, setDppSerial] = useState("EU27-B004819");
  const [dppResolver, setDppResolver] = useState("https://id.gs1.org/01/04012345678901/21/EU27-B004819");
  const [dppRecycled, setDppRecycled] = useState("35% Post-Consumer Recycled · PAP 20");

  if (slug === "eu-gpsr-product-safety-label-maker") {
    const warnObj = GPSR_WARNINGS[gLang] || GPSR_WARNINGS.en;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
  <rect width="640" height="360" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  <rect x="0" y="0" width="640" height="54" rx="12" fill="#0f172a"/>
  <text x="24" y="34" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="700">EU GPSR (Reg. 2023/988) · PRODUCT SAFETY &amp; TRACEABILITY LABEL</text>
  <text x="24" y="88" fill="#0f172a" font-family="Arial, sans-serif" font-size="21" font-weight="800">${escXml(gProduct.slice(0, 52))}</text>
  <text x="24" y="114" fill="#475569" font-family="Courier New, monospace" font-size="14" font-weight="700">${escXml(gBatch.slice(0, 62))}</text>
  <line x1="24" y1="130" x2="616" y2="130" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="156" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="700">MANUFACTURER:</text>
  <text x="150" y="156" fill="#334155" font-family="Arial, sans-serif" font-size="13">${escXml(gMfg.slice(0, 62))}</text>
  <rect x="24" y="172" width="592" height="52" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
  <text x="38" y="193" fill="#1e3a8a" font-family="Arial, sans-serif" font-size="12" font-weight="800">EU RESPONSIBLE PERSON (EURP · ART. 16 GPSR):</text>
  <text x="38" y="213" fill="#0f172a" font-family="Arial, sans-serif" font-size="12.5" font-weight="600">${escXml(gEurp.slice(0, 74))}</text>
  <rect x="24" y="240" width="592" height="94" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="2"/>
  <polygon points="56,264 78,304 34,304" fill="#dc2626"/>
  <text x="56" y="298" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="900">!</text>
  <text x="96" y="272" fill="#991b1b" font-family="Arial, sans-serif" font-size="13" font-weight="800">SAFETY WARNING (${escXml(gLang.toUpperCase())})</text>
  <text x="96" y="295" fill="#1f2937" font-family="Arial, sans-serif" font-size="13">${escXml(warnObj.text.slice(0, 66))}</text>
  <text x="96" y="315" fill="#1f2937" font-family="Arial, sans-serif" font-size="13">${escXml(warnObj.text.slice(66, 132))}</text>
</svg>`;

    return (
      <section style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #111827 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(96,165,250,0.4)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(59,130,246,0.24)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#bfdbfe", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>EU GPSR (Regulation 2023/988) · Live Multilingual Label Engine</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live EU GPSR Product Safety &amp; EU Responsible Person (EURP) Label Generator</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>Product Name &amp; Model #</span>
              <input value={gProduct} onChange={(e) => setGProduct(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>Batch / Serial Number</span>
              <input value={gBatch} onChange={(e) => setGBatch(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>Manufacturer Name &amp; Postal Address</span>
              <input value={gMfg} onChange={(e) => setGMfg(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>EU Responsible Person (EURP Name, EU Address &amp; Email)</span>
              <input value={gEurp} onChange={(e) => setGEurp(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {Object.entries(GPSR_WARNINGS).map(([code, obj]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setGLang(code)}
                  style={{ padding: "6px 10px", borderRadius: 8, border: gLang === code ? "2px solid #60a5fa" : "1px solid #475569", background: gLang === code ? "#1d4ed8" : "#0f172a", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                >
                  <span>{obj.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => downloadSvg(svg, `eu-gpsr-label-${gLang}.svg`)}
              style={{ marginTop: 4, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: 10, background: "#2563eb", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}
            >
              <Download size={15} aria-hidden="true" />
              <span>Download Print-Ready GPSR Vector SVG</span>
            </button>
          </div>
          <div style={{ background: "#f8fafc", padding: 14, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ width: "100%" }} dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="360"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "osha-ghs-secondary-container-label") {
    const diamonds: string[] = [];
    const active = [
      oFlammable ? "FLAME" : null,
      oIrritant ? "!" : null,
      oCorrosive ? "CORR" : null,
    ].filter(Boolean) as string[];
    active.forEach((sym, i) => {
      const cx = 490 + i * 54 - (active.length - 1) * 24;
      const cy = 112;
      diamonds.push(
        `<polygon points="${cx},${cy - 34} ${cx + 34},${cy} ${cx},${cy + 34} ${cx - 34},${cy}" fill="#ffffff" stroke="#dc2626" stroke-width="5"/>` +
          `<text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="${sym === "!" ? 30 : 12}" font-weight="900">${sym}</text>`
      );
    });

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" width="640" height="340">
  <rect width="640" height="340" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="5"/>
  <rect x="0" y="0" width="640" height="58" fill="${oSignal === "DANGER" ? "#dc2626" : "#d97706"}"/>
  <text x="24" y="39" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="900">${oSignal}  ·  OSHA HCS 2024 (29 CFR 1910.1200)</text>
  <text x="24" y="96" fill="#0f172a" font-family="Arial, sans-serif" font-size="24" font-weight="900">${escXml(oChem.slice(0, 32))}</text>
  <text x="24" y="122" fill="#475569" font-family="Courier New, monospace" font-size="14" font-weight="700">${escXml(oCas.slice(0, 44))}</text>
  ${diamonds.join("")}
  <line x1="24" y1="162" x2="616" y2="162" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="190" fill="#991b1b" font-family="Arial, sans-serif" font-size="14" font-weight="800">HAZARD &amp; PRECAUTIONARY STATEMENTS:</text>
  <text x="24" y="216" fill="#0f172a" font-family="Arial, sans-serif" font-size="14">${escXml(oHazard.slice(0, 68))}</text>
  <text x="24" y="238" fill="#0f172a" font-family="Arial, sans-serif" font-size="14">${escXml(oHazard.slice(68, 136))}</text>
  <rect x="24" y="266" width="592" height="48" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="38" y="295" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="700">SECONDARY CONTAINER — CONSULT MASTER SDS FOR FIRST AID &amp; PPE REQUIREMENTS</text>
</svg>`;

    return (
      <section style={{ background: "linear-gradient(135deg, #271212 0%, #7f1d1d 55%, #18181b 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(248,113,113,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(239,68,68,0.26)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#fecaca", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>US OSHA HCS 2024 (29 CFR 1910.1200) · Live Secondary Container GHS Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live OSHA Secondary Container Spray-Bottle &amp; Drum GHS Label Generator</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}>
              <span>Chemical / Product Identifier</span>
              <input value={oChem} onChange={(e) => setOChem(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #991b1b", background: "#18181b", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}>
              <span>CAS # / Workplace Department</span>
              <input value={oCas} onChange={(e) => setOCas(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #991b1b", background: "#18181b", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={() => setOSignal("DANGER")} style={{ padding: "6px 12px", borderRadius: 8, background: oSignal === "DANGER" ? "#dc2626" : "#27272a", color: "#fff", border: "1px solid #f87171", fontWeight: 800, cursor: "pointer" }}><span>DANGER</span></button>
              <button type="button" onClick={() => setOSignal("WARNING")} style={{ padding: "6px 12px", borderRadius: 8, background: oSignal === "WARNING" ? "#d97706" : "#27272a", color: "#fff", border: "1px solid #fbbf24", fontWeight: 800, cursor: "pointer" }}><span>WARNING</span></button>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}><input type="checkbox" checked={oFlammable} onChange={(e) => setOFlammable(e.target.checked)} /><span>GHS02 Flame</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}><input type="checkbox" checked={oIrritant} onChange={(e) => setOIrritant(e.target.checked)} /><span>GHS07 Exclamation</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}><input type="checkbox" checked={oCorrosive} onChange={(e) => setOCorrosive(e.target.checked)} /><span>GHS05 Corrosive</span></label>
            </div>
            <label style={{ fontSize: 12, color: "#fecaca", display: "grid", gap: 4 }}>
              <span>SDS Section 2 Hazard &amp; Precautionary Statements</span>
              <input value={oHazard} onChange={(e) => setOHazard(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #991b1b", background: "#18181b", color: "#fff", fontSize: 14 }} />
            </label>
            <button type="button" onClick={() => downloadSvg(svg, "osha-ghs-secondary-container.svg")} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: 10, background: "#dc2626", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
              <Download size={15} aria-hidden="true" />
              <span>Download OSHA GHS Label Vector SVG</span>
            </button>
          </div>
          <div style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="340"', 'style="width:100%;height:auto;display:block;"') }} />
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
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="640" height="280">
  <rect width="640" height="280" rx="12" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  <rect x="18" y="18" width="94" height="94" rx="10" fill="#0f172a"/>
  <text x="65" y="54" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="14" font-weight="800">FR</text>
  <text x="65" y="84" text-anchor="middle" fill="#38bdf8" font-family="Arial, sans-serif" font-size="13" font-weight="700">TRIMAN</text>
  <text x="132" y="48" fill="#0f172a" font-family="Arial, sans-serif" font-size="22" font-weight="900">PENSEZ AU TRI !  ·  INFO-TRI FRANCE</text>
  <text x="132" y="76" fill="#0369a1" font-family="Arial, sans-serif" font-size="15" font-weight="700">${escXml(streamCopy)}</text>
  <text x="132" y="102" fill="#475569" font-family="Courier New, monospace" font-size="14" font-weight="700">${escXml(tIdu)}</text>
  <line x1="18" y1="132" x2="622" y2="132" stroke="#cbd5e1" stroke-width="2"/>
  <text x="24" y="166" fill="#0f172a" font-family="Arial, sans-serif" font-size="16" font-weight="700">${escXml(tBrand)}</text>
  <text x="24" y="196" fill="#334155" font-family="Arial, sans-serif" font-size="13.5">Loi AGEC (Art. L541-9-3 Code de l'environnement) — Consigne pouvant varier localement : www.consignesdetri.fr</text>
  <rect x="24" y="216" width="592" height="42" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
  <text x="40" y="242" fill="#0f766e" font-family="Arial, sans-serif" font-size="13" font-weight="800">✓ VERIFY OFFICIAL CITEO / REFASHION VECTOR SPECS BEFORE MASS PACKAGING PRINT</text>
</svg>`;
    return (
      <section style={{ background: "linear-gradient(135deg, #06282e 0%, #0f766e 55%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(45,212,191,0.4)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(20,184,166,0.22)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#99f6e4", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>France AGEC Law · EPR Triman &amp; Info-Tri Layout Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live France EPR Triman &amp; Info-Tri Sorting Block Generator</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
              <span>Brand &amp; Packaging Description</span>
              <input value={tBrand} onChange={(e) => setTBrand(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #0d9488", background: "#042f2e", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
              <span>French EPR Unique Identifier (IDU)</span>
              <input value={tIdu} onChange={(e) => setTIdu(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #0d9488", background: "#042f2e", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "flex", gap: 8 }}>
              {(["emballage", "textile", "papier"] as const).map((st) => (
                <button key={st} type="button" onClick={() => setTStream(st)} style={{ padding: "6px 12px", borderRadius: 8, background: tStream === st ? "#0d9488" : "#042f2e", color: "#fff", border: "1px solid #5eead4", fontWeight: 700, cursor: "pointer", textTransform: "capitalize" }}>
                  <span>{st}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => downloadSvg(svg, `france-epr-infotri-${tStream}.svg`)} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: 10, background: "#14b8a6", color: "#042f2e", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
              <Download size={15} aria-hidden="true" />
              <span>Download Info-Tri Layout SVG</span>
            </button>
          </div>
          <div style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="280"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  if (slug === "eu-ce-ukca-compliance-product-label") {
    const marks: string[] = [];
    let mx = 34;
    if (cShowCe) {
      marks.push(`<rect x="${mx}" y="176" width="84" height="58" rx="8" fill="#0f172a"/><text x="${mx + 42}" y="216" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="34" font-weight="900">CE</text>`);
      mx += 98;
    }
    if (cShowUkca) {
      marks.push(`<rect x="${mx}" y="176" width="112" height="58" rx="8" fill="#1e293b"/><text x="${mx + 56}" y="213" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="900">UKCA</text>`);
      mx += 126;
    }
    if (cShowWeee) {
      marks.push(`<rect x="${mx}" y="176" width="128" height="58" rx="8" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/><text x="${mx + 64}" y="202" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="13" font-weight="800">WEEE 2012/19</text><text x="${mx + 64}" y="220" text-anchor="middle" fill="#b91c1c" font-family="Arial, sans-serif" font-size="11.5" font-weight="700">NO HOUSEHOLD BIN</text>`);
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
    return (
      <section style={{ background: "linear-gradient(135deg, #18181b 0%, #334155 60%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(148,163,184,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(148,163,184,0.2)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#e2e8f0", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>EU CE + UK UKCA + WEEE · Live Rating Nameplate Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live EU CE / UKCA Product Conformity Nameplate Generator</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>Model &amp; Electrical / Technical Rating</span>
              <input value={cModel} onChange={(e) => setCModel(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #64748b", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <label style={{ fontSize: 12, color: "#cbd5e1", display: "grid", gap: 4 }}>
              <span>Manufacturer &amp; Origin Line</span>
              <input value={cMfg} onChange={(e) => setCMfg(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #64748b", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" checked={cShowCe} onChange={(e) => setCShowCe(e.target.checked)} /><span>CE Mark</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" checked={cShowUkca} onChange={(e) => setCShowUkca(e.target.checked)} /><span>UKCA Mark</span></label>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" checked={cShowWeee} onChange={(e) => setCShowWeee(e.target.checked)} /><span>WEEE Notice</span></label>
            </div>
            <button type="button" onClick={() => downloadSvg(svg, "ce-ukca-compliance-nameplate.svg")} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: 10, background: "#3b82f6", color: "#fff", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
              <Download size={15} aria-hidden="true" />
              <span>Download CE / UKCA Nameplate SVG</span>
            </button>
          </div>
          <div style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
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

    return (
      <section style={{ background: "linear-gradient(135deg, #022c22 0%, #065f46 58%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(52,211,153,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(16,185,129,0.24)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#a7f3d0", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>Italy CONAI · D.Lgs. 116/2020 Multi-Component Packaging Builder</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live Italy CONAI Environmental Packaging Label Generator (PAP 21 / LDPE 4 / GL 70)</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <label style={{ fontSize: 12, color: "#a7f3d0", display: "grid", gap: 4 }}>
              <span>Header Banner Text (Italian)</span>
              <input value={conaiBrand} onChange={(e) => setConaiBrand(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #10b981", background: "#022c22", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ fontSize: 12, color: "#a7f3d0", fontWeight: 700 }}>
              <span>Select up to 4 Packaging Components (Decision 97/129/EC):</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 6 }}>
              {CONAI_ITEMS.map((item) => {
                const on = conaiSelected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleConai(item.id)}
                    style={{
                      padding: "7px 9px",
                      borderRadius: 8,
                      border: on ? "2px solid #34d399" : "1px solid #334155",
                      background: on ? "rgba(16,185,129,0.28)" : "#0f172a",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 700,
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span>{item.code} · {item.stream}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={() => downloadSvg(svg, `italy-conai-${displayItems.map((i) => i.id).join("-").toLowerCase()}.svg`)} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: 10, background: "#10b981", color: "#022c22", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
              <Download size={15} aria-hidden="true" />
              <span>Download CONAI Packaging Label SVG</span>
            </button>
          </div>
          <div style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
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

    return (
      <section style={{ background: "linear-gradient(135deg, #082f49 0%, #115e59 58%, #0f172a 100%)", color: "#fff", borderRadius: 18, padding: "24px 26px", marginBottom: 24, border: "1px solid rgba(45,212,191,0.45)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(20,184,166,0.22)", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "#99f6e4", marginBottom: 10 }}>
          <ShieldCheck size={14} aria-hidden="true" />
          <span>EU PPWR (2025/40) &amp; ESPR DPP · Live Scannable GS1 Digital Link QR Engine</span>
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "1.35rem", fontWeight: 800 }}>
          <span>Live EU Digital Product Passport (DPP) &amp; PPWR QR Label Generator</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(["battery", "textile", "electronics", "packaging"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDppCategory(cat)}
                  style={{ padding: "6px 10px", borderRadius: 8, border: dppCategory === cat ? "2px solid #2dd4bf" : "1px solid #334155", background: dppCategory === cat ? "#0f766e" : "#0f172a", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "capitalize" }}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
              <span>Product Name / Model</span>
              <input value={dppProduct} onChange={(e) => setDppProduct(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #14b8a6", background: "#0f172a", color: "#fff", fontSize: 14 }} />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
                <span>GTIN-14</span>
                <input
                  value={dppGtin}
                  onChange={(e) => {
                    const g = e.target.value;
                    setDppGtin(g);
                    setDppResolver(`https://id.gs1.org/01/${g.replace(/[^0-9]/g, "")}/21/${dppSerial}`);
                  }}
                  style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #14b8a6", background: "#0f172a", color: "#fff", fontSize: 14 }}
                />
              </label>
              <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
                <span>Serial / Batch (AI 21)</span>
                <input
                  value={dppSerial}
                  onChange={(e) => {
                    const s = e.target.value;
                    setDppSerial(s);
                    setDppResolver(`https://id.gs1.org/01/${cleanGtin}/21/${s}`);
                  }}
                  style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #14b8a6", background: "#0f172a", color: "#fff", fontSize: 14 }}
                />
              </label>
            </div>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
              <span>DPP QR URL (GS1 Digital Link or Custom Resolver)</span>
              <input value={dppResolver} onChange={(e) => setDppResolver(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #14b8a6", background: "#0f172a", color: "#fff", fontSize: 13 }} />
            </label>
            <label style={{ fontSize: 12, color: "#ccfbf1", display: "grid", gap: 4 }}>
              <span>PPWR Recycled Content &amp; Packaging Code</span>
              <input value={dppRecycled} onChange={(e) => setDppRecycled(e.target.value)} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #14b8a6", background: "#0f172a", color: "#fff", fontSize: 13 }} />
            </label>
            <button type="button" onClick={() => downloadSvg(svg, `eu-dpp-ppwr-${dppCategory}-${cleanGtin}.svg`)} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: 10, background: "#14b8a6", color: "#042f2e", border: "none", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}>
              <Download size={15} aria-hidden="true" />
              <span>Download Scannable EU DPP / PPWR SVG</span>
            </button>
          </div>
          <div style={{ background: "#f8fafc", padding: 14, borderRadius: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: svg.replace('width="640" height="280"', 'style="width:100%;height:auto;display:block;"') }} />
          </div>
        </div>
      </section>
    );
  }

  return null;
}
