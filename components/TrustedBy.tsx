export default function TrustedBy() {
  const clients = [
    "Pakistan Models",
    "Pakistan Rent A Cap",
    "Pakistan Credit Cards",
    "Booghe Rate",
    "Active Anysle",
    "Socilist",
    "Ant Snmet",
  ];

  return (
    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "left", marginBottom: 28 }}>
          <h2>Trusted By Our Clients</h2>
        </div>
        <div className="clients-strip">
          {clients.map((c) => (
            <div key={c} className="client-logo">{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
