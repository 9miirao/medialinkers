"use client";
import { useEffect, useRef } from "react";

const seoStats = [
  { num: "50%+", lbl: "of total website traffic comes from organic search" },
  { num: "14.6%", lbl: "conversion rate from SEO (vs 1.7% outbound)" },
  { num: "24/7", lbl: "SEO works around the clock — no ad budget needed" },
  { num: "2.8x", lbl: "higher growth in traffic & leads with SEO" },
];

export default function SeoResults() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!statsRef.current) return;
    const items = statsRef.current.querySelectorAll(".stat");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob circleblob" style={{ width: 70, height: 70, top: "6%", left: "4%" }} />
      <div className="blob-dark sm" style={{ width: 24, height: 24, bottom: "30%", right: "14%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left" }}>
          <h2>Results That Matter</h2>
        </div>
        <div className="stats seo-stats" ref={statsRef}>
          {seoStats.map((s) => (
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