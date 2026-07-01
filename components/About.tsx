"use client";
import { useEffect, useRef, useState } from "react";

// ── TypeWriter component ──────────────────────────────────────
// ── CycleWord component (same blink mechanic as Agency/Company) ──
function CycleWord({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words]);

  return (
    <span style={{ display: "inline-grid", verticalAlign: "bottom" }}>
      {words.map((w, i) => (
        <span
          key={w}
          style={{
            gridArea: "1/1",
            opacity: idx === i ? 1 : 0,
            transform: idx === i ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
            color: "#ef127e",
          }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
// ────────────────────────────────────────────────────────────────

export default function About() {
  const [sess, setSess] = useState(1893);
  const gearRef = useRef<SVGCircleElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSess(s => s + Math.floor(Math.random() * 40));
    }, 900);
    const animGear = () => {
      if (gearRef.current) {
        gearRef.current.setAttribute(
          "transform",
          `rotate(${(Date.now() / 20) % 360} 80 170)`
        );
      }
      frameRef.current = requestAnimationFrame(animGear);
    };
    frameRef.current = requestAnimationFrame(animGear);
    return () => {
      clearInterval(t);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap split">
        {/* Animated SVG card */}
        <div className="media-card">
          <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="250" fill="#0a0e16" />
            <circle
              ref={gearRef}
              cx="80" cy="170" r="34"
              fill="none" stroke="#3a3f4d"
              strokeWidth="10" strokeDasharray="6 6"
            />
            <text x="40" y="40" fill="#fff"    fontSize="20" fontWeight="700">G</text>
            <text x="58" y="40" fill="#ef127e" fontSize="20" fontWeight="700">o</text>
            <text x="74" y="40" fill="#2f57ff" fontSize="20" fontWeight="700">o</text>
            <text x="90" y="40" fill="#3f8d3a" fontSize="20" fontWeight="700">g</text>
            <text x="106" y="40" fill="#ef127e" fontSize="20" fontWeight="700">l</text>
            <text x="116" y="40" fill="#3f8d3a" fontSize="20" fontWeight="700">e</text>
            <polyline
              points="40,200 90,180 140,190 190,140 240,150 290,90 340,60"
              fill="none" stroke="#3f8d3a" strokeWidth="3"
            />
            <rect x="230" y="55" width="120" height="60" rx="8" fill="#11161f" stroke="#262c38" />
            <text x="240" y="75" fill="#9aa3c0" fontSize="9">SESSIONS</text>
            <text x="240" y="98" fill="#fff" fontSize="16" fontWeight="700">
              {sess.toLocaleString()}
            </text>
          </svg>
        </div>

        {/* Copy col */}
        <div className="copy-col">
          <h2>
  We&apos;re not just{" "}
  <b><CycleWord words={["marketers", "designers", "strategists"]} /></b>
  {" "}— we&apos;re your growth{" "}
  <b><CycleWord words={["partners.", "builders.", "creators."]} /></b>
</h2>
          <p>
            Media Linkers has 17+ years of experience in SEO, Content Marketing,
            Social Media Marketing, PPC Advertising, Website Design &amp; Development,
            and Analytics &amp; Reporting. Since 2008, we&apos;ve helped businesses grow
            sales, generate leads, build brand awareness, and connect with their target audience.
          </p>
          <a href="#contact" className="btn-black">Claim My Free Audit</a>
        </div>
      </div>
    </section>
  );
}