export default function SeoPackages() {
  const packages = [
    {
      name: "Basic",
      tag: null,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={40} height={40}>
          <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
      ),
      subtitle: "Perfect for: Small businesses or startups getting started with SEO.",
      oldPrice: "$500",
      price: "$400",
      period: "/Month",
      features: [
        "Keyword research (up to 10 target keywords)",
        "On-page optimization (titles, meta, headings, URLs)",
        "Basic technical SEO audit & fixes",
        "Google My Business setup/optimization",
        "Monthly performance report",
        "1 blog post (500 words)",
      ],
      goal: "Goal: Build a strong SEO foundation and local visibility.",
      highlight: false,
    },
    {
      name: "Standard",
      tag: "Best Seller",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={40} height={40}>
          <path d="M12 2L9 9H2l5.5 4-2 7L12 16l6.5 4-2-7L22 9h-7z" />
        </svg>
      ),
      subtitle: "Perfect for: Growing businesses ready to scale organic traffic.",
      oldPrice: "$1000",
      price: "$850",
      period: "/Month",
      features: [
        "Keyword research (up to 25 target keywords)",
        "Full on-page optimization & internal linking",
        "Technical SEO audit with fixes & speed optimization",
        "3 optimized blog posts (800 words each)",
        "5 quality backlinks per month",
        "Local SEO optimization (Google Maps, citations)",
        "Monthly analytics & strategy review",
      ],
      goal: "Goal: Boost rankings and expand reach beyond local search.",
      highlight: true,
    },
    {
      name: "Premium",
      tag: null,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#16171b" strokeWidth="1.6" width={40} height={40}>
          <path d="M12 2l2.8 5.6L21 9l-4.5 4.4 1 6.4L12 17l-5.5 2.8 1-6.4L3 9l6.2-.4z" />
        </svg>
      ),
      subtitle: "Perfect for: Established businesses seeking aggressive growth.",
      oldPrice: "$1500",
      price: "$1300",
      period: "/Month",
      features: [
        "Advanced keyword strategy (50+ target keywords)",
        "Complete on-page & technical SEO overhaul",
        "Content strategy + 5 optimized blog posts (1,000+ words each)",
        "10 high-authority backlinks per month",
        "Competitor analysis & ongoing content optimization",
        "Conversion tracking setup & monthly strategy calls",
        "Dedicated SEO account manager",
      ],
      goal: "Goal: Dominate search results and drive consistent qualified traffic.",
      highlight: false,
    },
  ];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob circleblob" style={{ width: 80, height: 80, top: "6%", left: "3%" }} />
      <div className="blob-dark rect sm" style={{ width: 32, height: 32, bottom: "8%", right: "6%" }} />

      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 40 }}>
          <h2>SEO Packages</h2>
        </div>

        <div className="pkg-grid">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`pkg-card${pkg.highlight ? " pkg-highlight" : ""}`}
            >
              {pkg.tag && <div className="pkg-ribbon">{pkg.tag}</div>}

              <div style={{ textAlign: "center", marginBottom: 16 }}>
                {pkg.icon}
                <h3 className="pkg-name">{pkg.name}</h3>
                <p className="pkg-subtitle">{pkg.subtitle}</p>
                <div className="pkg-price-row">
                  <span className="pkg-old-price">{pkg.oldPrice}</span>
                  <span className="pkg-price">{pkg.price}</span>
                  <span className="pkg-period">{pkg.period}</span>
                </div>
              </div>

              <ul className="pkg-features">
                {pkg.features.map((f) => (
                  <li key={f}>
                    <span className="pkg-check">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className={pkg.highlight ? "btn-black" : "pkg-btn-outline"} style={{ display: "block", textAlign: "center", marginTop: 24, marginBottom: 16 }}>
                Purchase Now 🛒
              </a>

              <p className="pkg-goal">{pkg.goal}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}