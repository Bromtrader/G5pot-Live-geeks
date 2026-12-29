"use client";
import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, ExternalLink, Mic2 } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export default function AboutPage() {
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSending(true);
    setNotice(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          type: fd.get("type"),
          message: fd.get("message"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setNotice({ ok: true, text: "Message received. We'll be in touch." });
        form.reset();
      } else {
        setNotice({
          ok: false,
          text: data.error ?? "Could not send — check details and try again.",
        });
      }
    } catch {
      setNotice({ ok: false, text: "Network error — please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">07 · About &amp; Bookings</p>
        <h1>About</h1>
        <p className="page-lead">
          The station story, host profiles, and direct booking inquiries for G5POT LIVE.
        </p>
      </header>

      {/* Asymmetric Brand Story + Studio Plate */}
      <Reveal>
        <section className="editorial-split">
          <div
            className="glass"
            style={{
              padding: "clamp(1.6rem, 3.5vw, 2.75rem)",
              borderRadius: "var(--r-xl)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <p className="eyebrow">The Story</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--white)" }}>
              Unfiltered Conversations. Real Culture.
            </h2>
            <p style={{ color: "#c2bfb8", maxWidth: "56ch", lineHeight: 1.75 }}>
              [PLACEHOLDER brand story — configure the full G5POT LIVE origin, mission, and editorial voice in Admin.]
            </p>
            <div style={{ paddingTop: "0.75rem" }}>
              <a
                href="https://youtube.com/@hhthepriest"
                target="_blank"
                rel="noreferrer"
                className="section-link"
              >
                YouTube @hhthepriest <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="studio-plate">
            <img
              src="/images/studio-atmosphere.jpg"
              alt="G5POT studio desk and microphone"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>
      </Reveal>

      {/* Host Profiles (strictly marked placeholders — zero invented people) */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Behind the Microphones</p>
              <h2 style={{ marginTop: "0.35rem" }}>Hosts</h2>
            </div>
            <span className="eyebrow">Configure in Admin</span>
          </div>
        </Reveal>

        <div className="grid-2">
          {[1, 2].map((n) => (
            <Reveal key={n} delay={n * 0.06}>
              <article
                className="glass"
                style={{
                  borderRadius: "var(--r-lg)",
                  padding: "1.6rem",
                  display: "grid",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    aspectRatio: "16 / 9",
                    borderRadius: "var(--r-md)",
                    border: "1px solid var(--line)",
                    background: "linear-gradient(145deg, #171717, #0c0c0c)",
                    display: "grid",
                    placeItems: "center",
                    color: "var(--grey)",
                    gap: "0.45rem",
                  }}
                >
                  <Mic2 size={24} opacity={0.45} />
                  <span className="eyebrow">[PLACEHOLDER Host Photo {n}]</span>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.65rem", color: "var(--white)" }}>
                    [PLACEHOLDER Host {n}]
                  </h3>
                  <p style={{ color: "var(--grey)", fontSize: "0.9rem", marginTop: "0.35rem" }}>
                    [PLACEHOLDER biography — add verified host profile details in Admin.]
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bookings & Sponsorship Form */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Inquiries</p>
              <h2 style={{ marginTop: "0.35rem" }}>Bookings &amp; Sponsorship</h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={submit}
            className="glass"
            style={{
              maxWidth: "740px",
              padding: "clamp(1.5rem, 3.5vw, 2.4rem)",
              borderRadius: "var(--r-xl)",
            }}
          >
            {notice && (
              <div
                className={`notice ${notice.ok ? "notice-ok" : "notice-error"}`}
                role="status"
                style={{
                  marginBottom: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.55rem",
                }}
              >
                {notice.ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{notice.text}</span>
              </div>
            )}

            <div className="grid-2" style={{ gap: "0 1rem" }}>
              <div className="field">
                <label htmlFor="bk-name">Name</label>
                <input
                  id="bk-name"
                  name="name"
                  required
                  maxLength={100}
                  placeholder="Your name or organization"
                />
              </div>
              <div className="field">
                <label htmlFor="bk-email">Email</label>
                <input
                  id="bk-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="bk-type">Inquiry Type</label>
              <select id="bk-type" name="type">
                <option>Booking</option>
                <option>Sponsorship</option>
                <option>Other</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="bk-message">Message</label>
              <textarea
                id="bk-message"
                name="message"
                required
                maxLength={2000}
                rows={5}
                placeholder="Share event dates, collaboration details, or questions..."
              />
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <button type="submit" className="btn btn-primary" disabled={sending}>
                <Send size={14} />
                {sending ? "Sending..." : "Send Inquiry"}
              </button>
              <span className="eyebrow">Rate-limited · Server-validated</span>
            </div>
          </form>
        </Reveal>
      </section>
    </>
  );
}
