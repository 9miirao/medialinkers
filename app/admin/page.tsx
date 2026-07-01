"use client";
import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";

type Lead = {
  id: string; createdAt: string; firstName: string; lastName: string;
  email: string; phone: string; company: string; service: string;
  budget: string; message: string; source: string; status: string; notes: string;
};

type Estimate = {
  id: string; createdAt: string; name: string; email: string;
  phone: string; service: string; budget: string; page: string; status: string;
};

const statusColors: Record<string, string> = {
  new: "#ef127e",
  contacted: "#f59e0b",
  closed: "#3f8d3a",
};

const statusLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState(false);
  const [notes, setNotes] = useState("");
  const [estimates, setEstimates] = useState<Estimate[]>([]);
  const [activeTab, setActiveTab] = useState<"leads" | "estimates">("leads");
  const [estimatesLoading, setEstimatesLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/leads")
      .then(r => r.json())
      .then(data => { setLeads(data); setLoading(false); });

    fetch("/api/estimate")
      .then(r => r.json())
      .then(data => { setEstimates(Array.isArray(data) ? data : []); setEstimatesLoading(false); });
  }, []);

  const filtered = filter === "all" ? leads : leads.filter(l => l.status === filter);

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === "new").length,
    contacted: leads.filter(l => l.status === "contacted").length,
    closed: leads.filter(l => l.status === "closed").length,
  };

  const updateLead = async (id: string, status: string) => {
    setUpdating(true);
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, notes }),
    });
    const updated = await res.json();
    setLeads(prev => prev.map(l => l.id === id ? updated : l));
    setSelectedLead(updated);
    setUpdating(false);
  };

  const exportCSV = () => {
    const headers = ["Name", "Email", "Phone", "Company", "Service", "Budget", "Source", "Status", "Date", "Message"];
    const rows = leads.map(l => [
      `${l.firstName} ${l.lastName}`, l.email, l.phone, l.company,
      l.service, l.budget, l.source, l.status,
      new Date(l.createdAt).toLocaleDateString(), l.message?.replace(/,/g, ";")
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "medialinkers-leads.csv"; a.click();
  };

  const exportEstimatesCSV = () => {
    const headers = ["Name", "Email", "Phone", "Service", "Budget", "Page", "Date"];
    const rows = estimates.map(e => [
      e.name, e.email, e.phone || "", e.service, e.budget || "", e.page || "",
      new Date(e.createdAt).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "medialinkers-estimates.csv"; a.click();
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f2f4", fontFamily: "Poppins, sans-serif" }}>

      {/* Top navbar */}
      <header style={{ background: "#16171b", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: "1.1rem" }}>Media Linkers</span>
          <span style={{ color: "#6c707a", fontSize: "0.8rem" }}>Admin Dashboard</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: "#b8b9c0", fontSize: "0.85rem" }}>{session?.user?.email}</span>
          <button onClick={() => signOut({ callbackUrl: "/admin/login" })} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "8px 18px", borderRadius: 50, fontSize: "0.82rem", cursor: "pointer", fontFamily: "Poppins, sans-serif" }}>
            Sign Out
          </button>
        </div>
      </header>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px" }}>

        {/* Stats row — 5 cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, marginBottom: 32 }}>
          {[
            { label: "Total Leads", value: stats.total, color: "#16171b" },
            { label: "New Leads", value: stats.new, color: "#ef127e" },
            { label: "Contacted", value: stats.contacted, color: "#f59e0b" },
            { label: "Closed / Won", value: stats.closed, color: "#3f8d3a" },
            { label: "Project Estimates", value: estimates.length, color: "#2f57ff" },
          ].map(stat => (
            <div key={stat.label} style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", borderLeft: `4px solid ${stat.color}` }}>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ color: "#6c707a", fontSize: "0.85rem", marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Table card */}
        <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", overflow: "hidden" }}>

          {/* Table header with tabs */}
          <div style={{ padding: "20px 28px", borderBottom: "1px solid #e6e7eb", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>

            {/* Tabs */}
            <div style={{ display: "flex", gap: 8 }}>
              {(["leads", "estimates"] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "8px 20px", borderRadius: 50, border: "1px solid #e6e7eb", background: activeTab === tab ? "#16171b" : "#f1f2f4", color: activeTab === tab ? "#fff" : "#16171b", fontSize: "0.85rem", fontWeight: 700, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}>
                  {tab === "leads" ? `Contact Leads (${leads.length})` : `Project Estimates (${estimates.length})`}
                </button>
              ))}
            </div>

            {/* Filter pills — leads tab only */}
            {activeTab === "leads" && (
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                {["all", "new", "contacted", "closed"].map(f => (
                  <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 16px", borderRadius: 50, border: "1px solid #e6e7eb", background: filter === f ? "#16171b" : "#f1f2f4", color: filter === f ? "#fff" : "#16171b", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif", textTransform: "capitalize" }}>
                    {f === "all" ? "All" : statusLabels[f]}
                  </button>
                ))}
                <button onClick={exportCSV} style={{ padding: "7px 16px", borderRadius: 50, border: "1px solid #16171b", background: "#fff", color: "#16171b", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}>
                  Export CSV
                </button>
              </div>
            )}

            {/* Export — estimates tab only */}
            {activeTab === "estimates" && (
              <button onClick={exportEstimatesCSV} style={{ padding: "7px 16px", borderRadius: 50, border: "1px solid #2f57ff", background: "#fff", color: "#2f57ff", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}>
                Export CSV
              </button>
            )}
          </div>

          {/* CONTACT LEADS TABLE */}
          {activeTab === "leads" && (
            loading ? (
              <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>Loading leads...</div>
            ) : filtered.length === 0 ? (
              <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>No leads found.</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#f8f9fa" }}>
                      {["Name", "Email", "Service", "Budget", "Source", "Status", "Date", "Action"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#6c707a", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((lead, i) => (
                      <tr key={lead.id} style={{ borderTop: "1px solid #f1f2f4", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                        <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: "0.88rem", whiteSpace: "nowrap" }}>{lead.firstName} {lead.lastName}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.85rem", color: "#6c707a" }}>{lead.email}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.85rem", whiteSpace: "nowrap" }}>{lead.service}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.82rem", color: "#6c707a", whiteSpace: "nowrap" }}>{lead.budget || "—"}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.78rem", color: "#6c707a", maxWidth: 160 }}>{lead.source}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ padding: "4px 12px", borderRadius: 50, fontSize: "0.75rem", fontWeight: 700, background: `${statusColors[lead.status]}20`, color: statusColors[lead.status] }}>
                            {statusLabels[lead.status]}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px", fontSize: "0.82rem", color: "#6c707a", whiteSpace: "nowrap" }}>
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <button onClick={() => { setSelectedLead(lead); setNotes(lead.notes || ""); }} style={{ background: "#16171b", color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

          {/* PROJECT ESTIMATES TABLE */}
          {activeTab === "estimates" && (
            estimatesLoading ? (
              <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>Loading estimates...</div>
            ) : estimates.length === 0 ? (
              <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>No estimate submissions yet.</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#f8f9fa" }}>
                      {["Name", "Email", "Phone", "Service", "Budget", "Page Source", "Date"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#6c707a", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {estimates.map((est, i) => (
                      <tr key={est.id} style={{ borderTop: "1px solid #f1f2f4", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                        <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: "0.88rem", whiteSpace: "nowrap" }}>{est.name}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.85rem", color: "#6c707a" }}>{est.email}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.85rem", color: "#6c707a", whiteSpace: "nowrap" }}>{est.phone || "—"}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.85rem", whiteSpace: "nowrap" }}>{est.service}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.82rem", color: "#6c707a", whiteSpace: "nowrap" }}>{est.budget || "—"}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ padding: "4px 12px", borderRadius: 50, fontSize: "0.75rem", fontWeight: 700, background: "#2f57ff20", color: "#2f57ff" }}>
                            {est.page || "—"}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px", fontSize: "0.82rem", color: "#6c707a", whiteSpace: "nowrap" }}>
                          {new Date(est.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

        </div>
      </div>

      {/* Lead detail modal — unchanged */}
      {selectedLead && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setSelectedLead(null)}>
          <div style={{ background: "#fff", borderRadius: 20, padding: "36px", maxWidth: 560, width: "100%", maxHeight: "90vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800 }}>{selectedLead.firstName} {selectedLead.lastName}</h3>
                <p style={{ color: "#6c707a", fontSize: "0.85rem" }}>{selectedLead.company || "No company"}</p>
              </div>
              <button onClick={() => setSelectedLead(null)} style={{ background: "#f1f2f4", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: "1rem" }}>✕</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
              {[
                { label: "Email", value: selectedLead.email },
                { label: "Phone", value: selectedLead.phone || "Not provided" },
                { label: "Service", value: selectedLead.service },
                { label: "Budget", value: selectedLead.budget || "Not specified" },
                { label: "Source", value: selectedLead.source },
                { label: "Date", value: new Date(selectedLead.createdAt).toLocaleString() },
              ].map(item => (
                <div key={item.label} style={{ background: "#f8f9fa", borderRadius: 10, padding: "12px 16px" }}>
                  <div style={{ fontSize: "0.72rem", color: "#6c707a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "#16171b" }}>{item.value}</div>
                </div>
              ))}
            </div>

            {selectedLead.message && (
              <div style={{ background: "#f8f9fa", borderRadius: 10, padding: "16px", marginBottom: 20 }}>
                <div style={{ fontSize: "0.72rem", color: "#6c707a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>Message</div>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#16171b" }}>{selectedLead.message}</p>
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#16171b", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Internal Notes</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add notes about this lead..." style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", border: "1px solid #e6e7eb", borderRadius: 10, fontFamily: "Poppins, sans-serif", fontSize: "0.88rem", minHeight: 90, resize: "vertical", outline: "none" }} />
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["new", "contacted", "closed"].map(s => (
                <button key={s} onClick={() => updateLead(selectedLead.id, s)} disabled={updating} style={{ flex: 1, padding: "11px 16px", borderRadius: 50, border: `2px solid ${statusColors[s]}`, background: selectedLead.status === s ? statusColors[s] : "#fff", color: selectedLead.status === s ? "#fff" : statusColors[s], fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", fontFamily: "Poppins, sans-serif", textTransform: "capitalize", opacity: updating ? 0.6 : 1 }}>
                  {statusLabels[s]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}