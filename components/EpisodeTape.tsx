"use client";
import { useState } from "react";
import { Play, X, Radio, Maximize2, ExternalLink } from "lucide-react";
import type { Episode } from "@/lib/types";
import { usePlayer } from "./PlayerContext";

/**
 * Editorial episode card with inline on-site YouTube preview playback.
 * Clicking Play replaces the thumbnail directly inside the card with the
 * interactive YouTube embed so visitors stay on G5POT LIVE.
 */
export default function EpisodeTape({
  episode,
  index,
}: {
  episode: Episode;
  index: number;
}) {
  const { inlineId, playInline, stopInline, play, setExpanded } = usePlayer();
  const [imgError, setImgError] = useState(false);

  const isInlineActive = inlineId === episode.id;
  const epNum = String(index + 1).padStart(2, "0");
  const dateLabel = episode.publishedAt
    ? new Date(episode.publishedAt).toLocaleDateString("en-KE", {
        dateStyle: "medium",
      })
    : "Schedule pending";

  function openInDock() {
    play(episode);
    setExpanded(true);
  }

  return (
    <article className={`tape-card glass ${isInlineActive ? "tape-card-playing" : ""}`}>
      <div className="tape-media-wrap">
        {isInlineActive ? (
          episode.placeholder ? (
            <div className="tape-thumb-empty">
              <Radio size={22} opacity={0.5} />
              <span>Preview unavailable for placeholder</span>
              <a
                href={episode.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-glass btn-sm"
                style={{ marginTop: "0.4rem" }}
              >
                Open Channel <ExternalLink size={12} />
              </a>
            </div>
          ) : (
            <iframe
              src={`https://www.youtube.com/embed/${episode.id}?autoplay=1&playsinline=1&rel=0`}
              title={episode.title}
              className="tape-embed-iframe"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )
        ) : (
          <>
            {episode.thumbnail && !imgError ? (
              <img
                src={episode.thumbnail}
                alt={episode.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="tape-thumb"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="tape-thumb-empty">
                <Radio size={22} opacity={0.45} />
                <span>Tape {epNum}</span>
              </div>
            )}
            <div className="tape-thumb-scrim" aria-hidden="true" />
            <button
              type="button"
              className="tape-play-overlay"
              onClick={() => playInline(episode)}
              aria-label={`Watch ${episode.title} here`}
            >
              <span className="tape-play-circle">
                <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
              </span>
            </button>
          </>
        )}
      </div>

      <div className="tape-body">
        <div className="tape-meta-row">
          <span>EP {epNum}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={episode.publishedAt || undefined}>{dateLabel}</time>
        </div>

        <h3>{episode.title}</h3>

        <div className="tape-actions">
          {isInlineActive ? (
            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={stopInline}
            >
              <X size={12} />
              Close Video
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={() => playInline(episode)}
            >
              <Play size={12} fill="currentColor" />
              Watch Here
            </button>
          )}

          <button
            type="button"
            className="section-link"
            style={{ fontSize: "0.66rem" }}
            onClick={openInDock}
            title="Expand into floating cinema player"
          >
            Expand <Maximize2 size={12} />
          </button>
        </div>
      </div>
    </article>
  );
}
