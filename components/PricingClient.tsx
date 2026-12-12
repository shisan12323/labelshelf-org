"use client";

import { useState } from "react";
import { CREDIT_PACKS, type CreditPack } from "@/lib/credit-packs";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

export function PricingClient() {
  const [busyPack, setBusyPack] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err" | "info"; text: string } | null>(null);

  const handleCheckout = async (pack: CreditPack) => {
    setBusyPack(pack.id);
    setNotice(null);
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname || "/pricing",
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json()) as {
        checkoutUrl?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setNotice({ type: "err", text: data.error || "Could not start checkout." });
        return;
      }
      window.dispatchEvent(new Event("ls-auth-updated"));
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      setNotice({
        type: "info",
        text: data.message || "Checkout session initialized. Contact support@labelshelf.org if checkout did not open.",
      });
    } catch {
      setNotice({ type: "err", text: "Network error while contacting checkout service." });
    } finally {
      setBusyPack(null);
    }
  };

  return (
    <div>
      {notice && (
        <div
          className={`ls-notice ${
            notice.type === "ok" ? "ls-notice-ok" : notice.type === "err" ? "ls-notice-err" : ""
          }`}
          style={{ marginBottom: 20 }}
        >
          {notice.text}
        </div>
      )}

      <div className="ls-card-grid ls-card-grid-3">
        {CREDIT_PACKS.map((pack) => (
          <div
            key={pack.id}
            className="ls-card"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderColor: pack.badge ? "var(--ls-accent)" : undefined,
              borderWidth: pack.badge ? 2 : 1,
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <h2 className="ls-h3" style={{ margin: 0 }}>{pack.name}</h2>
                {pack.badge && <span className="ls-badge">{pack.badge}</span>}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "12px 0 4px" }}>
                <span style={{ fontSize: 36, fontWeight: 900 }}>${pack.priceUsd}</span>
                <span style={{ fontSize: 14, color: "var(--ls-ink-muted)" }}>one-time · {pack.credits} credits</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--ls-olive-dark)", fontWeight: 700, marginBottom: 12 }}>
                ${(pack.perExportCents / 100).toFixed(2)} per clean 300 DPI export · Never expires
              </div>
              <p style={{ margin: "0 0 14px", fontSize: 14, color: "var(--ls-ink-muted)" }}>{pack.tagline}</p>
              <ul style={{ paddingLeft: 18, margin: "0 0 20px", fontSize: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                {pack.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className={`ls-btn ${pack.badge ? "ls-btn-primary" : "ls-btn-olive"}`}
              style={{ width: "100%" }}
              disabled={busyPack !== null}
              onClick={() => handleCheckout(pack)}
            >
              {busyPack === pack.id ? "Preparing Checkout..." : `Buy ${pack.name} ($${pack.priceUsd})`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DirectCheckoutButton({
  packId,
  priceUsd,
  label,
  primary = true,
}: {
  packId: string;
  priceUsd: number;
  label: string;
  primary?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleClick = async () => {
    setBusy(true);
    setErr(null);
    trackFunnelEvent("begin_checkout", { pack_id: packId, value: priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          packId,
          returnTo: window.location.pathname || "/pricing",
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { checkoutUrl?: string; error?: string };
      if (!res.ok || !data.checkoutUrl) {
        setErr(data.error || "Unable to open checkout. Please retry.");
        return;
      }
      window.dispatchEvent(new Event("ls-auth-updated"));
      window.location.href = data.checkoutUrl;
    } catch {
      setErr("Network error opening checkout.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ marginTop: "auto", width: "100%" }}>
      <button
        type="button"
        className={`ls-btn ${primary ? "ls-btn-primary" : "ls-btn-olive"}`}
        style={{ width: "100%", textAlign: "center" }}
        disabled={busy}
        onClick={() => void handleClick()}
      >
        <span>{busy ? "Opening Checkout..." : label}</span>
      </button>
      {err && <div style={{ fontSize: 12, color: "#b91c1c", marginTop: 6 }}>{err}</div>}
    </div>
  );
}
