"use client";
import { useEffect, useRef } from "react";

export default function SeoWhyNeeded() {
  const gearRef = useRef<SVGCircleElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const animGear = () => {
      if (gearRef.current) {
        gearRef.current.setAttribute("transform", `rotate(${(Date.now() / 20) % 360} 80 170)`);
      }
      frameRef.current = requestAnimationFrame(animGear);
    };
    frameRef.current = requestAnimationFrame(animGear);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const points = [
    "Over 50% of website traffic comes from organic search",
    "SEO generates a 14.6% conversion rate, higher than outbound marketing",
    "Google and AI search engines prioritize optimized, authoritative websites",
    "Local SEO helps businesses appear in Google Maps and \"near me\" searches",
  ];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap split">
        <div className="media-card">
          <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="250" fill="#0a0e16" />
            <circle ref={gearRef} cx="80" cy="170" r="34" fill="none" stroke="#3a3f4d" strokeWidth="10" strokeDasharray="6 6" />
            <text x="40" y="40" fill="#fff" fontSize="20" fontWeight="700">G</text>
            <text x="58" y="40" fill="#ef127e" fontSize="20" fontWeight="700">o</text>
            <text x="74" y="40" fill="#2f57ff" fontSize="20" fontWeight="700">o</text>
            <text x="90" y="40" fill="#3f8d3a" fontSize="20" fontWeight="700">g</text>
            <text x="106" y="40" fill="#ef127e" fontSize="20" fontWeight="700">l</text>
            <text x="116" y="40" fill="#3f8d3a" fontSize="20" fontWeight="700">e</text>
            <polyline points="40,200 90,180 140,190 190,140 240,150 290,90 340,60" fill="none" stroke="#3f8d3a" strokeWidth="3" />
            <rect x="230" y="55" width="120" height="60" rx="8" fill="#11161f" stroke="#262c38" />
            <text x="240" y="75" fill="#9aa3c0" fontSize="9">RANKINGS</text>
            <text x="240" y="98" fill="#fff" fontSize="16" fontWeight="700">+5,089</text>
          </svg>
        </div>

        <div className="copy-col">
          <h2>Why Your Business Needs SEO Services in Pakistan</h2>
          <p>
            If you are ignoring SEO, your business is losing 40–60% of potential revenue. You deserve online visibility, high-quality customers, and sustainable business growth — and we help your brand gain authority and reputation across Google and AI search engines.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px" }}>
            {points.map((pt) => (
              <li key={pt} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12, color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                <span style={{ color: "var(--ink)", fontWeight: 700, marginTop: 2 }}>•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}