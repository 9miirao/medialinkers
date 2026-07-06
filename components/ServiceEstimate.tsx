"use client";
import { useState } from "react";

const budgetTiers = [
  { label: "Boutique Tier", range: "$1,000 - $2,500" },
  { label: "Mid-Market", range: "$2,500 - $5,000" },
  { label: "Enterprise Core", range: "$5,000 - $15,000+" },
];

interface Props {
  services: string[];
  heading?: string;
}

export default function ServiceEstimate({ services, heading = "Build Your Project Estimate" }: Props) {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [budgetIndex, setBudgetIndex] = useState(1);

  return (
    <section className="section" id="estimate" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div className="estimate-outer">
          <div className="estimate-grid">
            <div className="estimate-copy">
              <p className="estimate-eyebrow" style={{ marginBottom: 14 }}>Instant Setup</p>
              <h2>{heading}</h2>
              <p style={{ marginBottom: 22 }}>
                Select your preferred service scope and let us establish a customised solution plan tailored directly to your operational expectations.
              </p>
              <p style={{ fontSize: "0.95rem" }}>
                Our managers respond in <b style={{ color: "#fff" }}>1–2 hours</b>.
              </p>
            </div>

            <div className="estimate-card">
              <p className="estimate-step-label">1. Select Required Service</p>
              <div className="service-grid">
                {services.map(s => (
                  <div key={s} className={`service-opt${selectedService === s ? " active" : ""}`} onClick={() => setSelectedService(s)}>
                    {s}
                  </div>
                ))}
              </div>

              <p className="estimate-step-label">
                2. Expected Project Budget Scope
                <span className="value">{budgetTiers[budgetIndex].range}</span>
              </p>
              <input type="range" min={0} max={2} step={1} value={budgetIndex} onChange={e => setBudgetIndex(Number(e.target.value))} className="budget-slider" />
              <div className="budget-scale">
                {budgetTiers.map(t => <span key={t.label}>{t.label}</span>)}
              </div>

              <div className="estimate-field">
                <label>Your Name or Company</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="estimate-row-2">
                <div className="estimate-field">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@company.com" />
                </div>
                <div className="estimate-field">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="estimate-submit-row">
                <p className="estimate-disclaimer">*By clicking below you agree to receive a consultation call from Media Linkers.</p>
                <button className="btn-white-form">Submit & Request Estimate</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}