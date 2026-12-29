/**
 * Subtle fixed broadcast background graphic.
 * Combines a faint halftone dot pattern with quiet drafting arcs so pages
 * feel textured and art-directed without competing with content.
 */
export default function StudioBackdrop() {
  return (
    <div className="studio-backdrop" aria-hidden="true">
      <div className="studio-backdrop-dots" />
      <svg
        className="studio-backdrop-arcs"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="1320" cy="180" r="360" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx="1320" cy="180" r="460" stroke="rgba(255,255,255,0.035)" strokeWidth="1" strokeDasharray="3 10" />
        <circle cx="80" cy="760" r="300" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <circle cx="80" cy="760" r="390" stroke="rgba(229,57,53,0.1)" strokeWidth="1" strokeDasharray="2 14" />
        <line x1="0" y1="450" x2="1440" y2="450" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
      </svg>
    </div>
  );
}
