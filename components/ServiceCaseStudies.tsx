"use client";
import { useEffect, useRef, useState } from "react";

export type CaseStudy = {
  tag: string; status: string; client: string;
  title: string; desc: string;
  metricLabel1: string; metricVal1: string;
  metricLabel2: string; metricVal2: string;
  bg: string;
};

export type CaseCategory = { label: string; key: string; };

interface Props {
  categories: CaseCategory[];
  studies: (CaseStudy & { category: string })[];
}

export default function ServiceCaseStudies({ categories, studies }: Props) {
  const [active, setActive] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = active === "All" ? studies : studies.filter(s => s.category === active);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".case-card");
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); } }); },
      { threshold: 0.1 }
    );
    cards.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, [active]);

  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="case-header-row">
          <div className="section-head" style={{ textAlign: "left" }}>
            <p style={{ color: "var(--muted)", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
              Proven Success Metrics
            </p>
            <h2 style={{ marginBottom: 10 }}>Our Case Studies</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Real campaigns. Real results. Examine our work that generated concrete growth.
            </p>
          </div>
          <div className="filter-row">
            <button className={`filter-pill${active === "All" ? " active" : ""}`} onClick={() => setActive("All")}>All Work</button>
            {categories.map(c => (
              <button key={c.key} className={`filter-pill${active === c.key ? " active" : ""}`} onClick={() => setActive(c.key)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="case-grid" ref={gridRef}>
          {filtered.map(c => (
            <div className="case-card" key={c.title}>
              <div className="case-img" style={{ background: c.bg }}>
                <div className="case-status-row">
                  <span className="case-tag">{c.tag}</span>
                  <span className="case-status">{c.status}</span>
                </div>
              </div>
              <div className="case-body">
                <p className="case-client">{c.client}</p>
                <h3 className="case-title">{c.title}</h3>
                <p className="case-desc">{c.desc}</p>
                <div className="case-foot">
                  <div className="case-metrics">
                    <div className="case-metric"><div className="lbl">{c.metricLabel1}</div><div className="val">{c.metricVal1}</div></div>
                    <div className="case-metric"><div className="lbl">{c.metricLabel2}</div><div className="val">{c.metricVal2}</div></div>
                  </div>
                  <a href="#" className="case-link">Case Study ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}