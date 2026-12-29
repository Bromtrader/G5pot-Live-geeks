import Link from "next/link";
import { ArrowRight, Ticket, Lock } from "lucide-react";
import { getEpisodes } from "@/lib/youtube";
import {
  PLACEHOLDER_EVENTS,
  PLACEHOLDER_PRODUCTS,
  SCHEDULE,
} from "@/lib/placeholders";
import BroadcastHero from "@/components/BroadcastHero";
import EpisodeTape from "@/components/EpisodeTape";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const revalidate = 3600;

export default async function Home() {
  const episodes = await getEpisodes(6);
  const upcomingEvents = PLACEHOLDER_EVENTS.filter((e) => e.status === "upcoming");

  return (
    <>
      <BroadcastHero episodeCount={episodes.length} />

      {/* Editorial Ticker Divider */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="ticker-item">
              <span>G5POT LIVE</span>
              <span aria-hidden="true">·</span>
              <span>Unfiltered Conversations</span>
              <span aria-hidden="true">·</span>
              <span>Real Culture</span>
              <span aria-hidden="true">·</span>
              <span>The Broadcast</span>
            </span>
          ))}
        </div>
      </div>

      {/* Programme Guide */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Weekly Lineup</p>
              <h2 style={{ marginTop: "0.35rem" }}>Programme Guide</h2>
            </div>
            <Link href="/live" className="section-link">
              Live Console <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="guide-panel glass" role="table" aria-label="Programme guide">
            <div className="guide-header" role="row">
              <span role="columnheader">Day / Time</span>
              <span role="columnheader">Programme</span>
              <span role="columnheader" style={{ textAlign: "right" }}>Status</span>
            </div>
            {SCHEDULE.map((s) => (
              <div key={s.day} role="row" className="guide-row">
                <span role="cell" className="guide-day">
                  {s.day} · {s.time}
                </span>
                <span role="cell" className="guide-show">
                  {s.show}
                </span>
                <span role="cell" className="guide-status">
                  Scheduled
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Latest Episodes */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">From @hhthepriest</p>
              <h2 style={{ marginTop: "0.35rem" }}>Latest Broadcasts</h2>
            </div>
            <Link href="/episodes" className="section-link">
              Full Archive <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <StaggerGroup className="grid-3">
          {episodes.map((ep, i) => (
            <StaggerItem key={ep.id}>
              <EpisodeTape episode={ep} index={i} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Upcoming Events — Physical Ticket Layout */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Live Gatherings</p>
              <h2 style={{ marginTop: "0.35rem" }}>Upcoming Events</h2>
            </div>
            <Link href="/events" className="section-link">
              All Events <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div style={{ display: "grid", gap: "1.25rem" }}>
            {upcomingEvents.map((ev) => (
              <article key={ev.id} className="ticket-card glass">
                <div className="ticket-main">
                  <span className="eyebrow">Admit One · {ev.status}</span>
                  <h3>{ev.title}</h3>
                  <p className="mono" style={{ fontSize: "0.82rem", color: "var(--grey)" }}>
                    {ev.date} · {ev.venue}
                  </p>
                </div>
                <div className="ticket-stub">
                  <Ticket size={20} color="#929292" style={{ marginBottom: "0.75rem" }} />
                  <p className="eyebrow" style={{ marginBottom: "0.9rem" }}>
                    RSVP Open Soon
                  </p>
                  <Link href="/events" className="btn btn-glass btn-sm">
                    View Details <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Featured Merch */}
      <section className="section">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">G5POT Editions</p>
              <h2 style={{ marginTop: "0.35rem" }}>Merchandise</h2>
            </div>
            <Link href="/shop" className="section-link">
              Visit Shop <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <StaggerGroup className="grid-3">
          {PLACEHOLDER_PRODUCTS.map((p) => (
            <StaggerItem key={p.id}>
              <article className="product-card glass">
                <div className="product-media">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="product-img"
                    />
                  ) : (
                    <div className="tape-thumb-empty">Product Photo Pending</div>
                  )}
                </div>
                <div className="product-body">
                  <span className="eyebrow">Placeholder · Price TBA</span>
                  <h3>{p.name.replace("[PLACEHOLDER] ", "")}</h3>
                  <p className="mono" style={{ fontSize: "0.85rem", color: "var(--grey)" }}>
                    KES {p.priceKes.toLocaleString()}
                  </p>
                  <div style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                    <Link href="/shop" className="section-link">
                      Select Size <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Exclusive Room Teaser */}
      <section className="section">
        <Reveal>
          <div className="locked-card glass">
            <img
              src="/images/studio-atmosphere.jpg"
              alt=""
              className="locked-backdrop"
              referrerPolicy="no-referrer"
            />
            <div className="locked-overlay">
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <Lock size={14} color="#929292" />
                <span className="eyebrow">Members Room · Phase 3</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", color: "var(--white)" }}>
                Exclusive Sessions
              </h2>
              <p style={{ maxWidth: "56ch", color: "#bcb9b2" }}>
                Paid broadcasts and protected studio archives arrive in Phase 3 with verified accounts and signed streaming. Join the waitlist to be notified.
              </p>
              <div style={{ paddingTop: "0.4rem" }}>
                <Link href="/exclusive" className="btn btn-glass">
                  Explore Exclusive <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
