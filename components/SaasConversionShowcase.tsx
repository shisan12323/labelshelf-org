"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Lock, Printer, ShieldCheck, Sparkles, X } from "lucide-react";

const DEMO_STEPS = [
  {
    step: "01",
    title: "Enter Recipe, FNSKU, or Compliance Fields",
    badge: "USDA · BLS 4.0 · MEXT",
    previewTitle: "Formula Engine · Real-Time Calculations",
    lines: ["180g Oats + 55g Maple + 45g Walnuts → Auto-Sorted", "EU-14 / FDA-9 Allergens Auto-Bolded (TREE NUTS)", "Code 128B Barcode / GS1 DPP QR Live Encoded"],
  },
  {
    step: "02",
    title: "Inspect Exact Layout & Print Free Proof",
    badge: "Free Watermarked Draft",
    previewTitle: "300 DPI Pre-Flight Verification",
    lines: ["✓ Exact Typography & Statutory Panel Proportions", "✓ Avery 5160 / 5163 / L7160 / A-One Grid Alignment", "✓ Zero Account Required to Test Before Buying"],
  },
  {
    step: "03",
    title: "Unlock Clean 300 DPI Sheet PDF & Vector SVG",
    badge: "One-Time From $19",
    previewTitle: "Commercial Retail Packaging Ready",
    lines: ["✓ Unwatermarked 300 DPI Multi-Up Print PDF", "✓ Crisp Vector SVG for Roll Printers & Die-Cut", "✓ Permanent Credit Pack · Zero Monthly Fees"],
  },
];

export function SaasConversionShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const current = DEMO_STEPS[active];

  return (
    <section className="ls-cro-band" aria-label="Label workflow and one-time buyout comparison">
      <div className="ls-trust-strip">
        <div className="ls-trust-item">
          <Printer size={15} color="#3f6212" aria-hidden="true" />
          <span><strong>True 300 DPI Sheets</strong> — Avery, A-One &amp; Roll SVG</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>7-Day Money-Back Guarantee</strong> — Print Risk-Free</span>
        </div>
        <div className="ls-trust-item">
          <Lock size={15} color="#3f6212" aria-hidden="true" />
          <span><strong>Private Browser Engine</strong> — Recipes Stay Yours</span>
        </div>
        <div className="ls-trust-item">
          <Sparkles size={15} color="#b45309" aria-hidden="true" />
          <span><strong>$19 One-Time (15 SKUs)</strong> — Beats $59/mo Suites</span>
        </div>
      </div>

      <div className="ls-cro-grid">
        <div className="ls-demo-card">
          <div className="ls-demo-head">
            <span className="ls-badge">Interactive 3-Step Studio</span>
            <span style={{ fontSize: 12, color: "#78716c", fontWeight: 600 }}>Free Proof → Clean 300 DPI Export</span>
          </div>
          <div className="ls-demo-tabs" role="tablist">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                role="tab"
                aria-selected={active === idx}
                className={`ls-demo-tab ${active === idx ? "ls-demo-tab-active" : ""}`}
                onClick={() => setActive(idx)}
              >
                <span className="ls-demo-num">{s.step}</span>
                <span>{s.title}</span>
              </button>
            ))}
          </div>
          <div className="ls-demo-screen">
            <div className="ls-demo-screen-bar">
              <span className="ls-demo-dot" />
              <span className="ls-demo-dot" />
              <span className="ls-demo-dot" />
              <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 700, color: "#f5f5f4" }}>{current.previewTitle}</span>
              <span className="ls-demo-pill">{current.badge}</span>
            </div>
            <div className="ls-demo-lines">
              {current.lines.map((line) => (
                <div key={line} className="ls-demo-line">
                  <CheckCircle2 size={14} color="#a3e635" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ls-compare-card">
          <div className="ls-demo-head">
            <span className="ls-badge" style={{ background: "#ecfccb", color: "#3f6212", borderColor: "#bef264" }}>Why Makers Switch</span>
            <span style={{ fontSize: 12, color: "#3f6212", fontWeight: 700 }}>Save $500+/year</span>
          </div>
          <h3 className="ls-h3" style={{ margin: "6px 0 12px" }}>
            LabelShelf ($19 Once) vs. Monthly Nutrition &amp; Compliance SaaS
          </h3>
          <div className="ls-compare-table">
            <div className="ls-compare-row ls-compare-header">
              <span>Capability</span>
              <span>LabelShelf ($19 Once)</span>
              <span>Typical SaaS ($59–$149/mo)</span>
            </div>
            <div className="ls-compare-row">
              <span>Pricing Model</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> 15 SKUs for $19 forever</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> $29/label or $59+/mo</span>
            </div>
            <div className="ls-compare-row">
              <span>Sheet Imposition</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> Built-in Avery &amp; A-One PDF</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Single PNG only</span>
            </div>
            <div className="ls-compare-row">
              <span>Non-Food &amp; EU Mandates</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> Food, CLP, FBA, GPSR, DPP</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Separate paid add-ons</span>
            </div>
            <div className="ls-compare-row">
              <span>Try Before Paying</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> Full preview + proof PDF</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Credit card paywall first</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
