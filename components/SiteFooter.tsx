import Link from "next/link";
import { EU_LOCALIZED_PAGES } from "@/lib/eu-localized-labels";

export function SiteFooter() {
  return (
    <footer className="ls-footer">
      <div className="ls-container">
        <div className="ls-footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <img src="/icon.svg" alt="LabelShelf" width={30} height={30} style={{ borderRadius: 6 }} />
              <strong style={{ fontSize: 18, color: "#ffffff" }}>LabelShelf</strong>
            </div>
            <p style={{ margin: "0 0 10px", fontSize: 14, color: "#d6cdc2", maxWidth: 320 }}>
              Compliance nutrition facts, allergen bolding, candle safety, cosmetics INCI, and garment care
              label studio with 300 DPI Avery &amp; A-One sheet imposition.
            </p>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "#bfb5a8" }}>
              Support: <a href="mailto:support@labelshelf.org" style={{ color: "#fbbf24" }}>support@labelshelf.org</a> · 7-Day 100% Money-Back Guarantee
            </p>
            <p style={{ margin: 0, fontSize: 11.5, color: "#a8a29e", lineHeight: 1.5, maxWidth: 340 }}>
              Independent packaging software. Not affiliated with or endorsed by the FDA, Health Canada, FSANZ, OSHA,
              European Commission, CONAI, or Amazon.
            </p>
          </div>

          <div>
            <h4>Food &amp; Nutrition</h4>
            <ul className="ls-footer-links">
              <li><Link href="/labels/fda-nutrition-facts-label-maker">US FDA 2020 Nutrition Facts</Link></li>
              <li><Link href="/labels/eu-lmiv-nutrition-table-generator">EU LMIV 1169/2011 Table</Link></li>
              <li><Link href="/labels/german-naehrwerttabelle-bls-rechner">German BLS 4.0 Nährwerttabelle</Link></li>
              <li><Link href="/labels/japan-shokuhin-hyoji-label-maker">Japan 食品表示法 Label</Link></li>
              <li><Link href="/labels/allergen-bolding-ingredient-checker">Allergen Bolding Checker</Link></li>
            </ul>
          </div>

          <div>
            <h4>Craft &amp; Print Sheets</h4>
            <ul className="ls-footer-links">
              <li><Link href="/labels/candle-warning-label-astm-maker">ASTM F2417 Candle Warning</Link></li>
              <li><Link href="/labels/eu-clp-candle-hazard-label">EU CLP Candle Hazard</Link></li>
              <li><Link href="/labels/cosmetics-inci-label-generator">Cosmetics &amp; Soap INCI</Link></li>
              <li><Link href="/labels/garment-care-wash-label-iso">ISO 3758 Garment Care</Link></li>
              <li><Link href="/labels/avery-5163-shipping-food-label">Avery 5163 &amp; L7160 Sheets</Link></li>
            </ul>
          </div>

          <div>
            <h4>LabelShelf</h4>
            <ul className="ls-footer-links">
              <li><Link href="/pricing">One-Time Credit Packs</Link></li>
              <li><Link href="/library">Saved Recipe Library</Link></li>
              <li><Link href="/about">About &amp; Data Sources</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/refund-policy">Refund Policy</Link></li>
              <li><Link href="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="ls-footer-eu-band">
          <h4 style={{ marginBottom: 4 }}>Europe &amp; Nordic (EU 1169/2011 Native Calculators)</h4>
          <div className="ls-footer-eu-links">
            {EU_LOCALIZED_PAGES.map((p) => (
              <Link key={p.locale} href={`/${p.locale}/${p.slug}`}>
                {p.footerLinkLabel}
              </Link>
            ))}
          </div>
        </div>

        <div className="ls-footer-bottom">
          <span>© {new Date().getFullYear()} LabelShelf (labelshelf.org). All rights reserved.</span>
          <span>
            Nutrition references: USDA FoodData Central · German BLS 4.0 (CC BY 4.0) · Japan MEXT
          </span>
        </div>
      </div>
    </footer>
  );
}
