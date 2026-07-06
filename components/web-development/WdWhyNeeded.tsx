"use client";
import { useEffect, useRef } from "react";

export default function WdWhyNeeded() {
  const gearRef = useRef<SVGGElement>(null);
  const frameRef = useRef<number>(0);
  const cursorRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const animate = () => {
      if (gearRef.current) {
        gearRef.current.setAttribute("transform", `rotate(${(Date.now() / 30) % 360} 80 170)`);
      }
      if (cursorRef.current) {
        cursorRef.current.setAttribute("opacity", Math.sin(Date.now() / 400) > 0 ? "1" : "0");
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const points = [
    "Your website is the first impression customers see — it must be fast, modern, and easy to use.",
    "Our web design and development services help you build a powerful online presence that attracts visitors and turns them into real customers.",
    "As a trusted web design company, we create custom websites that are visually appealing, mobile-friendly, and optimised for high performance.",
    "Websites built by us load 3x faster and convert 140% more visitors than template-based sites.",
  ];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap split">
        <div className="media-card">
          <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="250" fill="#0a0e16" />

            {/* Browser chrome */}
            <rect x="20" y="20" width="260" height="180" rx="10" fill="#11161f" stroke="#1e2535" strokeWidth="1" />
            <rect x="20" y="20" width="260" height="28" rx="10" fill="#1a2030" />
            <circle cx="36" cy="34" r="5" fill="#ff5f57" />
            <circle cx="52" cy="34" r="5" fill="#febc2e" />
            <circle cx="68" cy="34" r="5" fill="#28c840" />
            <rect x="84" y="27" width="140" height="14" rx="7" fill="#0d1218" />
            <text x="154" y="38" fill="#4a5568" fontSize="7" textAnchor="middle">medialinkers.com</text>

            {/* Code lines */}
            <rect x="32" y="58" width="30" height="5" rx="2" fill="#ef127e" opacity="0.8" />
            <rect x="66" y="58" width="60" height="5" rx="2" fill="#2a3545" />
            <rect x="32" y="70" width="20" height="5" rx="2" fill="#3f8d3a" opacity="0.8" />
            <rect x="56" y="70" width="80" height="5" rx="2" fill="#2a3545" />
            <rect x="140" y="70" width="40" height="5" rx="2" fill="#ef127e" opacity="0.6" />
            <rect x="32" y="82" width="50" height="5" rx="2" fill="#2a3545" />
            <rect x="86" y="82" width="30" height="5" rx="2" fill="#4a90d9" opacity="0.7" />
            <rect x="32" y="94" width="100" height="5" rx="2" fill="#2a3545" />
            <rect x="32" y="106" width="70" height="5" rx="2" fill="#3f8d3a" opacity="0.6" />
            <rect x="106" y="106" width="50" height="5" rx="2" fill="#2a3545" />
            <rect x="32" y="118" width="40" height="5" rx="2" fill="#ef127e" opacity="0.5" />
            <rect x="76" y="118" width="90" height="5" rx="2" fill="#2a3545" />

            {/* Blinking cursor */}
            <rect ref={cursorRef} x="172" y="118" width="2" height="9" fill="#fff" rx="1" />

            {/* Performance card */}
            <rect x="295" y="30" width="90" height="110" rx="10" fill="#11161f" stroke="#1e2535" strokeWidth="1" />
            <text x="340" y="52" fill="#9aa3c0" fontSize="8" textAnchor="middle">PERF SCORE</text>
            <text x="340" y="82" fill="#3f8d3a" fontSize="28" fontWeight="800" textAnchor="middle">98</text>
            <text x="340" y="100" fill="#5a6070" fontSize="7" textAnchor="middle">/ 100</text>
            <rect x="310" y="108" width="60" height="6" rx="3" fill="#1a2535" />
            <rect x="310" y="108" width="57" height="6" rx="3" fill="#3f8d3a" opacity="0.7" />

            {/* Gear */}
            <g ref={gearRef}>
              <circle cx="80" cy="170" r="28" fill="none" stroke="#1e2535" strokeWidth="9" strokeDasharray="6 5" />
              <circle cx="80" cy="170" r="10" fill="#0a0e16" stroke="#2a3040" strokeWidth="2" />
              <circle cx="80" cy="170" r="4" fill="#ef127e" />
            </g>

            <text x="32" y="230" fill="#2a3545" fontSize="8" letterSpacing="2">BUILD • TEST • LAUNCH • SCALE</text>
          </svg>
        </div>

        <div className="copy-col">
          <h2>Why You Need Professional Web Design and Development Services</h2>
          <p>Your website is the first impression your customers see — so it must be fast, modern, and easy to use.</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px" }}>
            {points.map((pt) => (
              <li key={pt} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12, color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                <span style={{ color: "var(--ink)", fontWeight: 700, marginTop: 2, flexShrink: 0 }}>•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-black">Get Free Web Design Audit</a>
        </div>
      </div>
    </section>
  );
}