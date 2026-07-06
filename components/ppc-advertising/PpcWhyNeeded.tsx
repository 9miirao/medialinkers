"use client";
import { useEffect, useRef } from "react";

export default function PpcWhyNeeded() {
  const barRefs = useRef<SVGRectElement[]>([]);
  const frameRef = useRef<number>(0);
  const lineRef = useRef<SVGPolylineElement>(null);
  const bigNumRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const animate = () => {
      barRefs.current.forEach((bar) => {
        if (bar) {
          const h = 20 + Math.random() * 130;
          bar.setAttribute("height", String(h));
          bar.setAttribute("y", String(230 - h));
        }
      });
      const pts: string[] = [];
      for (let i = 0; i <= 10; i++) pts.push(`${40 + i * 32},${220 - Math.random() * 120}`);
      lineRef.current?.setAttribute("points", pts.join(" "));
      if (bigNumRef.current) {
        bigNumRef.current.textContent = `+${(200 + Math.floor(Math.random() * 50))}%`;
      }
      frameRef.current = setTimeout(animate, 1400) as unknown as number;
    };
    animate();
    return () => clearTimeout(frameRef.current);
  }, []);

  const points = [
    "Our PPC advertising services help your business appear in front of the right audience at the right time.",
    "As a trusted PPC advertising agency, we create and manage high-performing ad campaigns that maximise your ROI.",
    "Whether you need Google PPC advertising, Facebook PPC advertising, or complete paid ad management, we deliver.",
    "Our team builds data-driven strategies designed to convert — not just generate clicks.",
  ];

  const barColors = ["#ef127e", "#3f8d3a", "#ef127e", "#3f8d3a", "#ef127e", "#3f8d3a", "#ef127e", "#3f8d3a"];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap split">
        <div className="media-card">
          <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="250" fill="#0a0e16" />
            <text x="22" y="32" fill="#9aa3c0" fontSize="10" letterSpacing="1">AD PERFORMANCE LIVE</text>
            <text ref={bigNumRef} x="22" y="75" fill="#fff" fontSize="34" fontWeight="800">+220%</text>
            <text x="22" y="92" fill="#ef127e" fontSize="9">ROAS THIS MONTH</text>

            {barColors.map((color, i) => (
              <rect
                key={i}
                ref={(el) => { if (el) barRefs.current[i] = el; }}
                x={40 + i * 35}
                width="20"
                y="150"
                height="80"
                fill={color}
                opacity="0.7"
                rx="3"
              />
            ))}

            <polyline ref={lineRef} points="40,180 72,160 104,170 136,140 168,150 200,110 232,120 264,90 296,100 328,70 360,60" fill="none" stroke="#ef127e" strokeWidth="2" strokeLinecap="round" />

            <rect x="230" y="20" width="150" height="70" rx="8" fill="#11161f" stroke="#1e2535" strokeWidth="1" />
            <text x="240" y="40" fill="#9aa3c0" fontSize="8">CLICK-THROUGH RATE</text>
            <text x="240" y="62" fill="#3f8d3a" fontSize="22" fontWeight="800">8.4%</text>
            <text x="240" y="78" fill="#5a6070" fontSize="7">Industry avg: 2.1%</text>

            <text x="22" y="242" fill="#2a3545" fontSize="8" letterSpacing="2">TARGET • BID • CONVERT • SCALE</text>
          </svg>
        </div>

        <div className="copy-col">
          <h2>PPC Advertising Services That Deliver Fast, Measurable Results</h2>
          <p>Our PPC advertising services help your business appear in front of the right audience at the right time.</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px" }}>
            {points.map((pt) => (
              <li key={pt} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12, color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                <span style={{ color: "var(--ink)", fontWeight: 700, marginTop: 2, flexShrink: 0 }}>•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-black">Get Free PPC Audit</a>
        </div>
      </div>
    </section>
  );
}