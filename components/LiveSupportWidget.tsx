"use client";

import { useState } from "react";
import { HelpCircle, Mail, MessageSquare, ShieldCheck, X } from "lucide-react";

const QUICK_ANSWERS: Array<{ q: string; a: string }> = [
  {
    q: "Do I have to pay a monthly subscription?",
    a: "Never. Every pack (starting at $19 one-time for 15 clean exports) is a permanent credit balance with zero recurring charges.",
  },
  {
    q: "Will Avery 5160 / 5163 / L7160 or thermal printers align accurately?",
    a: "Yes. Every PDF sheet is imposed at 300 DPI with exact millimeter coordinates. Test alignment first using the free watermarked draft proof.",
  },
  {
    q: "Are Amazon FBA barcodes and EU DPP QR codes really scannable?",
    a: "Yes. FBA FNSKU labels generate genuine ISO/IEC 15417 Code 128B bars and EU DPP labels encode live GS1 Digital Link ISO/IEC 18004 QR matrices.",
  },
  {
    q: "What if the label doesn't meet my printer or retailer requirement?",
    a: "You are protected by our 7-Day 100% Money-Back Guarantee. Email your order ID to support@labelshelf.org for a fast refund.",
  },
];

export function LiveSupportWidget() {
  const [open, setOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(0);
  const [note, setNote] = useState("");

  const mailHref = `mailto:support@labelshelf.org?subject=${encodeURIComponent("LabelShelf Label & Print Support")}&body=${encodeURIComponent(
    note.trim() || "Hi LabelShelf team, I have a question about my product compliance label:"
  )}`;

  return (
    <div className="ls-support-root">
      {open && (
        <div className="ls-support-drawer" role="dialog" aria-label="LabelShelf Help and Support">
          <div className="ls-support-head">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: 14.5 }}>
                <span className="ls-online-dot" aria-hidden="true" />
                <span>LabelShelf Print Concierge</span>
              </div>
              <div style={{ fontSize: 12, color: "#d6d3d1" }}>Instant answers · 7-Day Money-Back Guarantee</div>
            </div>
            <button type="button" className="ls-support-close" aria-label="Close support panel" onClick={() => setOpen(false)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="ls-support-body">
            <div style={{ fontSize: 12, fontWeight: 700, color: "#78716c", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
              Quick Answers
            </div>
            <div style={{ display: "grid", gap: 6, marginBottom: 14 }}>
              {QUICK_ANSWERS.map((item, i) => {
                const active = selectedIdx === i;
                return (
                  <div key={item.q} className="ls-support-qa">
                    <button type="button" className="ls-support-q" onClick={() => setSelectedIdx(active ? null : i)}>
                      <HelpCircle size={14} aria-hidden="true" style={{ flexShrink: 0, color: "#3f6212" }} />
                      <span>{item.q}</span>
                    </button>
                    {active && <p className="ls-support-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>

            <div className="ls-support-compose">
              <label htmlFor="ls-support-note" style={{ fontSize: 12, fontWeight: 700, color: "#1c1917", display: "block", marginBottom: 6 }}>
                Need custom sheet sizing or order help?
              </label>
              <textarea
                id="ls-support-note"
                rows={2}
                className="ls-input"
                style={{ fontSize: 13, minHeight: 56 }}
                placeholder="Ask about FDA/EU formats, Avery templates, or order ID..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <a href={mailHref} className="ls-btn ls-btn-primary" style={{ width: "100%", marginTop: 8, textDecoration: "none", fontSize: 13 }}>
                <Mail size={14} aria-hidden="true" />
                <span>Email Support (support@labelshelf.org)</span>
              </a>
            </div>

            <div style={{ marginTop: 10, fontSize: 11.5, color: "#78716c", display: "flex", alignItems: "center", gap: 5 }}>
              <ShieldCheck size={13} color="#3f6212" aria-hidden="true" />
              <span>Independent packaging studio · Not affiliated with FDA, EU Commission, or Amazon.</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="ls-support-fab"
        aria-label={open ? "Close help widget" : "Open help and support"}
        onClick={() => setOpen((v) => !v)}
      >
        <MessageSquare size={18} aria-hidden="true" />
        <span>{open ? "Close Help" : "Help & Support"}</span>
      </button>
    </div>
  );
}
