"use client";
import { useEffect, useRef } from "react";

const ppcStats = [
  { num: "+220%", lbl: "Increase in high-intent conversions" },
  { num: "3.8x", lbl: "Higher return on ad spend (ROAS)" },
  { num: "+160%", lbl: "Growth in qualified traffic" },
  { num: "2.4x", lbl: "More sales-ready leads generated" },
  { num: "+95%", lbl: "Improved ad visibility & click-through rates" },
];

export default function PpcResults() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!statsRef.current) return;
    const items = statsRef.current.querySelectorAll(".stat");
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); } }); },
      { threshold: 0.15 }
    );
    items.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left" }}>
          <h2>Why Businesses Trust Our PPC Advertising Agency</h2>
        </div>
        <div className="stats" ref={statsRef}>
          {ppcStats.map((s) => (
            <div className="stat" key={s.lbl}>
              <div className="num">{s.num}</div>
              <div className="lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}