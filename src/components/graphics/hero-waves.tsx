export function HeroWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_42%,var(--hero-wave-mid),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_58%,var(--hero-wave-drift),transparent_54%)]" />
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 900"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <radialGradient
            id="hero-wave-mask-gradient"
            cx="78%"
            cy="48%"
            r="62%"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="55%" stopColor="white" stopOpacity="0.72" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="hero-wave-mask">
            <rect
              width="800"
              height="900"
              fill="url(#hero-wave-mask-gradient)"
            />
          </mask>
          <filter
            id="hero-wave-soften"
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <g mask="url(#hero-wave-mask)" filter="url(#hero-wave-soften)">
          <path
            fill="var(--hero-wave-deep)"
            d="M430 40C620-20 860 80 820 280C780 500 620 680 430 640C300 612 250 430 340 280C400 170 320 90 430 40Z"
          />
          <path
            fill="var(--hero-wave-bright)"
            d="M360 160C540 40 780 90 800 280C820 470 660 600 480 560C340 528 280 390 360 270C410 190 300 210 360 160Z"
          />
          <path
            fill="var(--hero-wave-core)"
            d="M500 180C640 90 820 160 800 320C780 490 640 580 500 520C390 472 360 340 440 250C490 190 430 210 500 180Z"
          />
        </g>
      </svg>
    </div>
  );
}
