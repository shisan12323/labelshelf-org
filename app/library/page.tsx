import type { Metadata } from "next";
import { LibraryClient } from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "Saved Recipe & Label Library",
  description: "Access your saved compliance formulas, generated 300 DPI print sheets, and credit ledger on LabelShelf.",
  robots: { index: false, follow: false },
};

export default function LibraryPage() {
  return (
    <div className="ls-container" style={{ paddingBottom: 48 }}>
      <section className="ls-hero">
        <span className="ls-badge">Studio Workspace</span>
        <h1 className="ls-h1">Saved Formulas &amp; Label Library</h1>
        <p className="ls-subtitle">
          Manage archived recipes, download stored 300 DPI PDF sheets, and review your export credit balance.
        </p>
      </section>
      <LibraryClient />
    </div>
  );
}
