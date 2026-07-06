"use client";
import { useEffect, useRef } from "react";

const wdServices = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><rect x="3" y="3" width="18" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
    title: "Custom Web Design",
    desc: "Beautiful, responsive designs tailored to your brand and audience.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>,
    title: "Website Redesign",
    desc: "Modernise outdated websites with fresh layouts and improved user experience.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
    title: "Full Web Development",
    desc: "Secure, high-performance development with clean coding and strong functionality.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="9" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /><path d="M3 4h2l2.4 12h9.2L19 8H6" /></svg>,
    title: "E-commerce Development",
    desc: "Scalable online stores with smooth checkout experiences and powerful features.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="M7 8h10M7 12h6" strokeLinecap="round" /></svg>,
    title: "Landing Page Design",
    desc: "High-converting landing pages built to increase leads and sales.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    title: "Ongoing Website Support",
    desc: "We help maintain, update, and improve your website for long-term success.",
  },
];

export default function WdServices() {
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
          {wdServices.map((s) => (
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