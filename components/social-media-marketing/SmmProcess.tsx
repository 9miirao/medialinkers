"use client";
import { useEffect, useRef } from "react";

const steps = [
  "Industry & Competitor Analysis",
  "Website Audit",
  "Build Strategy",
  "Implement Strategy",
  "Results & Reporting",
];

export default function SmmProcess() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const items = ref.current.querySelectorAll(".step");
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
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left" }}>
          <h2>How We Work</h2>
        </div>
        <div className="process" ref={ref}>
          {steps.map((s, i) => (
            <>
              <div className="step" key={s}>{s}</div>
              {i < steps.length - 1 && (
                <span className="arrow-ico" key={`arr-${i}`}>➜</span>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  );
}