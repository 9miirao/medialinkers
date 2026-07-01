"use client";

export default function SmmPackages() {
  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left" }}>
          <h2>Social Media Marketing Packages</h2>
        </div>

        <div className="pkg-grid">

          {/* Starter */}
          <div className="pkg-card">
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={40} height={40}>
                <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
              <h3 className="pkg-name">Starter Package</h3>
              <p className="pkg-subtitle">Perfect for small businesses building their online presence.</p>
              <div className="pkg-price-row">
                <span className="pkg-old-price">Rs.40,000</span>
                <span className="pkg-price">Rs.35,000</span>
                <span className="pkg-period">/Month</span>
              </div>
            </div>
            <ul className="pkg-features">
              {["2 platforms (Facebook and Instagram)", "8 monthly posts & story designs", "Basic ads setup and audience targeting", "Monthly performance report"].map((f) => (
                <li key={f}><span className="pkg-check">✓</span><span>{f}</span></li>
              ))}
            </ul>
            <a href="#contact" className="pkg-btn-outline" style={{ display: "block", textAlign: "center", marginTop: 24, marginBottom: 16 }}>
              Purchase Now 🛒
            </a>
            <p className="pkg-goal">Goal: Build brand awareness and start growing your audience.</p>
          </div>

          {/* Growth — highlighted */}
          <div className="pkg-card pkg-highlight" style={{ position: "relative", overflow: "hidden" }}>
            <div className="pkg-ribbon">Best Seller</div>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={40} height={40}>
                <path d="M12 2L9 9H2l5.5 4-2 7L12 16l6.5 4-2-7L22 9h-7z" />
              </svg>
              <h3 className="pkg-name">Growth Package</h3>
              <p className="pkg-subtitle">Ideal for growing brands looking to boost engagement and reach.</p>
              <div className="pkg-price-row">
                <span className="pkg-old-price">Rs.80,000</span>
                <span className="pkg-price">Rs.60,000</span>
                <span className="pkg-period">/Month</span>
              </div>
            </div>
            <ul className="pkg-features">
              {["4 platforms (Facebook, Instagram, LinkedIn, TikTok)", "15 monthly posts, reels, and story sets", "Ad campaign management + A/B testing", "Monthly analytics & strategy review"].map((f) => (
                <li key={f}><span className="pkg-check">✓</span><span>{f}</span></li>
              ))}
            </ul>
            <a href="#contact" className="btn-black" style={{ display: "block", textAlign: "center", marginTop: 24, marginBottom: 16 }}>
              Purchase Now 🛒
            </a>
            <p className="pkg-goal">Goal: Boost reach and expand beyond local audience.</p>
          </div>

          {/* Pro */}
          <div className="pkg-card">
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={40} height={40}>
                <path d="M12 2l2.8 5.6L21 9l-4.5 4.4 1 6.4L12 17l-5.5 2.8 1-6.4L3 9l6.2-.4z" />
              </svg>
              <h3 className="pkg-name">Pro Package</h3>
              <p className="pkg-subtitle">Designed for established businesses aiming for high-impact social presence.</p>
              <div className="pkg-price-row">
                <span className="pkg-old-price">Rs.1,25,000</span>
                <span className="pkg-price">Rs.1,10,000</span>
                <span className="pkg-period">/Month</span>
              </div>
            </div>
            <ul className="pkg-features">
              {["Up to 5 platforms (Facebook, Instagram, LinkedIn, TikTok, X)", "25+ posts, videos, reels, story sets", "Advanced ad funnel management", "Influencer outreach + bi-weekly detailed reports"].map((f) => (
                <li key={f}><span className="pkg-check">✓</span><span>{f}</span></li>
              ))}
            </ul>
            <a href="#contact" className="pkg-btn-outline" style={{ display: "block", textAlign: "center", marginTop: 24, marginBottom: 16 }}>
              Purchase Now 🛒
            </a>
            <p className="pkg-goal">Goal: Dominate social media and drive consistent qualified leads.</p>
          </div>

        </div>
      </div>
    </section>
  );
}