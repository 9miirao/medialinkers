"use client";
import { useEffect, useRef } from "react";

const cwStats = [
  { num: "+120%", lbl: "Increase in Organic Traffic" },
  { num: "3.4x", lbl: "Improved customer engagement" },
  { num: "+89%", lbl: "Increase in Keyword Rankings" },
  { num: "2.7x", lbl: "Growth in Qualified Leads" },
  { num: "+65%", lbl: "Faster Indexing & Content Visibility" },
];

export default function CwResults() {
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
          <h2>Results That Matter</h2>
        </div>
        <div className="stats" ref={statsRef}>
          {cwStats.map((s) => (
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