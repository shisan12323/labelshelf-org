"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play, ShieldCheck, Star, X } from "lucide-react";

export function SaasConversionShowcase() {
  const [ratingStats, setRatingStats] = useState<{ count: number; average: number; showBadge: boolean } | null>(null);
  const [selectedStar, setSelectedStar] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    void fetch("/api/feedback", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number; average?: number; showBadge?: boolean } | null) => {
        if (d && typeof d.count === "number") {
          setRatingStats({ count: d.count, average: Number(d.average || 0), showBadge: Boolean(d.showBadge) });
        }
      })
      .catch(() => undefined);
  }, []);

  const submitRating = async () => {
    if (selectedStar < 1) return;
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: selectedStar, comment, pagePath: window.location.pathname }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Ignore network hiccup
    }
  };

  return (
    <section className="ls-cro-band" aria-label="Live product walkthrough and value comparison">
      <div className="ls-trust-strip">
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>USDA · BLS 4.0 · MEXT</strong> — Verified Official Datasets</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>7-Day Guarantee</strong> — 100% Money-Back Protection</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>300 DPI Press-Ready</strong> — Avery, A-One & Vector SVG</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>One-Time From $19</strong> — 15 SKUs · Beats $59/mo Suites</span>
        </div>
      </div>

      <div className="ls-cro-grid">
        {/* Left: Real Recorded Looping Product Walkthrough */}
        <div className="ls-demo-card">
          <div className="ls-demo-head">
            <span className="beh-live-pill"><Play size={11} aria-hidden="true" /> Live Product Demo (No Signup Needed)</span>
            <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>Free Draft → $19 Clean Unlock</span>
          </div>
          <figure className="beh-demo-video-frame" style={{ margin: "10px 0 12px" }}>
            <img
              src="/demo/walkthrough.webp"
              alt="Live 3-Step Walkthrough · Paste Recipe / FNSKU → Live Compliance Proof → 300 DPI Print"
              width={880}
              height={564}
              loading="lazy"
            />
            <figcaption className="beh-demo-caption">Live 3-Step Walkthrough · Paste Recipe / FNSKU → Live Compliance Proof → 300 DPI Print</figcaption>
          </figure>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12.5, color: "#475569", fontWeight: 600 }}>
              Try the live workbench above free, or grab permanent one-time credits:
            </span>
            <Link href="/pricing" className="beh-inline-cta">
              <span>See $19 One-Time Packs</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: One-Time Buyout vs. Monthly Competitor Comparison */}
        <div className="ls-compare-card">
          <div className="ls-demo-head">
            <span className="beh-save-pill">Why Teams Switch to One-Time</span>
            <span style={{ fontSize: 12, color: "#047857", fontWeight: 800 }}>Save $350–$680/year</span>
          </div>
          <h3 style={{ margin: "8px 0 12px", fontSize: "1.12rem", fontWeight: 800 }}>
            LabelShelf One-Time Buyout vs. Monthly Label SaaS
          </h3>
          <div className="ls-compare-table">
            <div className="ls-compare-row ls-compare-header">
              <span>Feature</span>
              <span>LabelShelf ($19 Once)</span>
              <span>Typical SaaS ($49–$149/mo)</span>
            </div>
            <div className="ls-compare-row">
              <span>Lowest Paid Entry</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> $19 once for 15 SKUs ($1.27/SKU)</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> $29 per recipe or $49+/month</span>
            </div>
            <div className="ls-compare-row">
              <span>Print Sheet Alignment</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> 300 DPI Avery & A-One + Vector SVG</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Extra fee for vector & sheets</span>
            </div>
            <div className="ls-compare-row">
              <span>Global Regulations</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> US FDA, EU LMIV, UK, CA, AU, JP, FBA</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Single-region food-only tool</span>
            </div>
            <div className="ls-compare-row">
              <span>Credit Expiry</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> Permanent — never expires</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Lost when you cancel monthly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Verified Exporter Feedback Strip (Zero Fake Stars — Only Displays Score After Real Ratings) */}
      <div className="beh-rating-bar">
        <div className="beh-rating-info">
          <ShieldCheck size={16} color="#047857" aria-hidden="true" />
          {ratingStats?.showBadge ? (
            <span>
              <strong>{ratingStats.average} / 5.0</strong> from <strong>{ratingStats.count}</strong> verified user ratings · 7-Day 100% Refund Guarantee
            </span>
          ) : (
            <span>
              <strong>Transparent Verified Feedback</strong> — Rate your export accuracy after trying the studio (zero fabricated reviews).
            </span>
          )}
        </div>
        {submitted ? (
          <span className="beh-rating-thanks">✓ Thank you! Your verified rating has been recorded.</span>
        ) : (
          <div className="beh-rating-controls">
            <div className="beh-stars" role="radiogroup" aria-label="Rate your experience from 1 to 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5`}
                  className={`beh-star-btn ${selectedStar >= star ? "beh-star-on" : ""}`}
                  onClick={() => setSelectedStar(star)}
                >
                  <Star size={15} fill={selectedStar >= star ? "#f59e0b" : "none"} color={selectedStar >= star ? "#f59e0b" : "#94a3b8"} />
                </button>
              ))}
            </div>
            {selectedStar > 0 && (
              <>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Optional 1-line note..."
                  className="beh-rating-input"
                  maxLength={180}
                />
                <button type="button" className="beh-rating-submit" onClick={() => void submitRating()}>
                  Submit
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
