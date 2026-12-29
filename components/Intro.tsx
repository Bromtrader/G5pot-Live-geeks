"use client";
import { useEffect, useState } from "react";

/**
 * Broadcast opening sequence: G anchors firmly while 5POT LIVE slides out.
 * Monochrome only, skippable, once per visitor, respects reduced motion.
 */
export default function Intro() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || localStorage.getItem("g5pot-intro-seen")) return;
    setShow(true);
    const t1 = setTimeout(() => setLeaving(true), 2400);
    const t2 = setTimeout(() => finish(), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    try {
      localStorage.setItem("g5pot-intro-seen", "1");
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    setShow(false);
  }

  if (!show) return null;
  return (
    <div className={`intro ${leaving ? "intro-leaving" : ""}`} role="presentation">
      <div className="intro-lockup" aria-label="G5POT LIVE">
        <span className="intro-g">G</span>
        <span className="intro-rest-wrap">
          <span className="intro-rest">5POT&nbsp;LIVE</span>
        </span>
      </div>
      <p className="intro-meta">The Broadcast</p>
      <button className="intro-skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}
