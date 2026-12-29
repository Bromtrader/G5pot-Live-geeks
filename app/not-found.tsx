import Link from "next/link";
import { Radio, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "56vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
      }}
    >
      <div
        className="glass"
        style={{
          padding: "clamp(2rem, 5vw, 3.5rem)",
          borderRadius: "var(--r-xl)",
          maxWidth: 520,
          display: "grid",
          gap: "1rem",
          justifyItems: "center",
        }}
      >
        <Radio size={28} color="#929292" />
        <p className="eyebrow">No Signal</p>
        <h1 style={{ fontSize: "clamp(3.2rem, 10vw, 5.5rem)", color: "var(--white)" }}>
          Channel Offline
        </h1>
        <p style={{ color: "var(--grey)", fontSize: "0.95rem" }}>
          That frequency doesn&apos;t exist on G5POT LIVE.
        </p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: "0.5rem" }}>
          <ArrowLeft size={14} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
