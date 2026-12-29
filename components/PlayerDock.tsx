"use client";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  ExternalLink,
  X,
  Radio,
} from "lucide-react";
import { usePlayer } from "./PlayerContext";

/**
 * Floating glass broadcast player dock.
 * Keeps a single YouTube iframe mounted when toggling expanded/collapsed
 * so playback never reloads or resets position.
 */
export default function PlayerDock() {
  const {
    current,
    isPlaying,
    isExpanded,
    volume,
    muted,
    togglePlay,
    toggleExpanded,
    setExpanded,
    setVolume,
    toggleMute,
    close,
  } = usePlayer();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win || !current || current.placeholder) return;
    const send = (func: string, args: unknown[] = []) => {
      win.postMessage(JSON.stringify({ event: "command", func, args }), "*");
    };
    send(isPlaying ? "playVideo" : "pauseVideo");
  }, [isPlaying, current]);

  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win || !current || current.placeholder) return;
    const send = (func: string, args: unknown[] = []) => {
      win.postMessage(JSON.stringify({ event: "command", func, args }), "*");
    };
    if (muted || volume === 0) {
      send("mute");
    } else {
      send("unMute");
      send("setVolume", [volume]);
    }
  }, [volume, muted, current]);

  useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isExpanded, setExpanded]);

  const embedUrl =
    current && !current.placeholder
      ? `https://www.youtube.com/embed/${current.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1`
      : null;

  return (
    <AnimatePresence>
      {current && (
        <>
          {/* Expanded Modal Backdrop */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className="player-expanded-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setExpanded(false)}
              />
            )}
          </AnimatePresence>

          {/* Single continuous player surface (moves cleanly between hidden & expanded modal) */}
          <div
            className={isExpanded ? "player-expanded-card glass-strong" : ""}
            role={isExpanded ? "dialog" : undefined}
            aria-label={isExpanded ? `Now playing: ${current.title}` : undefined}
            style={
              isExpanded
                ? {
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "min(calc(100vw - 2rem), 820px)",
                    zIndex: 82,
                  }
                : {
                    position: "fixed",
                    width: 1,
                    height: 1,
                    overflow: "hidden",
                    opacity: 0,
                    pointerEvents: "none",
                    left: 0,
                    bottom: 0,
                  }
            }
          >
            {isExpanded && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <p className="eyebrow">Now Playing</p>
                  <h2
                    style={{
                      fontSize: "clamp(1.3rem, 2.5vw, 1.85rem)",
                      color: "var(--white)",
                      marginTop: "0.2rem",
                    }}
                  >
                    {current.title}
                  </h2>
                </div>
                <div style={{ display: "flex", gap: "0.35rem", flexShrink: 0 }}>
                  <button
                    type="button"
                    className="player-icon-btn"
                    onClick={() => setExpanded(false)}
                    aria-label="Collapse player"
                  >
                    <Minimize2 size={16} />
                  </button>
                  <button
                    type="button"
                    className="player-icon-btn"
                    onClick={close}
                    aria-label="Close player"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            )}

            <div className={isExpanded ? "player-iframe-box" : ""}>
              {embedUrl ? (
                <iframe
                  ref={iframeRef}
                  key={`yt-continuous-${current.id}`}
                  src={embedUrl}
                  title={current.title}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : isExpanded ? (
                <div className="tape-thumb-empty">
                  <Radio size={26} opacity={0.5} />
                  <span>Placeholder episode — YouTube stream pending</span>
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-glass btn-sm"
                    style={{ marginTop: "0.5rem" }}
                  >
                    Open YouTube <ExternalLink size={13} />
                  </a>
                </div>
              ) : null}
            </div>

            {isExpanded && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <span className="eyebrow">
                  {current.publishedAt
                    ? new Date(current.publishedAt).toLocaleDateString("en-KE", {
                        dateStyle: "medium",
                      })
                    : "G5POT Archive"}
                </span>
                <a
                  href={current.url}
                  target="_blank"
                  rel="noreferrer"
                  className="section-link"
                >
                  Watch on YouTube <ExternalLink size={13} />
                </a>
              </div>
            )}
          </div>

          {/* Compact Floating Bottom Glass Dock */}
          <motion.div
            className="player-dock-shell"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="player-dock glass-strong" role="region" aria-label="Broadcast player">
              <button
                type="button"
                className="player-thumb"
                onClick={toggleExpanded}
                aria-label="Expand video player"
              >
                {current.thumbnail ? (
                  <img src={current.thumbnail} alt="" referrerPolicy="no-referrer" />
                ) : (
                  <Radio size={18} color="#929292" />
                )}
              </button>

              <div className="player-info">
                <p className="player-title">{current.title}</p>
                <div className="player-sub">
                  <div
                    className={`player-mini-wave ${isPlaying && !current.placeholder ? "playing" : ""}`}
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} style={{ animationDelay: `${i * 120}ms` }} />
                    ))}
                  </div>
                  <span>
                    {current.placeholder
                      ? "Preview Pending"
                      : isPlaying
                        ? "Playing"
                        : "Paused"}
                  </span>
                </div>
              </div>

              <div className="player-controls">
                {!current.placeholder && (
                  <button
                    type="button"
                    className="player-icon-btn primary"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause playback" : "Resume playback"}
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: 1 }} />}
                  </button>
                )}

                {!current.placeholder && (
                  <div className="player-volume-wrap">
                    <button
                      type="button"
                      className="player-icon-btn"
                      onClick={toggleMute}
                      aria-label={muted ? "Unmute" : "Mute"}
                    >
                      {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={muted ? 0 : volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      aria-label="Volume"
                    />
                  </div>
                )}

                <a
                  href={current.url}
                  target="_blank"
                  rel="noreferrer"
                  className="player-icon-btn"
                  aria-label="Open on YouTube"
                >
                  <ExternalLink size={15} />
                </a>

                <button
                  type="button"
                  className="player-icon-btn"
                  onClick={toggleExpanded}
                  aria-label={isExpanded ? "Minimize player" : "Expand player"}
                >
                  {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>

                <button
                  type="button"
                  className="player-icon-btn"
                  onClick={close}
                  aria-label="Close player"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
