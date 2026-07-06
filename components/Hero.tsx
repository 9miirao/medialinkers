"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const iconServices = [
  {
    label: "SEO",
    href: "/seo",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="2.2">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Social Media Marketing",
    href: "/social-media-marketing",
    icon: (
      <svg viewBox="0 0 24 24" fill="#16171b">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.5.3v2.7h-1.7c-1.3 0-1.6.6-1.6 1.6V12h3.2l-.4 2.9h-2.8v7A10 10 0 0 0 22 12z" />
      </svg>
    ),
  },
  {
    label: "Content Writing",
    href: "/content-writing",
    icon: <span className="icon-letter">W.</span>,
  },
  {
    label: "Web Development",
    href: "/web-development",
    icon: <span className="icon-letter icon-letter-light">JS</span>,
    dark: true,
  },
  {
    label: "PPC Advertising",
    href: "/ppc-advertising",
    icon: (
      <svg viewBox="0 0 24 24" fill="#16171b">
        <path d="M9 3 3 21h4l1.5-4h7l1.5 4h4L15 3H9zm1.6 4.4 2-.1 2 9.7h-9z" />
      </svg>
    ),
  },
];

const reelWords = ["GROWTH", "PARTNER", "RESULTS", "STRATEGY"];

export default function Hero() {
  const [cycleIdx, setCycleIdx] = useState(0);
  const [reelIdx, setReelIdx] = useState(0);
  const [splashShow, setSplashShow] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({ transform: "rotate(-7deg) scale(0.94)" });
  const [cardWidth, setCardWidth] = useState("58%");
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
        } else {
          return;
        }
      }
      e.preventDefault();
      const delta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 80);
      animProgress = Math.min(Math.max(animProgress + delta / 300, 0), 1);
      if (!ticking) {
        requestAnimationFrame(() => {
          const rot = -7 + 7 * animProgress;
          const scale = 0.94 + 0.06 * animProgress;
          const w = 58 + 42 * animProgress;
          setTiltStyle({ transform: `rotate(${rot}deg) scale(${scale})` });
          setCardWidth(`${w}%`);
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
          {/* Logo — left */}
          <span className="nav-logo">Media Linkers</span>

          {/* Nav links — center/right (hidden on mobile) */}
          <div className="nav-links">
            <a href="/" className="nav-link">Home</a>
            <a href="/blog" className="nav-link">Blog</a>
            <a href="/contact" className="nav-link">Contact Us</a>
          </div>

          {/* Admin icon — right of nav links */}
            <a
            href="/admin"
            title="Admin Panel"
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "var(--bg2)",
              border: "1px solid var(--line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "background 0.2s, border-color 0.2s",
              marginLeft: 8,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "var(--ink)";
              e.currentTarget.style.borderColor = "var(--ink)";
              (e.currentTarget.querySelector("svg") as SVGElement).style.stroke = "#fff";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "var(--bg2)";
              e.currentTarget.style.borderColor = "var(--line)";
              (e.currentTarget.querySelector("svg") as SVGElement).style.stroke = "currentColor";
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={15} height={15}>
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="nav-toggle"
            onClick={() => setMobileNavOpen(o => !o)}
            aria-label="Toggle menu"
            style={{ marginLeft: 8 }}
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`nav-mobile-menu${mobileNavOpen ? " open" : ""}`}>
          <a href="/" className="nav-link">Home</a>
          <a href="/blog" className="nav-link">Blog</a>
          <a href="/contact" className="nav-link">Contact Us</a>
        </div>
      </header>

      <section className="hero" style={{ position: "relative", overflow: "hidden", padding: "6px 0 36px" }}>
        <div className="blob circleblob" style={{ width: 120, height: 120, top: 0, right: 60, opacity: 0.5 }} />
        <div className="blob circleblob" style={{ width: 50, height: 50, top: 40, left: "5%", opacity: 0.4 }} />
        <div className="blob" style={{ width: 30, height: 30, top: "18%", right: "18%", borderRadius: 10, opacity: 0.35 }} />

        <div className="wrap">
          <div className="icon-row" style={{ paddingLeft: 15, paddingRight: 18 }}>
            {iconServices.map((s, i) => (
              <Link href={s.href} className="icon-item" key={i}>
                <div
                  className="icon-circle"
                  style={s.dark ? { background: "#16171b", borderColor: "#16171b" } : {}}
                >
                  {s.icon}
                </div>
                <span>{s.label}</span>
              </Link>
            ))}
          </div>

          <div className="hero-grid">
            <div className="hero-title-wrap">
              <h1>
                Pakistan&apos;s No. 1 Digital Marketing{" "}
                <span className="cycle-wrap">
                  <span className={`cycle-word${cycleIdx === 0 ? " show" : ""}`}>Agency</span>
                  <span className={`cycle-word${cycleIdx === 1 ? " show" : ""}`}>Company</span>
                </span>
              </h1>
            </div>

            <div className="tilt-card" style={{ width: cardWidth }}>
              <div className="corner tl" />
              <div className="corner bl" />
              <div className="tilt-inner" ref={tiltRef} style={tiltStyle}>
                <div className="rec-dot">
                  <i />
                  SHOWREEL
                </div>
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