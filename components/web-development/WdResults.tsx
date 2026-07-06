"use client";
import { useEffect, useRef } from "react";

const wdStats = [
  { num: "+140%", lbl: "Increase in website conversions" },
  { num: "3.4x", lbl: "Boost in customer engagement" },
  { num: "+98%", lbl: "Growth in page speed and performance" },
  { num: "2.6x", lbl: "Growth in Qualified Leads" },
  { num: "+75%", lbl: "Improved search visibility" },
];

export default function WdResults() {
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
          <h2>Why Businesses Trust Our Web Design Agency</h2>
        </div>
        <div className="stats" ref={statsRef}>
          {wdStats.map((s) => (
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