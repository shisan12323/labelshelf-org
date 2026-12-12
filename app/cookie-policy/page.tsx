import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Essential cookie usage on LabelShelf (labelshelf.org).",
  alternates: { canonical: "https://labelshelf.org/cookie-policy" },
  openGraph: {
    title: "Cookie Policy | LabelShelf",
    description: "Essential authentication cookie and local draft storage disclosure for LabelShelf.",
    url: "https://labelshelf.org/cookie-policy",
    images: [{ url: "/og/cookie-policy.png", width: 1200, height: 630, alt: "LabelShelf Cookie Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/cookie-policy.png"] },
};

export default function CookiePolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: "Cookie Policy | LabelShelf", url: "https://labelshelf.org/cookie-policy" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org" },
          { "@type": "ListItem", position: 2, name: "Cookie Policy", item: "https://labelshelf.org/cookie-policy" },
        ],
      },
    ],
  };

  return (
    <div className="ls-container" style={{ paddingBottom: 56, maxWidth: 840 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">Legal</span>
        <h1 className="ls-h1">Cookie Policy</h1>
        <p className="ls-subtitle">Effective Date: December 9, 2026 · Operator: LabelShelf (labelshelf.org)</p>
      </section>
      <div className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        <h2 className="ls-h3">1. Essential Session Cookie</h2>
        <p>LabelShelf sets a single strictly necessary HttpOnly cookie (<code>ls_session</code>) when you sign in, create an account, or launch an Instant Guest session. This cookie keeps your credit balance and saved recipe library authenticated securely.</p>
        <h2 className="ls-h3">2. Zero Third-Party Ad Tracking</h2>
        <p>We do not deploy invasive cross-site advertising cookies. You can clear <code>ls_session</code> at any time via the Sign Out button or your browser settings.</p>
        <h2 className="ls-h3">3. Contact</h2>
        <p>Questions about cookies can be directed to <a href="mailto:support@labelshelf.org" style={{ color: "var(--ls-accent)", fontWeight: 700 }}>support@labelshelf.org</a>.</p>
      </div>
    </div>
  );
}
