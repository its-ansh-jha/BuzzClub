import React from "react";
import "./creative-sculpture.css";

// The refreshed sculpture, fitted into the original hero and its motion controls.
export default function CreativeSculpture() {
  return (
    <svg className="studio-buzz-sculpture" viewBox="0 0 600 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="buzz-metal" x1="130" y1="100" x2="460" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor="#131411" />
          <stop offset=".26" stopColor="#5b5c51" />
          <stop offset=".4" stopColor="#20211c" />
          <stop offset=".67" stopColor="#10110f" />
          <stop offset=".83" stopColor="#77796b" />
          <stop offset="1" stopColor="#171812" />
        </linearGradient>
        <linearGradient id="buzz-gold" x1="100" y1="150" x2="450" y2="450" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff6a2" />
          <stop offset=".4" stopColor="#ffda36" />
          <stop offset="1" stopColor="#c39900" />
        </linearGradient>
        <radialGradient id="buzz-core">
          <stop stopColor="#fff5b8" />
          <stop offset=".7" stopColor="#f7d53e" />
          <stop offset="1" stopColor="#c8a119" />
        </radialGradient>
        <filter id="buzz-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="22" stdDeviation="17" floodColor="#222418" floodOpacity=".2" />
        </filter>
      </defs>
      <g className="studio-buzz-sculpture-spin" filter="url(#buzz-shadow)">
        {Array.from({ length: 18 }, (_, i) => (
          <ellipse
            key={i}
            cx="300"
            cy="300"
            rx="187"
            ry="91"
            stroke={i % 6 === 0 ? "url(#buzz-gold)" : "url(#buzz-metal)"}
            strokeWidth="27"
            transform={`rotate(${i * 10} 300 300)`}
          />
        ))}
        <circle cx="300" cy="300" r="54" fill="url(#buzz-core)" />
        <path d="M280 311 312 279m-29 0h29v29" stroke="#22241a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
