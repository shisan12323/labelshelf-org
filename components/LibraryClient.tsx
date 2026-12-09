"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface UserInfo {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

interface RecipeRow {
  id: string;
  title: string;
  category: string;
  jurisdiction: string;
  sheetTemplate: string;
  r2PdfKey: string;
  createdAt: string;
}

interface LedgerRow {
  id: string;
  delta: number;
  reason: string;
  created_at: string;
}

export function LibraryClient() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [recipes, setRecipes] = useState<RecipeRow[]>([]);
  const [ledger, setLedger] = useState<LedgerRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/recipes").then((r) => r.json()),
    ])
      .then(([authData, recData]) => {
        setUser((authData as { user?: UserInfo | null }).user || null);
        setLedger((authData as { ledger?: LedgerRow[] }).ledger || []);
        setRecipes((recData as { recipes?: RecipeRow[] }).recipes || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.refresh();
  };

  if (loading) {
    return <div className="ls-card">Loading your LabelShelf workspace...</div>;
  }

  if (!user) {
    return (
      <div className="ls-card" style={{ textAlign: "center", padding: 32 }}>
        <h2 className="ls-h2">Sign In to Access Your Saved Label Library</h2>
        <p style={{ color: "var(--ls-ink-muted)", marginBottom: 20 }}>
          Create an account or launch an Instant Guest session to save recipes, track batch versions, and manage export credits.
        </p>
        <Link href="/auth" className="ls-btn ls-btn-primary">
          Sign In or Start Guest Session
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="ls-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
        <div>
          <div className="ls-badge" style={{ marginBottom: 6 }}>
            {user.isGuest ? "Instant Guest Session" : "Registered Studio Account"}
          </div>
          <h2 className="ls-h3" style={{ margin: 0 }}>{user.displayName}</h2>
          <div style={{ fontSize: 14, color: "var(--ls-ink-muted)" }}>{user.email}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div className="ls-credit-pill" style={{ fontSize: 15 }}>
            Balance: {user.credits} credits
          </div>
          <Link href="/pricing" className="ls-btn ls-btn-primary ls-btn-sm">
            Top Up Credits
          </Link>
          <button type="button" className="ls-btn ls-btn-outline ls-btn-sm" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </div>

      <div className="ls-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 className="ls-h3" style={{ margin: 0 }}>Saved Formulas &amp; Label Runs ({recipes.length})</h2>
          <Link href="/#studio" className="ls-btn ls-btn-olive ls-btn-sm">
            + New Label
          </Link>
        </div>
        {recipes.length === 0 ? (
          <p style={{ color: "var(--ls-ink-muted)", margin: 0 }}>
            No formulas saved yet. Open the Label Studio and click &ldquo;Save Formula to Library&rdquo; to archive your batch.
          </p>
        ) : (
          <div className="ls-card-grid ls-card-grid-2">
            {recipes.map((r) => (
              <div key={r.id} className="ls-card" style={{ background: "var(--ls-bg)" }}>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>{r.title}</div>
                <div style={{ fontSize: 13, color: "var(--ls-ink-muted)", marginBottom: 8 }}>
                  {r.category.toUpperCase()} · {r.jurisdiction.toUpperCase()} · Sheet: {r.sheetTemplate}
                </div>
                {r.r2PdfKey && (
                  <a href={`/api/storage/${r.r2PdfKey}`} className="ls-btn ls-btn-outline ls-btn-sm">
                    Download Archived PDF
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="ls-card">
        <h2 className="ls-h3">Credit Ledger</h2>
        {ledger.length === 0 ? (
          <p style={{ color: "var(--ls-ink-muted)", margin: 0 }}>No credit transactions yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ledger.map((row) => (
              <div
                key={row.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 12px",
                  borderRadius: 8,
                  background: "var(--ls-bg)",
                  border: "1px solid var(--ls-border)",
                  fontSize: 14,
                }}
              >
                <span>{row.reason.replace(/_/g, " ")}</span>
                <strong style={{ color: row.delta >= 0 ? "var(--ls-olive-dark)" : "var(--ls-accent-dark)" }}>
                  {row.delta >= 0 ? `+${row.delta}` : row.delta} credits
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
