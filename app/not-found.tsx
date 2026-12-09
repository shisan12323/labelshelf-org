import Link from "next/link";

export default function NotFound() {
  return (
    <div className="ls-container" style={{ padding: "64px 16px", textAlign: "center" }}>
      <span className="ls-badge">404</span>
      <h1 className="ls-h1">Label Template Not Found</h1>
      <p className="ls-subtitle" style={{ margin: "0 auto 24px" }}>
        The page you requested does not exist on LabelShelf. Return to the main compliance label studio or browse
        our 28 templates.
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
        <Link href="/" className="ls-btn ls-btn-primary">
          Back to Label Studio
        </Link>
        <Link href="/#presets" className="ls-btn ls-btn-outline">
          Browse 28 Templates
        </Link>
      </div>
    </div>
  );
}
