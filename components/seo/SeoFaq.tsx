"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What makes your SEO services different?",
    a: "We focus on complete website SEO, combining technical optimization, content strategy, and local + international SEO for sustainable growth.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "SEO typically shows improvements within 3–6 months, depending on competition and website condition.",
  },
  {
    q: "Do you offer local SEO services?",
    a: "Yes, we provide local SEO services to help businesses rank in Google Maps and local search results.",
  },
  {
    q: "Are your services suitable for international businesses?",
    a: "Yes. Our international SEO services help businesses target global markets effectively.",
  },
  {
    q: "Do you provide monthly reports?",
    a: "Yes, every package includes monthly analytics reporting so you can track rankings, traffic, and leads.",
  },
  {
    q: "Can SEO work alongside PPC advertising?",
    a: "Absolutely. SEO and PPC complement each other — SEO builds long-term authority while PPC drives immediate traffic.",
  },
];

export default function SeoFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob circleblob" style={{ width: 80, height: 80, top: "8%", left: "2%" }} />
      <div className="blob-dark rect md" style={{ width: 36, height: 36, bottom: "10%", right: "8%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 36 }}>
          <h2>SEO Services in Pakistan – FAQs</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item${openIdx === i ? " open" : ""}`}>
              <button
                className="faq-question"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                aria-expanded={openIdx === i}
              >
                <span>{faq.q}</span>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}