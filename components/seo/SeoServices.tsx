"use client";
import { useEffect, useRef } from "react";

const seoServices = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" /></svg>,
    title: "Keyword Research",
    desc: "Identify relevant keywords people search for to find your business.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M6 9a6 6 0 1 1 11.5 2.5H19a3 3 0 0 1 0 6H7a4 4 0 0 1-1-7.9" /></svg>,
    title: "On-Page SEO",
    desc: "Optimize page content and HTML to improve rankings.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="8" cy="8" r="3" /><circle cx="16" cy="16" r="3" /><path d="M10.1 9.9 13.9 14.1" /></svg>,
    title: "Off Page SEO",
    desc: "Build backlinks and authority to increase search visibility.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M4 7h4M4 12h16M4 17h10" strokeLinecap="round" /><circle cx="11" cy="7" r="1.4" fill="#16171b" /><circle cx="18" cy="17" r="1.4" fill="#16171b" /></svg>,
    title: "Technical SEO",
    desc: "Optimize your website backend for better crawling and indexing.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>,
    title: "Local SEO",
    desc: "Rank for local searches and appear in Google Maps results.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.6" strokeLinecap="round" /><circle cx="12" cy="17" r="0.6" fill="#16171b" /></svg>,
    title: "AEO",
    desc: "Optimize for AI engines like ChatGPT and Perplexity with direct answers.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8a3 3 0 1 1 6 0" /></svg>,
    title: "Shopify SEO",
    desc: "Improve Shopify store visibility and sales through SEO.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="9" cy="12" r="3" /><circle cx="15" cy="12" r="3" /></svg>,
    title: "Voice Search SEO",
    desc: "Optimize for users searching via voice commands.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={30} height={30}><circle cx="9" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /><path d="M3 4h2l2.4 12h9.2L19 8H6" /></svg>,
    title: "E-commerce SEO",
    desc: "Boost product visibility and conversions for your online store.",
  },
];

export default function SeoServices() {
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
      <div className="blob-dark rect md" style={{ width: 44, height: 44, top: "8%", right: "6%" }} />
      <div className="blob circleblob" style={{ width: 60, height: 60, bottom: "10%", left: "5%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 40 }}>
          <h2>Our SEO Marketing Services in Pakistan</h2>
        </div>
        <div className="cards" ref={cardsRef}>
          {seoServices.map((s) => (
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