import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LabelShelf (labelshelf.org) collects, stores, and protects account, recipe, and billing data.",
  alternates: { canonical: "https://labelshelf.org/privacy" },
  openGraph: {
    title: "Privacy Policy | LabelShelf",
    description: "Browser-local label processing and formula confidentiality policy for LabelShelf.",
    url: "https://labelshelf.org/privacy",
    images: [{ url: "/og/privacy.png", width: 1200, height: 630, alt: "LabelShelf Privacy Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/privacy.png"] },
};

export default function PrivacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: "Privacy Policy | LabelShelf", url: "https://labelshelf.org/privacy" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org" },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://labelshelf.org/privacy" },
        ],
      },
    ],
  };

  return (
    <div className="ls-container" style={{ paddingBottom: 56, maxWidth: 840 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">Legal</span>
        <h1 className="ls-h1">Privacy Policy</h1>
        <p className="ls-subtitle">Effective Date: December 9, 2026 · Operator: LabelShelf (labelshelf.org)</p>
      </section>
      <div className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        <h2 className="ls-h3">1. Information We Collect</h2>
        <p>LabelShelf collects only the information needed to operate your compliance label workspace: your email address (when you register), hashed password credentials, saved label formulas you choose to store in your library, and payment order records processed via our checkout provider.</p>
        <h2 className="ls-h3">2. Local Calculation &amp; Print Generation</h2>
        <p>Nutrition calculations, allergen sorting, and 300 DPI PDF sheet imposition execute directly in your browser. Formulas are transmitted to LabelShelf storage only when you explicitly click &ldquo;Save Formula to Library&rdquo;.</p>
        <h2 className="ls-h3">3. Data Storage &amp; Security</h2>
        <p>Saved account records and recipes are stored on Cloudflare infrastructure with PBKDF2-SHA256 password hashing and HMAC-signed HttpOnly session cookies. We never sell or rent your recipes or email address to third parties.</p>
        <h2 className="ls-h3">4. Your Rights &amp; Contact</h2>
        <p>You may request export or deletion of your account and saved recipes at any time by emailing <a href="mailto:support@labelshelf.org" style={{ color: "var(--ls-accent)", fontWeight: 700 }}>support@labelshelf.org</a>.</p>
      </div>
    </div>
  );
}
