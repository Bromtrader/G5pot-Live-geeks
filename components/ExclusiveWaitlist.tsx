"use client";
import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export default function ExclusiveWaitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="notice notice-ok"
        role="status"
        style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}
      >
        <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <p style={{ color: "var(--white)", fontWeight: 600 }}>Interest noted locally</p>
          <p style={{ marginTop: "0.2rem", fontSize: "0.84rem" }}>
            Server-side waitlist persistence, verified accounts, and payment entitlements are scheduled for Phase 3.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass"
      style={{
        padding: "clamp(1.4rem, 3vw, 2rem)",
        borderRadius: "var(--r-xl)",
        display: "grid",
        gap: "1rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Mail size={15} color="#929292" />
        <span className="eyebrow">Phase 3 Waitlist Preview</span>
      </div>
      <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "var(--white)" }}>
        Get Notified When Exclusive Opens
      </h2>
      <p style={{ color: "#bcb9b2", fontSize: "0.92rem", maxWidth: "58ch" }}>
        Membership, billing, and signed video delivery are not yet live. Enter your email to preview the waitlist flow.
      </p>

      {error && (
        <div className="notice notice-error" role="alert">
          {error}
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          aria-label="Email address for exclusive waitlist"
          style={{ flex: "1 1 240px", margin: 0 }}
        />
        <button type="submit" className="btn btn-primary">
          Join Waitlist
        </button>
      </div>
    </form>
  );
}
