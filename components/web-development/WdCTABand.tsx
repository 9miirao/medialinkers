import Link from "next/link";

export default function SeoCTABand() {
  return (
    <section className="section" id="contact" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="ctaband">
          <h2>Get Free SEO Audit Today</h2>
          <p>Find out how our SEO services in Pakistan can help your business grow organic traffic, leads, and revenue.</p>
          <Link href="/contact" className="btn-white">Get Free SEO Audit</Link>
        </div>
      </div>
    </section>
  );
}