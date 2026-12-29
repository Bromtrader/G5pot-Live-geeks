"use client";
import { useMemo, useState } from "react";
import { Play, X, Maximize2, Search, Radio, ExternalLink } from "lucide-react";
import type { Episode } from "@/lib/types";
import { usePlayer } from "./PlayerContext";
import EpisodeTape from "./EpisodeTape";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

export default function EpisodesArchive({ episodes }: { episodes: Episode[] }) {
  const { inlineId, playInline, stopInline, play, setExpanded } = usePlayer();
  const [query, setQuery] = useState("");
  const [featuredErr, setFeaturedErr] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return episodes;
    return episodes.filter((ep) => ep.title.toLowerCase().includes(q));
  }, [episodes, query]);

  const featured = !query.trim() ? filtered[0] : null;
  const archive = featured ? filtered.slice(1) : filtered;
  const featuredPlaying = featured ? inlineId === featured.id : false;

  return (
    <>
      <div className="episode-toolbar">
        <p className="eyebrow">
          Showing {filtered.length} of {episodes.length} · Watch Inline
        </p>

        <div className="search-box">
          <Search size={15} />
          <input
            type="search"
            placeholder="Search episodes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search episodes"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              style={{
                position: "absolute",
                right: "0.75rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--grey)",
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Featured Latest Episode with Inline On-Site YouTube Player */}
      {featured && (
        <Reveal>
          <article
            className={`episode-featured glass ${featuredPlaying ? "tape-card-playing" : ""}`}
            style={{ marginBottom: "2.5rem" }}
          >
            <div className="episode-featured-media">
              {featuredPlaying ? (
                featured.placeholder ? (
                  <div className="tape-thumb-empty">
                    <Radio size={28} opacity={0.5} />
                    <span>Preview unavailable for placeholder</span>
                    <a
                      href={featured.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-glass btn-sm"
                      style={{ marginTop: "0.5rem" }}
                    >
                      Open Channel <ExternalLink size={12} />
                    </a>
                  </div>
                ) : (
                  <iframe
                    src={`https://www.youtube.com/embed/${featured.id}?autoplay=1&playsinline=1&rel=0`}
                    title={featured.title}
                    className="tape-embed-iframe"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )
              ) : (
                <>
                  {featured.thumbnail && !featuredErr ? (
                    <img
                      src={featured.thumbnail}
                      alt={featured.title}
                      referrerPolicy="no-referrer"
                      className="tape-thumb"
                      onError={() => setFeaturedErr(true)}
                    />
                  ) : (
                    <div className="tape-thumb-empty">
                      <Radio size={28} opacity={0.45} />
                      <span>Featured Broadcast</span>
                    </div>
                  )}
                  <div className="tape-thumb-scrim" aria-hidden="true" />
                  <button
                    type="button"
                    className="tape-play-overlay"
                    onClick={() => playInline(featured)}
                    aria-label={`Watch featured episode: ${featured.title}`}
                  >
                    <span className="tape-play-circle" style={{ width: 66, height: 66 }}>
                      <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="episode-featured-body">
              <div>
                <div className="tape-meta-row">
                  <span>Latest Broadcast</span>
                  <span aria-hidden="true">·</span>
                  <span>EP 01</span>
                  {featured.publishedAt && (
                    <>
                      <span aria-hidden="true">·</span>
                      <time dateTime={featured.publishedAt}>
                        {new Date(featured.publishedAt).toLocaleDateString("en-KE", {
                          dateStyle: "medium",
                        })}
                      </time>
                    </>
                  )}
                </div>
                <h2>{featured.title}</h2>
                <p
                  style={{
                    color: "#b8b5ae",
                    marginTop: "0.85rem",
                    fontSize: "0.94rem",
                    maxWidth: "46ch",
                  }}
                >
                  Powered by YouTube (@hhthepriest) and streamed right inside G5POT LIVE. Play inline here or expand into the floating player dock while browsing.
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.9rem" }}>
                {featuredPlaying ? (
                  <button
                    type="button"
                    className="btn btn-glass"
                    onClick={stopInline}
                  >
                    <X size={14} />
                    Close Video
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => playInline(featured)}
                  >
                    <Play size={14} fill="currentColor" />
                    Watch Episode
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-glass"
                  onClick={() => {
                    play(featured);
                    setExpanded(true);
                  }}
                >
                  <Maximize2 size={13} />
                  Expand Player
                </button>
              </div>
            </div>
          </article>
        </Reveal>
      )}

      {/* Editorial Archive Grid */}
      {archive.length > 0 ? (
        <StaggerGroup className="grid-3">
          {archive.map((ep, i) => (
            <StaggerItem key={ep.id}>
              <EpisodeTape
                episode={ep}
                index={featured ? i + 1 : i}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      ) : (
        <div className="notice" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
          No episodes matched &ldquo;{query}&rdquo;.{" "}
          <button
            type="button"
            onClick={() => setQuery("")}
            style={{ textDecoration: "underline", color: "var(--white)", marginLeft: "0.25rem" }}
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
