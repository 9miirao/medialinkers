"use client";
import { useState } from "react";

const services = [
  "Search Engine Optimization",
  "Content Marketing",
  "Social Media Marketing",
  "Website Design & Development",
  "PPC Advertising",
];

const budgetTiers = [
  { label: "Boutique Tier", range: "$1,000 - $2,500" },
  { label: "Mid-Market", range: "$2,500 - $5,000" },
  { label: "Enterprise Core", range: "$5,000 - $15,000+" },
];

export default function ProjectEstimate() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!name || !email) {
      setError("Name and email are required.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: selectedService,
          budget: budgetTiers[budgetIndex].range,
          page: "Home Page — Project Estimate",
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="estimate" style={{ position: "relative", overflow: "hidden" }}>
      <div className="blob-dark rect md" style={{ width: 40, height: 40, top: "10%", left: "6%" }} />

      <div className="wrap">
        <div className="estimate-outer">
          <div className="estimate-grid">

            <div className="estimate-copy">
              <p className="estimate-eyebrow" style={{ marginBottom: 14 }}>Instant Setup</p>
              <h2>Build Your Project Estimate</h2>
              <p style={{ marginBottom: 22, maxWidth: 420 }}>
                Select your preferred digital service scope and let us establish a customized solution plan tailored directly to your operational expectations.
              </p>
              <p style={{ fontSize: "0.95rem" }}>
                Our engineering managers respond in <b style={{ color: "#fff" }}>1–2 hours</b>.
              </p>
            </div>

            {submitted ? (
              <div className="estimate-card" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", minHeight: 360 }}>
                <div style={{ fontSize: "2.6rem", marginBottom: 16 }}>✅</div>
                <h3 style={{ color: "#fff", fontSize: "1.3rem", fontWeight: 700, marginBottom: 12 }}>
                  Request Received!
                </h3>
                <p style={{ color: "#b8b9c0", fontSize: "0.92rem", lineHeight: 1.6, maxWidth: 300 }}>
                  Our team will reach out within 1–2 business hours to discuss your project in detail.
                </p>
              </div>
            ) : (
              <div className="estimate-card">
                <p className="estimate-step-label">1. Select Required Service</p>
                <div className="service-grid">
                  {services.map((s) => (
                    <div
                      key={s}
                      className={`service-opt${selectedService === s ? " active" : ""}`}
                      onClick={() => setSelectedService(s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>

                <p className="estimate-step-label">
                  2. Expected Project Budget Scope
                  <span className="value"> {budgetTiers[budgetIndex].range}</span>
                </p>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={budgetIndex}
                  onChange={(e) => setBudgetIndex(Number(e.target.value))}
                  className="budget-slider"
                />
                <div className="budget-scale">
                  {budgetTiers.map((t) => (
                    <span key={t.label}>{t.label}</span>
                  ))}
                </div>

                <div className="estimate-field">
                  <label>Your Name or Company</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="estimate-row-2">
                  <div className="estimate-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="estimate-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="estimate-submit-row">
                  <p className="estimate-disclaimer">
                    *By clicking below you agree to receive a technical scoping consultation call from Media Linkers.
                  </p>
                  <button
                    className="btn-white-form"
                    onClick={submit}
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit & Request Estimate"}
                  </button>
                </div>
                {error && (
                  <p style={{ color: "#ff7a90", fontSize: "0.8rem", marginTop: 8 }}>{error}</p>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}