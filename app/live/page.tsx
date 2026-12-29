"use client";
import { useEffect, useRef, useState } from "react";
import { Radio, Send, Clock, MessageSquare, AlertCircle, Play } from "lucide-react";
import { SCHEDULE } from "@/lib/placeholders";
import { Reveal } from "@/components/MotionPrimitives";

interface ChatMsg {
  name: string;
  text: string;
  at: string;
}

export default function LivePage() {
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [msgText, setMsgText] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  // Honest broadcast state: stream URL is not configured yet in this environment.
  const isStreamLive = false;

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [msgs]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSending(true);
    setError("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), text: fd.get("text") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Message rejected.");
        return;
      }
      setMsgs((m) => [...m.slice(-49), data.message]);
      setMsgText("");
      form.reset();
    } catch {
      setError("Network error — could not send message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">05 · Radio Control Room</p>
        <h1>Live</h1>
        <p className="page-lead">
          Studio stream deck, weekly programme guide, and moderated listener chat.
        </p>
      </header>

      {/* Broadcast Console Deck */}
      <Reveal>
        <section className="console-hero glass" aria-label="Broadcast deck">
          <img
            src="/images/studio-atmosphere.jpg"
            alt="G5POT broadcasting console"
            className="console-hero-img"
            referrerPolicy="no-referrer"
          />
          <div className="console-hero-scrim" aria-hidden="true" />
          <div className="console-hero-content">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <span
                className={`status-inline ${isStreamLive ? "status-live" : "status-standby"}`}
                style={{ fontSize: "0.82rem" }}
              >
                {isStreamLive ? (
                  <>
                    <i className="status-live-dot" aria-hidden="true" />
                    On Air
                  </>
                ) : (
                  <>
                    <i className="status-standby-ring" aria-hidden="true" />
                    Offline · Broadcast Standby
                  </>
                )}
              </span>

              <span className="eyebrow">
                {isStreamLive ? "Active Stream" : "Next Show · Time TBA"}
              </span>
            </div>

            <h2 style={{ fontSize: "clamp(1.9rem, 4.2vw, 3.1rem)", color: "var(--white)" }}>
              {SCHEDULE[0]?.show ?? "Studio Broadcast"}
            </h2>

            {/* Frequency Visualizer (calm standby motion when offline) */}
            <div
              className={`console-waveform ${isStreamLive ? "active" : ""}`}
              aria-hidden="true"
            >
              {Array.from({ length: 48 }).map((_, i) => {
                const isAccent = i % 7 === 3 || (i >= 18 && i <= 26 && i % 2 === 0);
                return (
                  <span
                    key={i}
                    className={isAccent ? "console-wave-accent" : undefined}
                    style={{
                      animationDelay: `${(i % 16) * 110}ms`,
                    }}
                  />
                );
              })}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
              <button type="button" className="btn btn-primary" disabled={!isStreamLive}>
                <Play size={14} fill="currentColor" />
                {isStreamLive ? "Listen Live" : "Stream Offline"}
              </button>
              <span
                className="mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--grey)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <Radio size={13} />
                Configure <code>RADIO_STREAM_URL</code> to enable live audio
              </span>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Schedule + Studio Chat */}
      <div className="live-grid">
        <Reveal delay={0.06}>
          <section aria-label="Broadcast schedule">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.55rem",
                marginBottom: "1rem",
              }}
            >
              <Clock size={16} color="#929292" />
              <h2 style={{ fontSize: "1.9rem", color: "var(--white)" }}>Schedule</h2>
            </div>

            <div className="guide-panel glass">
              <div className="guide-header">
                <span>Day / Time</span>
                <span>Programme</span>
                <span style={{ textAlign: "right" }}>Status</span>
              </div>
              {SCHEDULE.map((s) => (
                <div key={s.day} className="guide-row">
                  <span className="guide-day">
                    {s.day}
                    <br />
                    <span style={{ opacity: 0.72 }}>{s.time}</span>
                  </span>
                  <span className="guide-show">{s.show}</span>
                  <span className="guide-status">Upcoming</span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.12}>
          <section aria-label="Studio chat">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.55rem",
                marginBottom: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <MessageSquare size={16} color="#929292" />
                <h2 style={{ fontSize: "1.9rem", color: "var(--white)" }}>Studio Chat</h2>
              </div>
              <span className="eyebrow">Slow Mode</span>
            </div>

            <div className="chat-panel glass">
              <div className="chat-log" ref={logRef} aria-live="polite">
                {msgs.length === 0 ? (
                  <div
                    style={{
                      margin: "auto",
                      textAlign: "center",
                      color: "var(--grey)",
                      fontSize: "0.86rem",
                    }}
                  >
                    No messages yet. Start the conversation below.
                  </div>
                ) : (
                  msgs.map((m, i) => (
                    <div key={`${m.at}-${i}`} className="chat-msg">
                      <div className="chat-msg-head">
                        <strong>{m.name}</strong>
                        <time>
                          {new Date(m.at).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </time>
                      </div>
                      <p style={{ color: "var(--off)", overflowWrap: "anywhere" }}>{m.text}</p>
                    </div>
                  ))
                )}
              </div>

              {error && (
                <div
                  className="notice notice-error"
                  role="alert"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.7rem 0.9rem",
                    fontSize: "0.82rem",
                  }}
                >
                  <AlertCircle size={15} style={{ flexShrink: 0 }} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={send}>
                <div className="field">
                  <label htmlFor="chat-name">Display Name</label>
                  <input
                    id="chat-name"
                    name="name"
                    required
                    maxLength={40}
                    placeholder="Your handle"
                  />
                </div>
                <div className="field">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <label htmlFor="chat-text">Message</label>
                    <span className="mono" style={{ fontSize: "0.66rem", color: "var(--grey)" }}>
                      {msgText.length}/280
                    </span>
                  </div>
                  <input
                    id="chat-text"
                    name="text"
                    required
                    maxLength={280}
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Say something to the studio..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  disabled={sending}
                >
                  <Send size={14} />
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>

              <p className="mono" style={{ fontSize: "0.66rem", color: "var(--grey)" }}>
                Moderated server-side: 1 message / 5s slow mode · links blocked.
              </p>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
