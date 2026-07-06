"use client";
import { useEffect, useRef } from "react";

const smmServices = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M3 3h18v14H3z" strokeLinecap="round" /><path d="M7 7h4M7 11h8M7 15h5" strokeLinecap="round" /></svg>,
    title: "Social Media Strategy Development",
    desc: "From audience research to content planning, we set the roadmap for growth.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="9" cy="7" r="3" /><circle cx="15" cy="7" r="3" /><path d="M3 21v-2a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v2" /><circle cx="17" cy="11" r="2" fill="#16171b" /></svg>,
    title: "Account Setup & Optimization",
    desc: "We create and optimize social profiles for maximum visibility that look professional.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>,
    title: "Content Creation & Management",
    desc: "Our team manages your content calendar to keep posting consistent and help it grow.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><line x1="12" y1="3" x2="12" y2="1" /><line x1="12" y1="21" x2="12" y2="23" /></svg>,
    title: "Meta Ads",
    desc: "Run targeted ad campaigns and optimize every ad for clicks, conversions, and ROI.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M12 20V10M18 20V4M6 20v-4" strokeLinecap="round" /></svg>,
    title: "Analytics & Reporting",
    desc: "Track your performance. We turn data into decisions that help your business grow.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" strokeLinecap="round" /></svg>,
    title: "Branding & Rebranding",
    desc: "We create a cohesive visual identity. Your brand will stand out with consistent, modern design.",
  },
];

export default function SmmServices() {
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
          <h2>Our Social Media Marketing Services</h2>
        </div>
        <div className="cards" ref={cardsRef}>
          {smmServices.map((s) => (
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