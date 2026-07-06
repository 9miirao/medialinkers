"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const iconServices = [
  {
    label: "SEO", href: "/seo",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" /></svg>,
  },
  {
    label: "Social Media Marketing", href: "/social-media-marketing",
    icon: <svg viewBox="0 0 24 24" fill="#16171b"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.5.3v2.7h-1.7c-1.3 0-1.6.6-1.6 1.6V12h3.2l-.4 2.9h-2.8v7A10 10 0 0 0 22 12z" /></svg>,
  },
  {
    label: "Content Writing", href: "/content-writing",
    icon: <span className="icon-letter">W.</span>,
  },
  {
    label: "Web Development", href: "/web-development",
    icon: <span className="icon-letter icon-letter-light">JS</span>,
    dark: true,
  },
  {
    label: "PPC Advertising", href: "/ppc-advertising",
    icon: <svg viewBox="0 0 24 24" fill="#16171b"><path d="M9 3 3 21h4l1.5-4h7l1.5 4h4L15 3H9zm1.6 4.4 2-.1 2 9.7h-9z" /></svg>,
  },
];

const reelWords = ["GROWTH", "REACH", "ENGAGEMENT", "LEADS"];

export default function SmmHero() {
  const [cycleIdx, setCycleIdx] = useState(0);
  const [reelIdx, setReelIdx] = useState(0);
  const [splashShow, setSplashShow] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({ transform: "rotate(-7deg) scale(0.94)" });
  const [cardWidth, setCardWidth] = useState("58%");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setCycleIdx(i => (i + 1) % 2), 2200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setSplashShow(false);
      setReelIdx(i => (i + 1) % reelWords.length);
      setTimeout(() => setSplashShow(true), 150);
    }, 1800);
    setSplashShow(true);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let locked = true;
    let animProgress = 0;
    let ticking = false;

    const handleWheel = (e: WheelEvent) => {
      if (!locked) {
        if (window.scrollY <= 0 && e.deltaY < 0) {
          locked = true;
          animProgress = 1;
        } else return;
      }
      e.preventDefault();
      const delta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 80);
      animProgress = Math.min(Math.max(animProgress + delta / 300, 0), 1);
      if (!ticking) {
        requestAnimationFrame(() => {
          setTiltStyle({ transform: `rotate(${-7 + 7 * animProgress}deg) scale(${0.94 + 0.06 * animProgress})` });
          setCardWidth(`${58 + 42 * animProgress}%`);
          ticking = false;
        });
        ticking = true;
      }
      if (animProgress >= 1) locked = false;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <>
      <header className="nav-bar">
        <div className="nav-inner">
  <a
  href="/admin"
  title="Admin"
  style={{
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "var(--bg2)",
    border: "1px solid var(--line)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "background 0.2s",
  }}
  onMouseEnter={e => (e.currentTarget.style.background = "var(--ink)")}
  onMouseLeave={e => (e.currentTarget.style.background = "var(--bg2)")}
>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={16} height={16}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
</a>
          <Link href="/" className="nav-logo">Media Linkers</Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="#" className="nav-link">News</Link>
            <Link href="/contact" className="nav-link">Contact Us</Link>
          </div>
          <button className="nav-toggle" onClick={() => setMobileNavOpen(o => !o)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
        <div className={`nav-mobile-menu${mobileNavOpen ? " open" : ""}`}>
          <Link href="/" className="nav-link">Home</Link>
          <Link href="#" className="nav-link">News</Link>
          <Link href="/contact" className="nav-link">Contact Us</Link>
        </div>
      </header>

      <section className="hero" style={{ position: "relative", overflow: "hidden", padding: "6px 0 36px" }}>
        <div className="blob circleblob" style={{ width: 90, height: 90, top: "2%", right: "4%", opacity: 0.45 }} />
        <div className="blob" style={{ width: 46, height: 46, bottom: "8%", left: "3%", borderRadius: 14, opacity: 0.4 }} />

        <div className="wrap">
          <div className="icon-row" style={{ paddingLeft: 18, paddingRight: 18 }}>
            {iconServices.map((s, i) => (
              <Link href={s.href} className="icon-item" key={i}>
                <div className="icon-circle" style={s.dark ? { background: "#16171b", borderColor: "#16171b" } : {}}>
                  {s.icon}
                </div>
                <span>{s.label}</span>
              </Link>
            ))}
          </div>

          <div className="hero-grid">
            <div className="hero-title-wrap">
              <h1>
                Leading{" "}
                <span className="cycle-wrap">
                  <span className={`cycle-word${cycleIdx === 0 ? " show" : ""}`}>Social Media Agency</span>
                  <span className={`cycle-word${cycleIdx === 1 ? " show" : ""}`}>Social Media Compony</span>
                </span>
                {" "}<span></span>in Pakistan
              </h1>
            </div>

            <div className="tilt-card" style={{ width: cardWidth }}>
              <div className="corner tl" />
              <div className="corner bl" />
              <div className="tilt-inner" ref={tiltRef} style={tiltStyle}>
                <div className="rec-dot"><i />SOCIAL LIVE</div>
                <div className="reel">
                  {reelWords.map((w, i) => (
                    <span key={w} className={`reel-word${reelIdx === i ? " show" : ""}`}>{w}</span>
                  ))}
                  <div className={`splash${splashShow ? " show" : ""}`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}