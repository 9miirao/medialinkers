"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header style={{ position: "relative", zIndex: 10, background: "#fff" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 24px", maxWidth: 1180, margin: "0 auto" }}>
        <div className="logo" style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--ink)" }}>
          Media Linkers
        </div>

        {/* Desktop links */}
        <div className="nav-links-desktop" style={{ display: "flex", gap: 34 }}>
          <a href="#" style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 500, transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>Home</a>
          <a href="#" style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 500, transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>News</a>
          <a href="#contact" style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 500, transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>Contact Us</a>
        </div>

        {/* Mobile toggle */}
        <div
          onClick={() => setOpen(!open)}
          style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer" }}
          className="menu-toggle-btn"
        >
          <span style={{ width: 24, height: 2, background: "var(--ink)", display: "block" }} />
          <span style={{ width: 24, height: 2, background: "var(--ink)", display: "block" }} />
          <span style={{ width: 24, height: 2, background: "var(--ink)", display: "block" }} />
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "#fff", borderTop: "1px solid var(--line)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          <a href="#" style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 500 }}>Home</a>
          <a href="#" style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 500 }}>News</a>
          <a href="#contact" style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 500 }}>Contact Us</a>
        </div>
      )}

      <style>{`
        @media (max-width: 880px) {
          .nav-links-desktop { display: none !important; }
          .menu-toggle-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
