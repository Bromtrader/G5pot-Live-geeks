import { ShieldCheck, Lock } from "lucide-react";

export const metadata = {
  title: "Admin — G5POT LIVE",
  robots: { index: false },
};

/**
 * Admin placeholder. Production requirements (docs/SECURITY.md):
 * proven auth library, verified email, admin 2FA, RBAC, audit logs.
 * Do not expose real admin actions until auth is wired via Supabase.
 */
export default function AdminPage() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">08 · Owner Only</p>
        <h1>Admin</h1>
        <p className="page-lead">
          Management console placeholder. All administrative mutations stay disabled until verified authentication, RBAC, and two-factor security are connected.
        </p>
      </header>

      <div
        className="notice"
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "0.7rem",
          marginBottom: "2.5rem",
        }}
      >
        <Lock size={17} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          [PLACEHOLDER] Connect Supabase Auth (verified email + admin 2FA + RBAC) before enabling writes. Manage episodes, events, exclusive content, products, live show times, inbox, and RSVPs here without code edits.
        </span>
      </div>

      <section aria-label="Security report">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.55rem",
            marginBottom: "1rem",
          }}
        >
          <ShieldCheck size={18} color="#929292" />
          <h2 style={{ fontSize: "2rem", color: "var(--white)" }}>Security Report</h2>
        </div>

        <div className="guide-panel glass">
          <div className="guide-header" style={{ gridTemplateColumns: "0.45fr 1.55fr" }}>
            <span>Status</span>
            <span>Scope</span>
          </div>
          <div className="guide-row" style={{ gridTemplateColumns: "0.45fr 1.55fr" }}>
            <span className="guide-day" style={{ color: "var(--white)" }}>Passed</span>
            <span style={{ color: "#c9c6bf", fontSize: "0.92rem" }}>
              Server-side validation, rate limits, chat moderation, security headers, no card storage
            </span>
          </div>
          <div className="guide-row" style={{ gridTemplateColumns: "0.45fr 1.55fr" }}>
            <span className="guide-day">Not yet built</span>
            <span style={{ color: "#c9c6bf", fontSize: "0.92rem" }}>
              Aggregator payments/webhooks, signed streaming, fan accounts, admin 2FA, audit logs
            </span>
          </div>
          <div className="guide-row" style={{ gridTemplateColumns: "0.45fr 1.55fr" }}>
            <span className="guide-day">Untested</span>
            <span style={{ color: "#c9c6bf", fontSize: "0.92rem" }}>
              Payment callbacks, signed-link leakage, ASVS L2 pen test, low-end Android 60fps
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Roadmap</h2>
        </div>
        <div
          className="glass"
          style={{
            padding: "1.6rem",
            borderRadius: "var(--r-lg)",
            color: "#c9c6bf",
            fontSize: "0.94rem",
            lineHeight: 1.75,
          }}
        >
          <p>
            Phase 1: Core broadcast platform &amp; YouTube archive · Phase 2: Merch storefront + aggregator payments (M-Pesa + card, no direct Daraja) · Phase 3: Exclusive content + live radio stream. See <code>docs/ROADMAP.md</code>.
          </p>
        </div>
      </section>
    </>
  );
}
