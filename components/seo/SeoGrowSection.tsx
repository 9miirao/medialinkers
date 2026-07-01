export default function SeoGrowSection() {
  return (
    <section className="section bg-grey" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob circleblob" style={{ width: 70, height: 70, top: "10%", left: "6%" }} />
      <div className="blob-dark sm" style={{ width: 26, height: 26, bottom: "14%", right: "10%" }} />

      <div className="wrap" style={{ textAlign: "center", maxWidth: 800 }}>
        <h2 style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.4rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 22, lineHeight: 1.25 }}>
          Grow Organic Traffic, Leads &amp; Revenue with Data-Driven SEO
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.75, marginBottom: 30 }}>
          Media Linkers provides professional <b>SEO services in Pakistan</b> for businesses looking to rank higher on Google, appear in AI-powered search results, and attract high-quality customers. We deliver complete website SEO, combining technical optimization, content strategy, local SEO, and international SEO to help brands grow sustainably in competitive markets.
        </p>
        <a href="#contact" className="btn-black">Request SEO Consultation</a>
      </div>
    </section>
  );
}