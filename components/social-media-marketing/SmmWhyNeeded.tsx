"use client";
import { useEffect, useRef } from "react";

export default function SmmWhyNeeded() {
  const lineRef = useRef<SVGPolylineElement>(null);
  const frameRef = useRef<number>(0);

  const points = [
    "If you are ignoring social media, your business is losing 40% of potential audience reach and sales.",
    "Over 70% of consumers buy from brands they follow on social media.",
    "Social media drives targeted traffic, builds credibility, and boosts customer relationships.",
    "Brands with consistent social presence generate 2x more leads than those without.",
  ];

  const platforms = [
    { label: "IN", x: 118, y: 195 },
    { label: "X", x: 198, y: 158 },
    { label: "TT", x: 268, y: 132 },
    { label: "IG", x: 338, y: 108 },
    { label: "F", x: 408, y: 88 },
  ];

  const chartPoints = "40,230 80,220 118,195 158,175 198,158 238,142 268,132 308,118 338,108 378,96 408,88 448,80 488,72 528,65 568,60";

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap split">
        <div className="media-card">
          <svg viewBox="0 0 620 320" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="620" height="320" fill="#0a0e16" />
            <text x="30" y="30" fill="#9aa3c0" fontSize="10" letterSpacing="1">SOCIAL MEDIA USER GROWTH (M)</text>

            {/* Y axis labels */}
            {["1M", "800K", "600K", "500K", "400K", "300K", "200K", "100K"].map((l, i) => (
              <text key={l} x="28" y={55 + i * 28} fill="#5a6070" fontSize="8" textAnchor="end">{l}</text>
            ))}

            {/* X axis labels */}
            {["2018","2019","2020","2021","2022","2023","2024","2025"].map((l, i) => (
              <text key={l} x={40 + i * 75} y={300} fill="#5a6070" fontSize="8" textAnchor="middle">{l}</text>
            ))}

            {/* Grid lines */}
            {[55,83,111,139,167,195,223,251].map((y, i) => (
              <line key={i} x1="40" y1={y} x2="580" y2={y} stroke="#1a2030" strokeWidth="1" />
            ))}

            {/* Growth line */}
            <polyline points={chartPoints} fill="none" stroke="#3f8d3a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Fill under line */}
            <polygon points={`40,285 ${chartPoints} 568,285`} fill="url(#greenFade)" opacity="0.3" />
            <defs>
              <linearGradient id="greenFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3f8d3a" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3f8d3a" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Platform dots */}
            {platforms.map((p) => (
              <g key={p.label}>
                <circle cx={p.x} cy={p.y} r="10" fill="#16171b" stroke="#3f8d3a" strokeWidth="1.5" />
                <text x={p.x} y={p.y + 4} fill="#fff" fontSize="7" fontWeight="700" textAnchor="middle">{p.label}</text>
              </g>
            ))}

            {/* Axes */}
            <line x1="40" y1="55" x2="40" y2="285" stroke="#2a3040" strokeWidth="1.5" />
            <line x1="40" y1="285" x2="580" y2="285" stroke="#2a3040" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="copy-col">
          <h2>Why Your Business Needs Social Media Marketing</h2>
          <p>
            If you want branding and increased sales, your appearance on social media is necessary. It helps you connect, build trust, and drive business growth.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px" }}>
            {points.map((pt) => (
              <li key={pt} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12, color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                <span style={{ color: "var(--ink)", fontWeight: 700, marginTop: 2, flexShrink: 0 }}>•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-black">Get Free Strategy Call</a>
        </div>
      </div>
    </section>
  );
}