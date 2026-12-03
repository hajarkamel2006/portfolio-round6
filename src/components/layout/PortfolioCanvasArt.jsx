// Lightweight vector artwork: a connected canvas of resumes, projects, and ideas.
export default function PortfolioCanvasArt() {
  return (
    <svg
      className="portfolio-canvas-art"
      viewBox="0 0 1600 1000"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="pg-canvas-paper"
          x1="0"
          y1="0"
          x2="230"
          y2="250"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#eee8fa" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" strokeWidth="1.3">
        <path
          className="canvas-connection"
          d="M130 380C360 340 270 770 535 800S1190 960 1410 620"
          strokeDasharray="6 12"
        />
        <path
          className="canvas-connection canvas-connection-reverse"
          d="M160 190C490 20 940 40 1190 190S1460 300 1510 450"
          strokeDasharray="4 14"
        />
        <circle cx="123" cy="390" r="6" fill="#d8c8f1" />
        <circle cx="1420" cy="620" r="6" fill="#b5dcd6" />
        <circle cx="550" cy="805" r="4" />
        <circle cx="1190" cy="190" r="5" fill="#d8c8f1" />
      </g>
      <g className="canvas-drift canvas-drift-one">
        <g transform="translate(38 235) rotate(-12)">
          <rect
            width="164"
            height="218"
            rx="17"
            fill="url(#pg-canvas-paper)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle cx="43" cy="43" r="17" fill="#d6c4f2" fillOpacity=".55" />
          <path
            d="M72 35H132M72 47H111M27 86H136M27 99H123M27 112H133"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".48"
          />
          <rect x="26" y="133" width="48" height="11" rx="5.5" fill="#c7b1e9" fillOpacity=".4" />
          <rect x="81" y="133" width="40" height="11" rx="5.5" fill="#b7d9d5" fillOpacity=".5" />
          <rect x="26" y="162" width="49" height="32" rx="6" stroke="currentColor" />
          <rect x="84" y="162" width="52" height="32" rx="6" stroke="currentColor" />
        </g>
      </g>
      <g className="canvas-drift canvas-drift-two">
        <g transform="translate(1325 190) rotate(10)">
          <rect
            width="220"
            height="147"
            rx="16"
            fill="url(#pg-canvas-paper)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path d="M0 28H220" stroke="currentColor" opacity=".4" />
          <circle cx="17" cy="14" r="3" fill="#c7afe8" />
          <circle cx="28" cy="14" r="3" fill="#d8c6a9" />
          <circle cx="39" cy="14" r="3" fill="#b3d3c4" />
          <path
            d="m51 63-15 16 15 16m44-32 15 16-15 16M78 53 63 104"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M130 63H189M130 77H176M130 91H186M28 122H171"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".45"
          />
        </g>
      </g>
      <g className="canvas-drift canvas-drift-three">
        <g transform="translate(140 748) rotate(7)">
          <rect
            x="21"
            y="-20"
            width="171"
            height="122"
            rx="15"
            stroke="currentColor"
            opacity=".5"
          />
          <rect
            width="171"
            height="122"
            rx="15"
            fill="url(#pg-canvas-paper)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <rect x="17" y="17" width="61" height="57" rx="8" fill="#d1bfea" fillOpacity=".36" />
          <path
            d="m27 61 15-16 12 10 12-18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="58" cy="30" r="5" fill="#d4b780" fillOpacity=".7" />
          <path
            d="M95 27H147M95 39H138M95 53H145M19 95H112"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".48"
          />
        </g>
      </g>
      <g className="canvas-drift canvas-drift-one" stroke="currentColor" strokeWidth="1.3">
        <path d="m1405 795 8 22 22 8-22 8-8 22-8-22-22-8 22-8Z" fill="#ddcff2" fillOpacity=".4" />
        <path d="m293 115 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" />
        <circle cx="1265" cy="860" r="16" strokeDasharray="3 5" />
        <circle cx="305" cy="620" r="8" />
        <circle cx="1470" cy="493" r="10" />
      </g>
    </svg>
  )
}
