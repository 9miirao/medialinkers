"use client";
import Link from "next/link";
import { useState } from "react";

export default function ContactNavbar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="nav-bar">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">Media Linkers</Link>
        <div className="nav-links">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="#" className="nav-link">News</Link>
          <Link href="/contact" className="nav-link">Contact Us</Link>
        </div>
        <button
          className="nav-toggle"
          onClick={() => setMobileNavOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={`nav-mobile-menu${mobileNavOpen ? " open" : ""}`}>
        <Link href="/" className="nav-link">Home</Link>
        <Link href="#" className="nav-link">News</Link>
        <Link href="/contact" className="nav-link">Contact Us</Link>
      </div>
    </header>
  );
}