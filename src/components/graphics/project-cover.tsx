export function ProjectCover({
  variant,
}: {
  variant: "trajectory" | "field" | "pulse";
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 400"
      className="text-accent-brand h-full w-full"
    >
      <rect width="640" height="400" fill="currentColor" fillOpacity="0.04" />
      {variant === "trajectory" ? (
        <path
          d="M40 300 C 140 300, 180 80, 320 80 S 500 320, 600 140"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ) : null}
      {variant === "field" ? (
        <g stroke="currentColor" strokeWidth="1" opacity="0.7">
          <line x1="80" y1="40" x2="80" y2="360" />
          <line x1="170" y1="40" x2="170" y2="360" />
          <line x1="260" y1="40" x2="260" y2="360" />
          <line x1="350" y1="40" x2="350" y2="360" />
          <line x1="440" y1="40" x2="440" y2="360" />
          <line x1="530" y1="40" x2="530" y2="360" />
          <line x1="40" y1="70" x2="600" y2="70" />
          <line x1="40" y1="150" x2="600" y2="150" />
          <line x1="40" y1="230" x2="600" y2="230" />
          <line x1="40" y1="310" x2="600" y2="310" />
        </g>
      ) : null}
      {variant === "pulse" ? (
        <path
          d="M40 200 H120 L160 80 L220 320 L280 140 H600"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ) : null}
    </svg>
  );
}
