"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { I18N_DICT, LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

interface UserInfo {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

export function SiteHeader({ locale = "en" }: { locale?: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);

  const detectedLocale: Locale = (() => {
    const seg = (pathname || "/").split("/")[1];
    if (SUPPORTED_LOCALES.includes(seg as Locale) && seg !== "en") {
      return seg as Locale;
    }
    return locale;
  })();

  const dict = I18N_DICT[detectedLocale] || I18N_DICT.en;

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { user?: UserInfo | null } | null) => {
        if (active && data?.user) setUser(data.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  const handleLocaleChange = (next: string) => {
    const target = LOCALE_LABELS[next as Locale]?.href || "/";
    router.push(target);
  };

  return (
    <header className="ls-header">
      <div className="ls-container ls-header-inner">
        <Link href={LOCALE_LABELS[detectedLocale].href} className="ls-brand">
          <img
            src="/icon.svg"
            alt="LabelShelf"
            width={34}
            height={34}
            className="ls-brand-mark"
          />
          <span>LabelShelf</span>
        </Link>

        <nav className="ls-nav" aria-label="Primary Navigation">
          <Link href="/#studio" className="ls-nav-link">
            <span>{dict.navStudio}</span>
          </Link>
          <details style={{ position: "relative" }}>
            <summary
              className="ls-nav-link"
              style={{ listStyle: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
            >
              <span>Label Standards ▾</span>
            </summary>
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                marginTop: 8,
                minWidth: 280,
                background: "#fffdf9",
                border: "1px solid #e5dccb",
                borderRadius: 12,
                padding: 8,
                boxShadow: "0 14px 36px rgba(31,29,26,0.14)",
                zIndex: 60,
                display: "grid",
                gap: 2,
              }}
            >
              {[
                ["/labels/fda-nutrition-facts-label-maker", "US FDA 2020 Nutrition Facts Maker"],
                ["/labels/eu-lmiv-nutrition-table-generator", "EU LMIV 1169/2011 Nutrition Table"],
                ["/labels/german-naehrwerttabelle-bls-rechner", "German Nährwerttabelle (BLS 4.0)"],
                ["/labels/japan-shokuhin-hyoji-label-maker", "Japan Food Labeling Act (食品表示法)"],
                ["/labels/candle-warning-label-astm-maker", "Candle Warning Label (ASTM F2417)"],
                ["/labels/eu-clp-candle-hazard-label", "EU CLP Candle Hazard Label"],
                ["/labels/cosmetics-inci-label-generator", "Cosmetics & Soap INCI Generator"],
                ["/labels/garment-care-wash-label-iso", "Garment Care Wash Label (ISO 3758)"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: "block",
                    padding: "9px 10px",
                    borderRadius: 8,
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "#1f1d1a",
                    textDecoration: "none",
                  }}
                >
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </details>
          <Link href="/pricing" className="ls-nav-link">
            <span>{dict.navPricing}</span>
          </Link>
          <Link href="/library" className="ls-nav-link">
            <span>{dict.navLibrary}</span>
          </Link>
          <Link href="/about" className="ls-nav-link">
            <span>{dict.navAbout}</span>
          </Link>
        </nav>

        <div className="ls-header-actions">
          <label htmlFor="ls-lang-picker" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>
            Language
          </label>
          <select
            id="ls-lang-picker"
            aria-label="Language"
            className="ls-lang-select"
            value={detectedLocale}
            onChange={(e) => handleLocaleChange(e.target.value)}
          >
            {SUPPORTED_LOCALES.map((loc) => (
              <option key={loc} value={loc}>
                {LOCALE_LABELS[loc].code} · {LOCALE_LABELS[loc].native}
              </option>
            ))}
          </select>

          {user ? (
            <Link href="/library" className="ls-credit-pill">
              <span>{user.credits}</span>
              <span>{dict.creditsUnit}</span>
            </Link>
          ) : (
            <Link href="/auth" className="ls-btn ls-btn-outline ls-btn-sm">
              {dict.navSignIn}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
