"use client";
import { useEffect, useRef } from "react";

const smmStats = [
  { num: "3.2x", lbl: "higher engagement rate on posts" },
  { num: "70%+", lbl: "of consumers buy from brands they follow" },
  { num: "4.5x", lbl: "increase in website traffic from social" },
  { num: "2x", lbl: "lower customer acquisition cost" },
  { num: "90%", lbl: "Client Retention rate" },
];

export default function SmmResults() {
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
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left" }}>
          <h2>Results That Matter</h2>
        </div>
        <div className="stats" ref={statsRef}>
          {smmStats.map((s) => (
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