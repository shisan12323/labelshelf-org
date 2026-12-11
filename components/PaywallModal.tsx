"use client";

import { useEffect, useState } from "react";
import { Check, Lock, ShieldCheck, Sparkles, X } from "lucide-react";
import { CREDIT_PACKS, type CreditPack } from "@/lib/credit-packs";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  deliverableLabel?: string;
  onFallbackDraft?: () => void;
  fallbackDraftLabel?: string;
}

export function PaywallModal({
  open,
  onClose,
  title = "Unlock Clean 300 DPI Print Sheet & Vector SVG",
  deliverableLabel = "Unwatermarked 300 DPI Avery/A-One Sheet PDF + Scalable Vector SVG",
  onFallbackDraft,
  fallbackDraftLabel = "Download Free Watermarked Sample Proof First",
}: PaywallModalProps) {
  const [loadingPack, setLoadingPack] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      trackFunnelEvent("paywall_open", { deliverable: deliverableLabel });
    }
  }, [open, deliverableLabel]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const startCheckout = async (pack: CreditPack) => {
    setLoadingPack(pack.id);
    setError(null);
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        error?: string;
        message?: string;
      };
      window.dispatchEvent(new Event("ls-auth-updated"));
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || data.message || "Unable to open checkout right now. Please retry.");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Network error while opening checkout. Please check your connection.");
    } finally {
      setLoadingPack(null);
    }
  };

  return (
    <div
      className="ls-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ls-modal-panel">
        <div className="ls-modal-header">
          <div>
            <span className="ls-modal-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>ONE-TIME BUYOUT · ZERO SUBSCRIPTION · YOUR RECIPE &amp; LABEL ARE AUTO-SAVED</span>
            </span>
            <h2 className="ls-modal-title">{title}</h2>
            <p className="ls-modal-sub">
              Ready to print: <strong>{deliverableLabel}</strong>. Pick a permanent one-time pack — return right back to
              this exact builder with your edits intact.
            </p>
          </div>
          <button type="button" className="ls-modal-close" aria-label="Close upgrade dialog" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div className="ls-notice ls-notice-err" style={{ marginBottom: 14 }}>
            <span>{error}</span>
          </div>
        )}

        <div className="ls-modal-pack-grid">
          {CREDIT_PACKS.map((pack) => {
            const popular = pack.id === "kitchen";
            return (
              <div key={pack.id} className={`ls-modal-pack ${popular ? "ls-modal-pack-popular" : ""}`}>
                <div className="ls-modal-pack-top">
                  <span className="ls-modal-pack-badge">{pack.badge || "Starter Buyout"}</span>
                  <span className="ls-modal-pack-credits">{pack.credits} Exports</span>
                </div>
                <div className="ls-modal-pack-name">{pack.name}</div>
                <div className="ls-modal-pack-price">
                  <strong>${pack.priceUsd}</strong>
                  <span>USD one-time</span>
                </div>
                <ul className="ls-modal-pack-list">
                  {pack.features.slice(0, 3).map((f) => (
                    <li key={f}>
                      <Check size={14} color="#3f6212" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`ls-btn ${popular ? "ls-btn-primary" : "ls-btn-olive"}`}
                  style={{ width: "100%", marginTop: "auto" }}
                  disabled={loadingPack !== null}
                  onClick={() => void startCheckout(pack)}
                >
                  <Lock size={14} aria-hidden="true" />
                  <span>{loadingPack === pack.id ? "Opening Checkout..." : `Unlock Now — $${pack.priceUsd}`}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="ls-modal-trust">
          <span>
            <ShieldCheck size={14} color="#3f6212" aria-hidden="true" /> 7-Day 100% Money-Back Guarantee
          </span>
          <span>· Commercial Retail Print License</span>
          <span>· Zero Auto-Renewal</span>
          <span>· Local 300 DPI Engine</span>
        </div>

        {onFallbackDraft && (
          <div className="ls-modal-footer-alt">
            <button
              type="button"
              className="ls-modal-link-btn"
              onClick={() => {
                onClose();
                onFallbackDraft();
              }}
            >
              <span>{fallbackDraftLabel}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
