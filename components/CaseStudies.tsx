"use client";
import { useEffect, useRef, useState } from "react";

const categories = ["All", "SEO", "Social Media Marketing", "Content Writing", "Web Design/Development", "PPC Advertising"];

const caseStudies = [
  { category: "SEO", tag: "Search Engine Campaign", status: "Completed", client: "Atlanta Law Firm (Fox & Moghul)", title: "SEO Dominance Campaign", desc: "Structured target-term SEO optimization capturing highly commercial regional inquiries for civil litigation search trends.", metricLabel1: "ORGANIC CLICKS", metricVal1: "+210% Growth", metricLabel2: "MONTHLY LEADS", metricVal2: "3.4x Increase", bg: "linear-gradient(135deg,#2b2b30,#46474d)" },
  

  { category: "Social Media Marketing", tag: "Brand Growth Campaign", status: "Live", client: "Pure Glow Skincare Co.", title: "Instagram & TikTok Growth Engine", desc: "Full-funnel organic and paid social strategy built around UGC creative testing and influencer seeding.", metricLabel1: "FOLLOWER GROWTH", metricVal1: "+312% Growth", metricLabel2: "ENGAGEMENT RATE", metricVal2: "4.1x Increase", bg: "linear-gradient(135deg,#1e1b4b,#3730a3)" },
  
  { category: "Content Writing", tag: "Editorial Strategy", status: "Live", client: "Northfield Financial Advisors", title: "Authority Content Engine", desc: "Long-form, SEO-aligned editorial content positioning the firm as a trusted regional financial authority.", metricLabel1: "BLOG TRAFFIC", metricVal1: "+225% Growth", metricLabel2: "AVG TIME ON PAGE", metricVal2: "+58% Reduc", bg: "linear-gradient(135deg,#1a2e1a,#2d4a2d)" },
  

  { category: "Web Design/Development", tag: "Corporate Web Portal", status: "Live Site", client: "RMS Home Automation Services", title: "Atlanta Tech Ecosystem", desc: "Complete modern UI overhaul replacing a standard template with specialized conversion funnels. Designed exclusively for high-ticket clients.", metricLabel1: "BOUNCE RATE", metricVal1: "-34% Drop", metricLabel2: "SITE SPEED", metricVal2: "0.9s Load", bg: "linear-gradient(135deg,#0c0e1a,#1c2240)" },
  

  { category: "PPC Advertising", tag: "Paid Search Campaign", status: "Live", client: "Apex HVAC Solutions", title: "Google Ads Lead Generation Sprint", desc: "Aggressive search and local service ads campaign targeting emergency repair intent keywords across three metro areas.", metricLabel1: "COST PER LEAD", metricVal1: "-47% Reduc", metricLabel2: "QUALIFIED LEADS", metricVal2: "3.1x Increase", bg: "linear-gradient(135deg,#451a03,#7c2d12)" },
  
];

export default function CaseStudies() {
  const [active, setActive] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = active === "All" ? caseStudies : caseStudies.filter((c) => c.category === active);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".case-card");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, [active]);

  return (
    <section className="section" id="case-studies" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob-dark sm" style={{ width: 24, height: 24, top: "8%", left: "4%" }} />

      <div className="wrap">
        <div className="case-header-row">
          <div className="section-head" style={{ textAlign: "left", maxWidth: 560 }}>
            <p style={{ color: "var(--muted)", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
              Proven Success Metrics
            </p>
            <h2 style={{ marginBottom: 10 }}>Our Case Studies</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              We don&apos;t just build beautiful interfaces; we measure performance. Examine our real-world campaigns that generated concrete growth.
            </p>
          </div>

          <div className="filter-row">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${active === cat ? "active" : ""}`}
                onClick={() => setActive(cat)}
              >
                {cat === "All" ? "All Work" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="case-grid" ref={gridRef}>
          {filtered.map((c) => (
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
                    <div className="case-metric">
                      <div className="lbl">{c.metricLabel1}</div>
                      <div className="val">{c.metricVal1}</div>
                    </div>
                    <div className="case-metric">
                      <div className="lbl">{c.metricLabel2}</div>
                      <div className="val">{c.metricVal2}</div>
                    </div>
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