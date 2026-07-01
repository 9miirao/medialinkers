"use client";
import { useEffect, useRef } from "react";

const cwServices = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><rect x="3" y="3" width="7" height="4" rx="1" /><rect x="3" y="10" width="18" height="2" rx="1" /><rect x="3" y="15" width="14" height="2" rx="1" /></svg>,
    title: "SEO-friendly website content",
    desc: "We create clean, engaging website content that is fully optimised for search engines.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>,
    title: "Blog Writing & Content Planning",
    desc: "From topic research to final drafts, we deliver strategic blogs that boost organic traffic.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></svg>,
    title: "Product & Service Page Copy",
    desc: "Get persuasive, SEO-optimised copy that clearly explains your offer and drives conversions.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /><circle cx="4" cy="12" r="1" fill="#16171b" /></svg>,
    title: "Long-Form Articles That Build Authority",
    desc: "We craft detailed, research-backed articles that position your brand as an expert.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></svg>,
    title: "Brand-Focused Content Writing Services",
    desc: "Your audience gets clear, helpful content that speaks directly to their needs.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>,
    title: "Complete SEO Content Writing Solutions",
    desc: "From keyword research to final optimisation, we handle your entire content process.",
  },
];

export default function CwServices() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".card");
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); } }); },
      { threshold: 0.15 }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left" }}>
          <h2>Our SEO Content Writing Services</h2>
        </div>
        <div className="cards" ref={cardsRef}>
          {cwServices.map((s) => (
            <div className="card" key={s.title}>
              {s.icon}
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}