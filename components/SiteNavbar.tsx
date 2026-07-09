"use client";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function SiteNavbar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="nav-bar">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">Media Linkers</Link>
        <div className="nav-right">
          <div className="nav-links">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/blog" className="nav-link">Blog</Link>
            <Link href="/contact" className="nav-link">Contact Us</Link>
          </div>
          {session && (
            <a href="/admin" className="nav-admin-icon" aria-label="Admin Dashboard">
              <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="2" width={18} height={18}>
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </a>
          )}
        </div>
        <button className="nav-toggle" onClick={() => setMobileNavOpen(o => !o)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
      <div className={`nav-mobile-menu${mobileNavOpen ? " open" : ""}`}>
        <Link href="/" className="nav-link" onClick={() => setMobileNavOpen(false)}>Home</Link>
        <Link href="/blog" className="nav-link" onClick={() => setMobileNavOpen(false)}>Blog</Link>
        <Link href="/contact" className="nav-link" onClick={() => setMobileNavOpen(false)}>Contact Us</Link>
        {session && <a href="/admin" className="nav-link">Admin Dashboard</a>}
      </div>
    </header>
  );
}