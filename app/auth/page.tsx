import type { Metadata } from "next";
import { AuthClient } from "@/components/AuthClient";

export const metadata: Metadata = {
  title: "Sign In or Start Guest Session",
  description: "Sign in to LabelShelf or launch an Instant Guest session to save recipes and permanent 300 DPI export credits.",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return (
    <div className="ls-container" style={{ padding: "28px 16px 56px" }}>
      <section className="ls-hero" style={{ textAlign: "center" }}>
        <span className="ls-badge">Free Watermarked Proofs · Permanent Packs From $19</span>
        <h1 className="ls-h1">Access Your LabelShelf Studio</h1>
        <p className="ls-subtitle" style={{ margin: "0 auto" }}>
          Save batch recipes across devices, archive 300 DPI print sheets, or start immediately as a guest.
        </p>
      </section>
      <div style={{ marginTop: 20 }}>
        <AuthClient />
      </div>
    </div>
  );
}
