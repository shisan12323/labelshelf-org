import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "One-time credit pack refund policy for LabelShelf (labelshelf.org).",
  alternates: { canonical: "https://labelshelf.org/refund-policy" },
  openGraph: {
    title: "7-Day Refund Policy | LabelShelf",
    description: "7-day 100% money-back guarantee rules for LabelShelf one-time credit packs.",
    url: "https://labelshelf.org/refund-policy",
    images: [{ url: "/og/refund-policy.png", width: 1200, height: 630, alt: "LabelShelf Refund Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/refund-policy.png"] },
};

export default function RefundPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: "Refund Policy | LabelShelf", url: "https://labelshelf.org/refund-policy" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org" },
          { "@type": "ListItem", position: 2, name: "Refund Policy", item: "https://labelshelf.org/refund-policy" },
        ],
      },
    ],
  };

  return (
    <div className="ls-container" style={{ paddingBottom: 56, maxWidth: 840 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">Legal</span>
        <h1 className="ls-h1">Refund Policy</h1>
        <p className="ls-subtitle">Effective Date: December 9, 2026 · Operator: LabelShelf (labelshelf.org)</p>
      </section>
      <div className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        <h2 className="ls-h3">1. 7-Day 100% Money-Back Guarantee</h2>
        <p>If you purchased a Maker, Kitchen, or Brand credit pack on LabelShelf and the clean 300 DPI export does not fit your packaging or printer workflow — or if you have unused credits — email us within 7 calendar days for a full refund.</p>
        <h2 className="ls-h3">2. Technical Export Issues</h2>
        <p>If a credit was deducted due to a technical export error or corrupted file, contact <a href="mailto:support@labelshelf.org" style={{ color: "var(--ls-accent)", fontWeight: 700 }}>support@labelshelf.org</a> with your order reference and we will promptly restore the credit or issue a proportional refund.</p>
        <h2 className="ls-h3">3. Processing Window</h2>
        <p>Approved refunds are returned to the original payment method within 5–10 business days.</p>
      </div>
    </div>
  );
}
