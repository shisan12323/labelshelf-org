"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AuthClient() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }
      router.push("/library");
      router.refresh();
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setBusy(false);
    }
  };

  const handleGuest = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/guest", { method: "POST" });
      if (!res.ok) {
        setError("Could not start instant guest session.");
        return;
      }
      router.push("/library");
      router.refresh();
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ls-card" style={{ maxWidth: 460, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        <button
          type="button"
          className={`ls-tab ${mode === "register" ? "ls-tab-active" : ""}`}
          style={{ flex: 1 }}
          onClick={() => setMode("register")}
        >
          Create Account
        </button>
        <button
          type="button"
          className={`ls-tab ${mode === "login" ? "ls-tab-active" : ""}`}
          style={{ flex: 1 }}
          onClick={() => setMode("login")}
        >
          Sign In
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {mode === "register" && (
          <div>
            <label className="ls-label" htmlFor="ls-auth-name">Studio / Kitchen Name</label>
            <input
              id="ls-auth-name"
              className="ls-input"
              placeholder="e.g., Meadowbrook Apiary"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>
        )}
        <div>
          <label className="ls-label" htmlFor="ls-auth-email">Email Address</label>
          <input
            id="ls-auth-email"
            type="email"
            required
            className="ls-input"
            placeholder="maker@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="ls-label" htmlFor="ls-auth-pw">Password (min 8 chars)</label>
          <input
            id="ls-auth-pw"
            type="password"
            required
            minLength={8}
            className="ls-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="ls-notice ls-notice-err">{error}</div>}

        <button type="submit" className="ls-btn ls-btn-primary" disabled={busy}>
          <span>{busy ? "Please wait..." : mode === "register" ? "Create Account (2 Free Trial Credits)" : "Sign In"}</span>
        </button>
      </form>

      <div style={{ margin: "18px 0", textAlign: "center", fontSize: 13, color: "var(--ls-ink-muted)" }}>
        or start immediately without typing an email
      </div>

      <button type="button" className="ls-btn ls-btn-olive" style={{ width: "100%" }} disabled={busy} onClick={handleGuest}>
        <span>Continue with Instant Guest Session (2 Free Trial Credits)</span>
      </button>
    </div>
  );
}
