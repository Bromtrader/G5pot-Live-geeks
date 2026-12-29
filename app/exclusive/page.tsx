import { Lock, ShieldCheck } from "lucide-react";
import ExclusiveWaitlist from "@/components/ExclusiveWaitlist";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = { title: "Exclusive — G5POT LIVE" };

const PREVIEW_SLOTS = [1, 2, 3];

export default function ExclusivePage() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">04 · Locked Room</p>
        <h1>Exclusive</h1>
        <p className="page-lead">
          Members-only broadcasts, uncut sessions, and archive drops. Access control and payment processing are not yet wired.
        </p>
      </header>

      <StaggerGroup className="grid-3">
        {PREVIEW_SLOTS.map((n) => (
          <StaggerItem key={n}>
            <article className="locked-card glass">
              <img
                src="/images/studio-atmosphere.jpg"
                alt=""
                className="locked-backdrop"
                referrerPolicy="no-referrer"
              />
              <div className="locked-overlay">
                <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <Lock size={13} color="#929292" />
                  <span className="eyebrow">Locked Preview · 0{n}</span>
                </div>
                <h3>[PLACEHOLDER] Exclusive Session {n}</h3>
                <p style={{ color: "#bcb9b2", fontSize: "0.88rem" }}>
                  Sign up, verify entitlement, then stream. [PLACEHOLDER price]
                </p>
                <button
                  type="button"
                  className="btn btn-glass btn-sm"
                  disabled
                  style={{ width: "fit-content", marginTop: "0.25rem" }}
                >
                  Available in Phase 3
                </button>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <section className="section">
        <Reveal>
          <ExclusiveWaitlist />
        </Reveal>
      </section>

      <Reveal delay={0.08}>
        <div
          className="notice"
          style={{
            marginTop: "1.5rem",
            display: "flex",
            alignItems: "flex-start",
            gap: "0.7rem",
          }}
        >
          <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            Architecture requirement: payments via aggregator (M-Pesa + card, no direct Daraja initially), confirmed server-side with idempotent webhooks. Paid video served exclusively via short-lived signed streaming links — never hide-only in the browser. See <code>docs/SECURITY.md</code>.
          </span>
        </div>
      </Reveal>
    </>
  );
}
