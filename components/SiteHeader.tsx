"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { I18N_DICT, LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

interface UserInfo {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

const LABEL_NAV_LINKS: [string, string][] = [
  ["/labels/fda-nutrition-facts-label-maker", "US FDA 2020 Nutrition Facts Maker"],
  ["/labels/eu-lmiv-nutrition-table-generator", "EU LMIV 1169/2011 Nutrition Table"],
  ["/labels/german-naehrwerttabelle-bls-rechner", "German Nährwerttabelle (BLS 4.0)"],
  ["/labels/japan-shokuhin-hyoji-label-maker", "Japan Food Labeling Act (食品表示法)"],
  ["/labels/australia-fsanz-nutrition-panel-maker", "Australia FSANZ Nutrition Panel (NIP)"],
  ["/labels/canada-fop-nutrition-symbol-generator", "Canada 2026 FOP High-In Symbol"],
  ["/labels/pet-food-guaranteed-analysis-label", "Pet Food AAFCO Guaranteed Analysis"],
  ["/labels/dietary-supplement-facts-maker", "US FDA Supplement Facts (21 CFR 101.36)"],
  ["/labels/amazon-fba-fnsku-product-label-sheet", "Amazon FBA FNSKU Barcode (30-Up PDF)"],
  ["/labels/eu-gpsr-product-safety-label-maker", "EU GPSR Product Safety & EURP Label"],
  ["/labels/osha-ghs-secondary-container-label", "US OSHA GHS Secondary Container Label"],
  ["/labels/france-epr-triman-packaging-label", "France AGEC Triman & Info-Tri Label"],
  ["/labels/eu-ce-ukca-compliance-product-label", "EU CE / UKCA / WEEE Nameplate"],
  ["/labels/italy-conai-environmental-packaging-label", "Italy CONAI Environmental Packaging"],
  ["/labels/eu-ppwr-dpp-digital-product-passport-label", "EU PPWR / ESPR DPP QR Label"],
  ["/labels/candle-warning-label-astm-maker", "Candle Warning Label (ASTM F2417)"],
  ["/labels/eu-clp-candle-hazard-label", "EU CLP Candle Hazard Label"],
  ["/labels/cosmetics-inci-label-generator", "Cosmetics & Soap INCI Generator"],
  ["/labels/garment-care-wash-label-iso", "Garment Care Wash Label (ISO 3758)"],
];

export function SiteHeader({ locale = "en" }: { locale?: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const detectedLocale: Locale = (() => {
    const seg = (pathname || "/").split("/")[1];
    if (SUPPORTED_LOCALES.includes(seg as Locale) && seg !== "en") {
      return seg as Locale;
    }
    return locale;
  })();

  const dict = I18N_DICT[detectedLocale] || I18N_DICT.en;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let active = true;
    const loadMe = () => {
      fetch("/api/auth/me")
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { user?: UserInfo | null } | null) => {
          if (active && data?.user) setUser(data.user);
        })
        .catch(() => {});
    };
    loadMe();
    window.addEventListener("ls-auth-updated", loadMe);
    return () => {
      active = false;
      window.removeEventListener("ls-auth-updated", loadMe);
    };
  }, [pathname]);

  const handleLocaleChange = (next: string) => {
    const target = LOCALE_LABELS[next as Locale]?.href || "/";
    setMenuOpen(false);
    router.push(target);
  };

  return (
    <header className="ls-header">
      <div className="ls-container ls-header-inner">
        <Link href={LOCALE_LABELS[detectedLocale].href} className="ls-brand">
          <img
            src="/icon.svg"
            alt="LabelShelf"
            width={28}
            height={28}
            className="ls-brand-mark"
          />
          <span>LabelShelf</span>
        </Link>

        <nav className="ls-nav" aria-label="Primary Navigation">
          <Link href="/#studio" className="ls-nav-link">
            <span>{dict.navStudio}</span>
          </Link>
          <details style={{ position: "relative" }}>
            <summary className="ls-nav-link" style={{ listStyle: "none" }}>
              <span>Label Standards</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className="ls-dropdown-panel">
              {LABEL_NAV_LINKS.map(([href, label]) => (
                <Link key={href} href={href} className="ls-dropdown-item">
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
            className="ls-lang-select ls-desktop-only"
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
            <Link href="/library" className="ls-credit-pill ls-header-cta">
              <span>{user.credits}</span>
            </Link>
          ) : (
            <Link href="/auth" className="ls-btn ls-btn-primary ls-btn-sm ls-header-cta">
              {dict.navSignIn}
            </Link>
          )}

          <button
            type="button"
            className="ls-mobile-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="ls-mobile-drawer">
          <div className="ls-container ls-mobile-drawer-inner">
            <div className="ls-mobile-links">
              <Link href="/#studio" className="ls-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navStudio}
              </Link>
              <Link href="/pricing" className="ls-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navPricing}
              </Link>
              <Link href="/library" className="ls-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navLibrary}
              </Link>
              <Link href="/about" className="ls-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navAbout}
              </Link>
            </div>
            <div className="ls-mobile-subhead">Popular Compliance Label Standards</div>
            <div className="ls-mobile-sublinks">
              {LABEL_NAV_LINKS.slice(0, 6).map(([href, label]) => (
                <Link key={href} href={href} className="ls-mobile-sublink" onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="ls-mobile-lang-row">
              <span>Language</span>
              <select
                aria-label="Mobile Language"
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
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
