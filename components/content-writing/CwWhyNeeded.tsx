"use client";
import { useEffect, useRef } from "react";

export default function CwWhyNeeded() {
  const gearRef = useRef<SVGGElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const animate = () => {
      if (gearRef.current) {
        gearRef.current.setAttribute("transform", `rotate(${(Date.now() / 25) % 360} 100 160)`);
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const points = [
    "We research your audience, understand their needs, and write content that answers their questions clearly.",
    "This helps your website rank higher and keeps visitors on your page longer — turning traffic into real business growth.",
    "Quality content builds authority, trust, and drives consistent organic leads without paid ads.",
    "Businesses with strong content strategies generate 3x more leads than those without.",
  ];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap split">
        <div className="media-card">
          <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="250" fill="#0a0e16" />
            {/* Animated gear group */}
            <g ref={gearRef}>
              <circle cx="100" cy="160" r="38" fill="none" stroke="#2a3040" strokeWidth="12" strokeDasharray="8 6" />
              <circle cx="100" cy="160" r="14" fill="#0a0e16" stroke="#3a4050" strokeWidth="3" />
              <circle cx="100" cy="160" r="5" fill="#ef127e" />
            </g>
            {/* Second smaller gear */}
            <circle cx="148" cy="130" r="22" fill="none" stroke="#1e2535" strokeWidth="8" strokeDasharray="5 4" />
            <circle cx="148" cy="130" r="7" fill="#0a0e16" stroke="#2a3040" strokeWidth="2" />
            {/* Document lines */}
            <rect x="200" y="40" width="160" height="180" rx="10" fill="#11161f" stroke="#1e2535" strokeWidth="1" />
            <rect x="216" y="60" width="80" height="8" rx="4" fill="#2a3545" />
            <rect x="216" y="78" width="120" height="6" rx="3" fill="#1e2535" />
            <rect x="216" y="92" width="100" height="6" rx="3" fill="#1e2535" />
            <rect x="216" y="106" width="110" height="6" rx="3" fill="#1e2535" />
            <rect x="216" y="126" width="120" height="6" rx="3" fill="#1e2535" />
            <rect x="216" y="140" width="90" height="6" rx="3" fill="#1e2535" />
            <rect x="216" y="154" width="105" height="6" rx="3" fill="#1e2535" />
            {/* SEO badge */}
            <rect x="216" y="174" width="56" height="22" rx="11" fill="#ef127e" />
            <text x="244" y="189" fill="#fff" fontSize="9" fontWeight="700" textAnchor="middle">SEO ✓</text>
            {/* Google label */}
            <text x="40" y="36" fill="#fff" fontSize="18" fontWeight="700">G</text>
            <text x="56" y="36" fill="#ef127e" fontSize="18" fontWeight="700">o</text>
            <text x="70" y="36" fill="#3f8d3a" fontSize="18" fontWeight="700">o</text>
            <text x="84" y="36" fill="#ef127e" fontSize="18" fontWeight="700">g</text>
            <text x="98" y="36" fill="#3f8d3a" fontSize="18" fontWeight="700">l</text>
            <text x="107" y="36" fill="#fff" fontSize="18" fontWeight="700">e</text>
            <text x="40" y="230" fill="#3a4555" fontSize="8" letterSpacing="2">PRECISION • SYNC • PERFORMANCE</text>
          </svg>
        </div>

        <div className="copy-col">
          <h2>Why Our SEO Content Writing Works</h2>
          <p>
            We don&apos;t just add keywords and hope for the best. We research your audience, understand their needs, and write content that answers their questions clearly.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px" }}>
            {points.map((pt) => (
              <li key={pt} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12, color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                <span style={{ color: "var(--ink)", fontWeight: 700, marginTop: 2, flexShrink: 0 }}>•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-black">Get Free Content Audit</a>
        </div>
      </div>
    </section>
  );
}