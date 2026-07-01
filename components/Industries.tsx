"use client";
import { useEffect, useState } from "react";

const row1 = ["E-commerce", "Healthcare", "Travel", "Automotive", "Legal"];
const row2 = ["Financial", "Beauty", "Entertainment", "Education", "Construction"];

export default function Industries() {
  const [rtNum, setRtNum] = useState(100);

  useEffect(() => {
    const t = setInterval(() => setRtNum(95 + Math.floor(Math.random() * 10)), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob-dark md" style={{ width: 48, height: 48, top: "4%", left: "5%" }} />
      <div className="blob-dark rect lg" style={{ width: 38, height: 38, bottom: "4%", right: "6%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 30 }}>
          <h2>Industries We Serve</h2>
        </div>

        <div className="industries-wrap">
          <div className="dash">
            <span>Analytics (Demo) — Real-Time: <b>{rtNum}</b></span>
            <span>Bounce Rate <b>20%</b></span>
            <span>Trend <span className="up">▲</span></span>
          </div>

          {/* Row 1 — scrolling forward */}
          <div className="ind-scroll-outer">
            <div className="ind-row">
              {[...row1, ...row1].map((tag, i) => (
                <span className="tag" key={`r1-${i}`}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Row 2 — scrolling reverse */}
          <div className="ind-scroll-outer">
            <div className="ind-row rev">
              {[...row2, ...row2].map((tag, i) => (
                <span className="tag" key={`r2-${i}`}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
