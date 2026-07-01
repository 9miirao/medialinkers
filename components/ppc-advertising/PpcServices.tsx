"use client";
import { useEffect, useRef } from "react";

const ppcServices = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" strokeLinecap="round" /></svg>,
    title: "Google PPC Advertising",
    desc: "We create and optimise search, display, and shopping campaigns that drive high-intent traffic straight to your business.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="#16171b" width={30} height={30}><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.5.3v2.7h-1.7c-1.3 0-1.6.6-1.6 1.6V12h3.2l-.4 2.9h-2.8v7A10 10 0 0 0 22 12z" /></svg>,
    title: "Facebook PPC Advertising",
    desc: "Reach the right audience with highly targeted social ads designed to boost engagement, conversions, and brand awareness.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" strokeLinecap="round" /></svg>,
    title: "PPC Advertising Management",
    desc: "From keyword research to ongoing optimisation, we manage your campaigns end-to-end for maximum ROI and performance.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="M7 8h10M7 12h6" strokeLinecap="round" /></svg>,
    title: "Landing Page Optimisation",
    desc: "We improve your landing pages to increase conversions and lower cost-per-click.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" /><circle cx="8" cy="6" r="2" fill="#16171b" /><circle cx="16" cy="12" r="2" fill="#16171b" /><circle cx="10" cy="18" r="2" fill="#16171b" /></svg>,
    title: "Retargeting & Remarketing Campaigns",
    desc: "Bring visitors back and turn them into paying customers with smart retargeting strategies.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" /></svg>,
    title: "Monthly Reporting & Insights",
    desc: "Clear, easy-to-understand reports showing results, spending, and growth opportunities.",
  },
];

export default function PpcServices() {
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
          <h2>What We Offer</h2>
        </div>
        <div className="cards" ref={cardsRef}>
          {ppcServices.map((s) => (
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