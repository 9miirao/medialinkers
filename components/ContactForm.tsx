"use client";
import { useState } from "react";

const services = [
  "SEO", "Social Media Marketing", "Content Writing",
  "Web Design/Development", "PPC Advertising", "Other",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", company: "", service: "",
    budget: "", message: "", subscribe: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target;
    setFormData(prev => ({
      ...prev,
      [target.name]: target.type === "checkbox" ? (target as HTMLInputElement).checked : target.value,
    }));
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source: "Contact Page" }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="section">
        <div className="wrap" style={{ textAlign: "center", maxWidth: 560 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" width={32} height={32}>
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 14 }}>Message Received!</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: 28 }}>
            Thank you for reaching out. Our team will get back to you within 1–2 business hours.
          </p>
          <button className="btn-black" onClick={() => setSubmitted(false)}>Send Another Message</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="wrap">
        <div className="contact-layout">

          {/* Left — info panel */}
          <div className="contact-info-panel">
            <p style={{ color: "var(--muted)", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>
              Get In Touch
            </p>
            <h1 style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 18 }}>
              Let&apos;s Grow Your Business Together
            </h1>
            <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.75, marginBottom: 36 }}>
              Tell us about your project and we&apos;ll build a customised digital strategy to grow your traffic, leads, and revenue.
            </p>

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: "📍", label: "Location", value: "Multan, Punjab, Pakistan" },
                { icon: "✉️", label: "Email", value: "hello@medialinkers.com" },
                { icon: "📞", label: "Phone", value: "+92 300 0000000" },
                { icon: "🕐", label: "Response Time", value: "Within 1–2 business hours" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--bg2)", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>{item.label}</p>
                    <p style={{ fontSize: "0.92rem", fontWeight: 500, color: "var(--ink)" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Services offered */}
            <div style={{ marginTop: 36 }}>
              <p style={{ fontSize: "0.78rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 14 }}>Our Services</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {services.slice(0, 5).map((s) => (
                  <span key={s} style={{ padding: "6px 14px", borderRadius: 50, border: "1px solid var(--line)", background: "var(--bg2)", fontSize: "0.78rem", fontWeight: 600, color: "var(--ink)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form card */}
          <div className="contact-form-card">
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Name row */}
              <div className="contact-row-2">
                <div className="contact-field">
                  <label className="contact-label">First Name <span style={{ color: "var(--pink)" }}>*</span></label>
                  <input className="contact-input" name="firstName" placeholder="John" value={formData.firstName} onChange={handle} required />
                </div>
                <div className="contact-field">
                  <label className="contact-label">Last Name <span style={{ color: "var(--pink)" }}>*</span></label>
                  <input className="contact-input" name="lastName" placeholder="Doe" value={formData.lastName} onChange={handle} required />
                </div>
              </div>

              {/* Email + Phone row */}
              <div className="contact-row-2">
                <div className="contact-field">
                  <label className="contact-label">Email Address <span style={{ color: "var(--pink)" }}>*</span></label>
                  <input className="contact-input" name="email" type="email" placeholder="john@company.com" value={formData.email} onChange={handle} required />
                </div>
                <div className="contact-field">
                  <label className="contact-label">Phone Number</label>
                  <input className="contact-input" name="phone" type="tel" placeholder="+92 300 0000000" value={formData.phone} onChange={handle} />
                </div>
              </div>

              {/* Company */}
              <div className="contact-field">
                <label className="contact-label">Company / Business Name</label>
                <input className="contact-input" name="company" placeholder="Your Company" value={formData.company} onChange={handle} />
              </div>

              {/* Service select */}
              <div className="contact-field">
                <label className="contact-label">Service You&apos;re Interested In <span style={{ color: "var(--pink)" }}>*</span></label>
                <select className="contact-input contact-select" name="service" value={formData.service} onChange={handle} required>
                  <option value="">Select a service...</option>
                  {services.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Budget */}
              <div className="contact-field">
                <label className="contact-label">Monthly Budget Range</label>
                <select className="contact-input contact-select" name="budget" value={formData.budget} onChange={handle}>
                  <option value="">Select budget range...</option>
                  <option>Under Rs. 30,000</option>
                  <option>Rs. 30,000 – Rs. 60,000</option>
                  <option>Rs. 60,000 – Rs. 1,20,000</option>
                  <option>Rs. 1,20,000+</option>
                </select>
              </div>

              {/* Message */}
              <div className="contact-field">
                <label className="contact-label">Tell Us About Your Project <span style={{ color: "var(--pink)" }}>*</span></label>
                <textarea
                  className="contact-input contact-textarea"
                  name="message"
                  placeholder="Describe your goals, current challenges, and what you're looking to achieve..."
                  value={formData.message}
                  onChange={handle}
                  required
                />
              </div>

              {/* Subscribe */}
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: "0.88rem", color: "var(--muted)" }}>
                <input
                  type="checkbox"
                  name="subscribe"
                  checked={formData.subscribe}
                  onChange={handle}
                  style={{ width: 16, height: 16, accentColor: "var(--ink)", cursor: "pointer" }}
                />
                Subscribe to our newsletter for digital marketing tips and updates.
              </label>

              {/* Disclaimer + Submit */}
              <div style={{ borderTop: "1px solid var(--line)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
                <p style={{ fontSize: "0.72rem", color: "var(--muted)", lineHeight: 1.5, maxWidth: 280 }}>
                  *By submitting this form you agree to be contacted by a Media Linkers consultant regarding your project.
                </p>
                <button type="submit" className="btn-black" style={{ whiteSpace: "nowrap" }} disabled={loading}>
  {loading ? "Sending..." : "Submit & Get Free Audit →"}
</button>
{error && <p style={{ color: "var(--pink)", fontSize: "0.8rem" }}>{error}</p>}
              </div>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}