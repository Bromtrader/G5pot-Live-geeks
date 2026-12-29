"use client";
import { useState } from "react";
import { Play, ExternalLink, Radio } from "lucide-react";
import type { Episode } from "@/lib/types";
import { usePlayer } from "./PlayerContext";

/** Editorial episode card preserving real YouTube thumbnails and metadata. */
export default function EpisodeTape({
  episode,
  index,
}: {
  episode: Episode;
  index: number;
}) {
  const { play } = usePlayer();
  const [imgError, setImgError] = useState(false);

  const epNum = String(index + 1).padStart(2, "0");
  const dateLabel = episode.publishedAt
    ? new Date(episode.publishedAt).toLocaleDateString("en-KE", {
        dateStyle: "medium",
      })
    : "Schedule pending";

  return (
    <article className="tape-card glass">
      <div className="tape-media-wrap">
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
          onClick={() => play(episode)}
          aria-label={`Play ${episode.title}`}
        >
          <span className="tape-play-circle">
            <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
          </span>
        </button>
      </div>

      <div className="tape-body">
        <div className="tape-meta-row">
          <span>EP {epNum}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={episode.publishedAt || undefined}>{dateLabel}</time>
        </div>

        <h3>{episode.title}</h3>

        <div className="tape-actions">
          <button
            type="button"
            className="btn btn-glass btn-sm"
            onClick={() => play(episode)}
          >
            <Play size={12} fill="currentColor" />
            Play
          </button>
          <a
            href={episode.url}
            target="_blank"
            rel="noreferrer"
            className="section-link"
            style={{ fontSize: "0.66rem" }}
          >
            YouTube <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}
