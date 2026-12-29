"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { usePlayer } from "./PlayerContext";

export const CHANNELS = [
  { n: "01", label: "Home", href: "/" },
  { n: "02", label: "Episodes", href: "/episodes" },
  { n: "03", label: "Events", href: "/events" },
  { n: "04", label: "Exclusive", href: "/exclusive" },
  { n: "05", label: "Live", href: "/live" },
  { n: "06", label: "Shop", href: "/shop" },
  { n: "07", label: "About", href: "/about" },
];

export default function DesktopNav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { current, isPlaying, togglePlay } = usePlayer();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="desktop-nav-shell">
        <header className={`desktop-nav ${scrolled ? "scrolled" : ""}`}>
          <Link href="/" className="wordmark">
            G5POT<span>LIVE</span>
          </Link>

          <nav aria-label="Channels">
            {CHANNELS.map((c) => {
              const active = path === c.href;
              return (
                <Link
                  key={c.href}
                  href={c.href}
                  className={`nav-link ${active ? "active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav-num">{c.n}</span>
                  <span>{c.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="nav-right">
            <Link href="/live" className="nav-status-link" aria-label="Broadcast status: Standby">
              <span className="status-inline status-standby">
                <i className="status-standby-ring" aria-hidden="true" />
                Standby
              </span>
            </Link>
            {current && (
              <button
                type="button"
                className="nav-player-btn"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause current episode" : "Resume current episode"}
                title={current.title}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: 1 }} />}
              </button>
            )}
          </div>
        </header>
      </div>

      {/* Minimal mobile top bar */}
      <div className="mobile-top-bar">
        <Link href="/" className="wordmark">
          G5POT<span>LIVE</span>
        </Link>
        <Link href="/live" className="status-inline status-standby" style={{ textDecoration: "none" }}>
          <i className="status-standby-ring" aria-hidden="true" />
          Standby
        </Link>
      </div>
    </>
  );
}
