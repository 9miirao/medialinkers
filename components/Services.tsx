"use client";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}>
        <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
      </svg>
    ),
    title: "Search Engine Optimization (SEO)",
    desc: "Improve rankings of relevant keywords to increase visibility and drive qualified organic traffic.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}>
        <path d="M4 19.5V6a2 2 0 0 1 2-2h9l5 5v10.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <path d="M9 9h6M9 13h6M9 17h3" />
      </svg>
    ),
    title: "Content Marketing",
    desc: "Create and distribute valuable content to attract your audience, build authority, and earn trust.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}>
        <circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" />
        <path d="M8.6 10.6 15.4 7.4M8.6 13.4l6.8 3.2" />
      </svg>
    ),
    title: "Social Media Marketing",
    desc: "Grow brand awareness and online presence to support sales and community.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}>
        <rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Website Design & Development",
    desc: "Credible, fast, responsive websites that showcase products, services, and capture leads.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}>
        <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.4" fill="#16171b" />
      </svg>
    ),
    title: "PPC Advertising",
    desc: "Paid search and social campaigns that drive fast traffic, leads, and sales.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}>
        <path d="M4 20V12M10 20V6M16 20V9M22 20V3" strokeLinecap="round" />
      </svg>
    ),
    title: "Analytics & Reporting",
    desc: "Turn data into insight for better decisions and improved performance.",
  },
];

export default function Services() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".card");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("show"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="services" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob-dark rect lg" style={{ width: 50, height: 50, top: "6%", right: "5%" }} />
      <div className="blob-dark sm" style={{ width: 22, height: 22, bottom: "10%", left: "4%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 40 }}>
          <h2>Our Core Services</h2>
        </div>
        <div className="cards" ref={cardsRef}>
          {services.map((s) => (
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
