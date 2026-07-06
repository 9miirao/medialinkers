"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { num: "+400%", lbl: "Website traffic in 3 months" },
  { num: "5× ROI", lbl: "On social ads" },
  { num: "150%", lbl: "More Engagement" },
  { num: "2×", lbl: "Increase in leads" },
  { num: "90%", lbl: "Client Retention" },
];

const testimonials = [
  { t: "They know what they're doing. Our business started getting more online orders after their SEO and ads work. Very satisfied with their service.", n: "Bilal Ahmed", l: "Islamabad" },
  { t: "The team is very professional and friendly. They helped us improve our website and social media a lot. Really happy with the results.", n: "Ayesha Khan", l: "Lahore" },
  { t: "They always guide us properly and reply quickly. Our page is growing and getting more reach now. Will keep working with them.", n: "Saud", l: "Multan" },
];

export default function Results() {
  const statsRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const barsRef = useRef<SVGGElement>(null);
  const lineRef = useRef<SVGPolylineElement>(null);
  const bigNumRef = useRef<SVGTextElement>(null);
  const [teIdx, setTeIdx] = useState(0);
  const [teVisible, setTeVisible] = useState(true);

  // Scroll reveal stats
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

  // Animated dashboard bars
  useEffect(() => {
    if (!barsRef.current) return;
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 14; i++) {
      const r = document.createElementNS(ns, "rect");
      r.setAttribute("x", String(40 + i * 30));
      r.setAttribute("width", "14");
      r.setAttribute("fill", i % 2 ? "#3b82f6" : "#34d399");
      r.setAttribute("y", "230");
      r.setAttribute("height", "5");
      barsRef.current.appendChild(r);
    }

    const animate = () => {
      const rects = barsRef.current?.querySelectorAll("rect");
      rects?.forEach((r) => {
        const h = 20 + Math.random() * 150;
        r.setAttribute("height", String(h));
        r.setAttribute("y", String(240 - h));
      });
      const pts: string[] = [];
      for (let i = 0; i <= 14; i++) pts.push(`${40 + i * 30},${220 - Math.random() * 120}`);
      lineRef.current?.setAttribute("points", pts.join(" "));
      if (bigNumRef.current) bigNumRef.current.textContent = (1000000 + Math.floor(Math.random() * 50000)).toLocaleString();
    };
    animate();
    const t = setInterval(animate, 1500);
    return () => clearInterval(t);
  }, []);

  // Testimonial rotation
  useEffect(() => {
    const t = setInterval(() => {
      setTeVisible(false);
      setTimeout(() => { setTeIdx(i => (i + 1) % testimonials.length); setTeVisible(true); }, 300);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const te = testimonials[teIdx];

  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob circleblob" style={{ width: 70, height: 70, top: "6%", left: "4%" }} />
      <div className="blob" style={{ width: 100, height: 100, bottom: "8%", right: "8%", borderRadius: 30 }} />
      <div className="blob-dark lg" style={{ width: 58, height: 58, top: "12%", right: "14%" }} />
      <div className="blob-dark sm" style={{ width: 24, height: 24, bottom: "30%", left: "14%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 30 }}>
          <h2>Results We Deliver</h2>
        </div>

        <div className="stats" ref={statsRef}>
          {stats.map((s) => (
            <div className="stat" key={s.lbl}>
              <div className="num">{s.num}</div>
              <div className="lbl">{s.lbl}</div>
            </div>
          ))}
        </div>

        <div className="res-grid">
          {/* Dashboard */}
          <div className="dash-card">
            <svg ref={svgRef} viewBox="0 0 460 270" width="100%" height="100%">
              <rect width="460" height="270" fill="#0a0e16" />
              <text x="22" y="32" fill="#9aa3c0" fontSize="11" letterSpacing="1">REAL-TIME OVERLAYS</text>
              <text ref={bigNumRef} x="22" y="80" fill="#fff" fontSize="38" fontWeight="800">1,000,000</text>
              <g ref={barsRef} />
              <polyline ref={lineRef} points="0,0" fill="none" stroke="#34d399" strokeWidth="2.5" />
            </svg>
          </div>

          {/* Testimonial */}
          <div className="testi-card">
            <div className="quote-mark">&ldquo;</div>
            <p style={{ opacity: teVisible ? 1 : 0, transition: "opacity 0.4s" }}>{te.t}</p>
            <div className="who">
              <b>{te.n}</b>
              <span>{te.l}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
