"use client";
import type { CSSProperties } from "react";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import ImageUploadModal from "@/components/admin/ImageUploadModal";

type Lead = {
  id: number; createdAt: string; firstName: string; lastName: string;
  email: string; phone: string; company: string; service: string;
  budget: string; message: string; source: string; status: string; notes: string;
};

type Estimate = {
  id: number; createdAt: string; name: string; email: string;
  phone: string; service: string; budget: string; page: string;
};

type BlogPost = {
  id: number; title: string; slug: string; excerpt: string | null; content: string;
  coverImage: string | null; category: string; author: string;
  metaTitle: string | null; metaDesc: string | null; keywords: string | null;
  canonicalUrl: string | null;
  published: boolean; publishedAt: string | null; createdAt: string; updatedAt: string;
};

type Settings = {
  id?: number; phone: string; email: string; address: string;
  facebook: string; instagram: string; linkedin: string; twitter: string; whatsapp: string;
  companyName: string; tagline: string; footerText: string;
  authorName: string; authorRole: string; authorImage: string;
};

type PageSection = { id: number; key: string; label: string; type: string; value: string; order: number };
type CmsPage = { id: number; slug: string; title: string; sections: PageSection[] };

const statusColors: Record<string, string> = { new: "#ef127e", contacted: "#f59e0b", closed: "#3f8d3a" };
const statusLabels: Record<string, string> = { new: "New", contacted: "Contacted", closed: "Closed" };

const emptyPost: Omit<BlogPost, "id" | "slug" | "createdAt" | "updatedAt" | "publishedAt"> = {
  title: "", excerpt: "", content: "", coverImage: "", category: "General",
  author: "Media Linkers Team", metaTitle: "", metaDesc: "", keywords: "",
  canonicalUrl: "", published: false,
};

const emptySettings: Settings = {
  phone: "", email: "", address: "", facebook: "", instagram: "",
  linkedin: "", twitter: "", whatsapp: "", companyName: "Media Linkers",
  tagline: "", footerText: "", authorName: "Media Linkers Team",
  authorRole: "Content Team", authorImage: "",
};

const navItems = [
  { key: "leads", label: "Contact Leads" },
  { key: "estimates", label: "Project Estimates" },
  { key: "blog", label: "Blog Posts" },
  { key: "pages", label: "Pages & Sections" },
  { key: "settings", label: "Site Settings" },
] as const;

type NavKey = typeof navItems[number]["key"];

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [section, setSection] = useState<NavKey>("leads");

  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState("all");
  const [notes, setNotes] = useState("");
  const [updating, setUpdating] = useState(false);

  const [estimates, setEstimates] = useState<Estimate[]>([]);
  const [estimatesLoading, setEstimatesLoading] = useState(true);

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [creatingPost, setCreatingPost] = useState(false);
  const [postForm, setPostForm] = useState(emptyPost);
  const [savingPost, setSavingPost] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  const [settings, setSettings] = useState<Settings>(emptySettings);
  const [settingsLoading, setSettingsLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const [cmsPages, setCmsPages] = useState<CmsPage[]>([]);
  const [cmsPagesLoading, setCmsPagesLoading] = useState(true);
  const [selectedCmsPage, setSelectedCmsPage] = useState<CmsPage | null>(null);
  const [newPageSlug, setNewPageSlug] = useState("");
  const [newPageTitle, setNewPageTitle] = useState("");
  const [creatingCmsPage, setCreatingCmsPage] = useState(false);
  const [newSection, setNewSection] = useState({ key: "", label: "", type: "text", value: "" });
  const [savingSection, setSavingSection] = useState(false);

  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);

  useEffect(() => {
    fetch("/api/admin/leads")
      .then(r => r.json())
      .then(data => { setLeads(Array.isArray(data) ? data : []); setLeadsLoading(false); })
      .catch(() => setLeadsLoading(false));

    fetch("/api/admin/estimates")
      .then(r => r.json())
      .then(data => { setEstimates(Array.isArray(data) ? data : []); setEstimatesLoading(false); })
      .catch(() => setEstimatesLoading(false));

    fetch("/api/admin/blog")
      .then(r => r.json())
      .then(data => { setPosts(Array.isArray(data) ? data : []); setPostsLoading(false); })
      .catch(() => setPostsLoading(false));

    fetch("/api/admin/settings")
      .then(r => r.json())
      .then(data => { if (data && !data.error) setSettings({ ...emptySettings, ...data }); setSettingsLoading(false); })
      .catch(() => setSettingsLoading(false));

    fetch("/api/admin/pages")
      .then(r => r.json())
      .then(data => { setCmsPages(Array.isArray(data) ? data : []); setCmsPagesLoading(false); })
      .catch(() => setCmsPagesLoading(false));
  }, []);

  const filteredLeads = filter === "all" ? leads : leads.filter(l => l.status === filter);

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === "new").length,
    contacted: leads.filter(l => l.status === "contacted").length,
    closed: leads.filter(l => l.status === "closed").length,
  };

  const updateLead = async (id: number, status: string) => {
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
      new Date(l.createdAt).toLocaleDateString(), (l.message || "").replace(/,/g, ";"),
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "medialinkers-leads.csv";
    a.click();
  };

  const exportEstimatesCSV = () => {
    const headers = ["Name", "Email", "Phone", "Service", "Budget", "Page", "Date"];
    const rows = estimates.map(e => [
      e.name, e.email, e.phone || "", e.service, e.budget || "", e.page || "",
      new Date(e.createdAt).toLocaleDateString(),
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "medialinkers-estimates.csv";
    a.click();
  };

  const openNewPost = () => {
    setPostForm(emptyPost);
    setCreatingPost(true);
    setEditingPost(null);
  };

  const openEditPost = (p: BlogPost) => {
    setPostForm({
      title: p.title,
      excerpt: p.excerpt || "",
      content: p.content,
      coverImage: p.coverImage || "",
      category: p.category,
      author: p.author,
      metaTitle: p.metaTitle || "",
      metaDesc: p.metaDesc || "",
      keywords: p.keywords || "",
      canonicalUrl: p.canonicalUrl || "",
      published: p.published,
    });
    setEditingPost(p);
    setCreatingPost(false);
  };

  const closePostEditor = () => {
    setEditingPost(null);
    setCreatingPost(false);
  };

  const savePost = async () => {
    if (!postForm.title || !postForm.content) return;
    setSavingPost(true);
    if (editingPost) {
      const res = await fetch(`/api/admin/blog/${editingPost.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postForm),
      });
      const updated = await res.json();
      setPosts(prev => prev.map(p => p.id === updated.id ? updated : p));
    } else {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postForm),
      });
      const created = await res.json();
      setPosts(prev => [created, ...prev]);
    }
    setSavingPost(false);
    closePostEditor();
  };

  const deletePost = async (id: number) => {
    if (!confirm("Delete this blog post? This cannot be undone.")) return;
    await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  const togglePublish = async (p: BlogPost) => {
    const res = await fetch(`/api/admin/blog/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...p, published: !p.published }),
    });
    const updated = await res.json();
    setPosts(prev => prev.map(x => x.id === updated.id ? updated : x));
  };

  const saveSettings = async () => {
    setSavingSettings(true);
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    const updated = await res.json();
    setSettings(updated);
    setSavingSettings(false);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  const refreshPages = async () => {
    const res = await fetch("/api/admin/pages");
    const data = await res.json();
    setCmsPages(Array.isArray(data) ? data : []);
    if (selectedCmsPage) {
      const updated = Array.isArray(data) ? data.find((p: CmsPage) => p.id === selectedCmsPage.id) : null;
      setSelectedCmsPage(updated || null);
    }
  };

  const createCmsPage = async () => {
    if (!newPageSlug || !newPageTitle) return;
    setCreatingCmsPage(true);
    await fetch("/api/admin/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: newPageSlug, title: newPageTitle }),
    });
    setNewPageSlug("");
    setNewPageTitle("");
    setCreatingCmsPage(false);
    refreshPages();
  };

  const deleteCmsPage = async (id: number) => {
    if (!confirm("Delete this page and all its sections? This cannot be undone.")) return;
    await fetch(`/api/admin/pages/${id}`, { method: "DELETE" });
    setSelectedCmsPage(null);
    refreshPages();
  };

  const addSection = async () => {
    if (!selectedCmsPage || !newSection.key || !newSection.label) return;
    setSavingSection(true);
    await fetch(`/api/admin/pages/${selectedCmsPage.id}/sections`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSection),
    });
    setNewSection({ key: "", label: "", type: "text", value: "" });
    setSavingSection(false);
    refreshPages();
  };

  const updateSection = async (sectionId: number, value: string) => {
    await fetch(`/api/admin/sections/${sectionId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value }),
    });
    refreshPages();
  };

  const deleteSection = async (sectionId: number) => {
    if (!confirm("Delete this section?")) return;
    await fetch(`/api/admin/sections/${sectionId}`, { method: "DELETE" });
    refreshPages();
  };

  const inputStyle: CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 14px",
    border: "1px solid #e6e7eb",
    borderRadius: 10,
    fontFamily: "Poppins, sans-serif",
    fontSize: "0.88rem",
    outline: "none",
    background: "#fafafa",
  };

  const labelStyle: CSSProperties = {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 600,
    color: "#16171b",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  };

  const btnPrimary: CSSProperties = {
    background: "#16171b",
    color: "#fff",
    border: "none",
    borderRadius: 50,
    padding: "12px 28px",
    fontSize: "0.88rem",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "Poppins, sans-serif",
  };

  const btnSecondary: CSSProperties = {
    background: "#f1f2f4",
    color: "#16171b",
    border: "none",
    borderRadius: 50,
    padding: "12px 28px",
    fontSize: "0.88rem",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "Poppins, sans-serif",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f2f4", fontFamily: "Poppins, sans-serif", display: "flex" }}>

      {/* Sidebar */}
      <aside style={{ width: 240, background: "#16171b", flexShrink: 0, display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" }}>
        <div style={{ padding: "24px 24px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: "1.05rem" }}>Media Linkers</span>
          <p style={{ color: "#6c707a", fontSize: "0.75rem", marginTop: 2 }}>Admin Dashboard</p>
        </div>

        <nav style={{ flex: 1, padding: "12px", display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => setSection(item.key)}
              style={{
                textAlign: "left",
                padding: "11px 16px",
                borderRadius: 10,
                border: "none",
                background: section === item.key ? "rgba(255,255,255,0.1)" : "transparent",
                color: section === item.key ? "#fff" : "#9a9da6",
                fontSize: "0.88rem",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Poppins, sans-serif",
                transition: "background 0.2s, color 0.2s",
              }}
            >
              {item.label}
              {item.key === "leads" && leads.length > 0 && ` (${leads.length})`}
              {item.key === "estimates" && estimates.length > 0 && ` (${estimates.length})`}
              {item.key === "blog" && posts.length > 0 && ` (${posts.length})`}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <p style={{ color: "#6c707a", fontSize: "0.75rem", marginBottom: 10, wordBreak: "break-all" }}>
            {session?.user?.email}
          </p>
          <a
            href="/"
            target="_blank"
            style={{ display: "block", textAlign: "center", color: "#9a9da6", fontSize: "0.78rem", marginBottom: 8, textDecoration: "none" }}
          >
            View Live Site ↗
          </a>
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            style={{ width: "100%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "9px 0", borderRadius: 8, fontSize: "0.8rem", cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 36px", overflowY: "auto" }}>

        {/* ── LEADS ── */}
        {section === "leads" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 28 }}>
              {[
                { label: "Total Leads", value: stats.total, color: "#16171b" },
                { label: "New Leads", value: stats.new, color: "#ef127e" },
                { label: "Contacted", value: stats.contacted, color: "#f59e0b" },
                { label: "Closed / Won", value: stats.closed, color: "#3f8d3a" },
              ].map(stat => (
                <div key={stat.label} style={{ background: "#fff", borderRadius: 16, padding: "22px 26px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", borderLeft: `4px solid ${stat.color}` }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  <div style={{ color: "#6c707a", fontSize: "0.82rem", marginTop: 4 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", overflow: "hidden" }}>
              <div style={{ padding: "18px 24px", borderBottom: "1px solid #e6e7eb", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700 }}>Contact Leads</h2>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                  {["all", "new", "contacted", "closed"].map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      style={{ padding: "7px 16px", borderRadius: 50, border: "1px solid #e6e7eb", background: filter === f ? "#16171b" : "#f1f2f4", color: filter === f ? "#fff" : "#16171b", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif", textTransform: "capitalize" }}
                    >
                      {f === "all" ? "All" : statusLabels[f]}
                    </button>
                  ))}
                  <button
                    onClick={exportCSV}
                    style={{ padding: "7px 16px", borderRadius: 50, border: "1px solid #16171b", background: "#fff", color: "#16171b", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                  >
                    Export CSV
                  </button>
                </div>
              </div>

              {leadsLoading ? (
                <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>Loading leads...</div>
              ) : filteredLeads.length === 0 ? (
                <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>No leads found.</div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#f8f9fa" }}>
                        {["Name", "Email", "Service", "Budget", "Source", "Status", "Date", "Action"].map(h => (
                          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#6c707a", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLeads.map((lead, i) => (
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
                            <button
                              onClick={() => { setSelectedLead(lead); setNotes(lead.notes || ""); }}
                              style={{ background: "#16171b", color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* ── ESTIMATES ── */}
        {section === "estimates" && (
          <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", overflow: "hidden" }}>
            <div style={{ padding: "18px 24px", borderBottom: "1px solid #e6e7eb", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <h2 style={{ fontSize: "1.05rem", fontWeight: 700 }}>Project Estimates ({estimates.length})</h2>
              <button
                onClick={exportEstimatesCSV}
                style={{ padding: "7px 16px", borderRadius: 50, border: "1px solid #16171b", background: "#fff", color: "#16171b", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
              >
                Export CSV
              </button>
            </div>

            {estimatesLoading ? (
              <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>Loading estimates...</div>
            ) : estimates.length === 0 ? (
              <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>No estimate submissions yet.</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#f8f9fa" }}>
                      {["Name", "Email", "Phone", "Service", "Budget", "Page Source", "Date"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#6c707a", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                          {h}
                        </th>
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
                        <td style={{ padding: "14px 16px", fontSize: "0.78rem", color: "#6c707a" }}>{est.page || "—"}</td>
                        <td style={{ padding: "14px 16px", fontSize: "0.82rem", color: "#6c707a", whiteSpace: "nowrap" }}>
                          {new Date(est.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── BLOG ── */}
        {section === "blog" && (
          <>
            {(creatingPost || editingPost) ? (
              <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", padding: 32, maxWidth: 760 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700 }}>{editingPost ? "Edit Post" : "New Blog Post"}</h2>
                  <button onClick={closePostEditor} style={{ background: "#f1f2f4", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: "1rem" }}>✕</button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

                  <div>
                    <label style={labelStyle}>Title *</label>
                    <input
                      style={{ ...inputStyle, fontSize: "1rem", fontWeight: 600 }}
                      value={postForm.title}
                      onChange={e => setPostForm({ ...postForm, title: e.target.value })}
                      placeholder="10 SEO Tips for 2026"
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Excerpt (shown on blog listing page)</label>
                    <textarea
                      style={{ ...inputStyle, minHeight: 70, resize: "vertical" }}
                      value={postForm.excerpt || ""}
                      onChange={e => setPostForm({ ...postForm, excerpt: e.target.value })}
                      placeholder="Short summary of the post..."
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Content *</label>
                    <RichTextEditor value={postForm.content} onChange={html => setPostForm({ ...postForm, content: html })} />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={labelStyle}>Cover Image URL</label>
                      <input
                        style={inputStyle}
                        value={postForm.coverImage || ""}
                        onChange={e => setPostForm({ ...postForm, coverImage: e.target.value })}
                        placeholder="https://..."
                      />
                      <div style={{ marginTop: 8 }}>
                        <label style={{ ...labelStyle, fontSize: "0.72rem", color: "#6c707a" }}>Or upload image file</label>
                        <input
                          type="file"
                          accept="image/*"
                          style={{ fontSize: "0.8rem" }}
                          onChange={e => {
                            const file = e.target.files?.[0];
                            if (file) setPendingCoverFile(file);
                            e.target.value = "";
                          }}
                        />
                        {uploadingCover && <p style={{ fontSize: "0.75rem", color: "#6c707a", marginTop: 4 }}>Uploading...</p>}
                      </div>
                      {postForm.coverImage && (
                        <a
                          href={postForm.coverImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: "inline-block", marginTop: 8, fontSize: "0.78rem", color: "#16171b", fontWeight: 600, textDecoration: "underline" }}
                        >
                          Preview cover image ↗
                        </a>
                      )}
                    </div>
                    <div>
                      <label style={labelStyle}>Category</label>
                      <select
                        style={{ ...inputStyle, cursor: "pointer" }}
                        value={postForm.category}
                        onChange={e => setPostForm({ ...postForm, category: e.target.value })}
                      >
                        {["General", "SEO", "Social Media Marketing", "Content Writing", "Web Development", "PPC Advertising"].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <div style={{ marginTop: 14 }}>
                        <label style={labelStyle}>Author</label>
                        <input
                          style={inputStyle}
                          value={postForm.author}
                          onChange={e => setPostForm({ ...postForm, author: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div style={{ background: "#f8f9fa", borderRadius: 12, padding: 18 }}>
                    <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 14, color: "#16171b" }}>SEO Settings</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <div>
                        <label style={labelStyle}>
                          Meta Title
                          <span style={{ color: "#6c707a", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                            {" "}— {postForm.metaTitle?.length || 0}/60 chars
                          </span>
                        </label>
                        <input
                          style={{ ...inputStyle, borderColor: (postForm.metaTitle?.length || 0) > 60 ? "#dc2626" : "#e6e7eb" }}
                          value={postForm.metaTitle || ""}
                          onChange={e => setPostForm({ ...postForm, metaTitle: e.target.value })}
                          placeholder="SEO-optimised title shown in Google..."
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>
                          Meta Description
                          <span style={{ color: "#6c707a", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                            {" "}— {postForm.metaDesc?.length || 0}/160 chars
                          </span>
                        </label>
                        <textarea
                          style={{ ...inputStyle, minHeight: 70, resize: "vertical", borderColor: (postForm.metaDesc?.length || 0) > 160 ? "#dc2626" : "#e6e7eb" }}
                          value={postForm.metaDesc || ""}
                          onChange={e => setPostForm({ ...postForm, metaDesc: e.target.value })}
                          placeholder="Description shown in search results..."
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Focus Keywords (comma separated)</label>
                        <input
                          style={inputStyle}
                          value={postForm.keywords || ""}
                          onChange={e => setPostForm({ ...postForm, keywords: e.target.value })}
                          placeholder="seo pakistan, digital marketing, ..."
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Canonical URL</label>
                        <p style={{ fontSize: "0.74rem", color: "#6c707a", marginBottom: 6 }}>
                          Auto-generated from the post's URL. Only override this if this content is duplicated elsewhere.
                        </p>
                        <input
                          style={{ ...inputStyle, fontFamily: "monospace", fontSize: "0.8rem", color: "#6c707a", background: "#f1f2f4" }}
                          value={
                            postForm.canonicalUrl ||
                            `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/blog/${
                              postForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "your-post-slug"
                            }`
                          }
                          onChange={e => setPostForm({ ...postForm, canonicalUrl: e.target.value })}
                          placeholder="Leave as-is for auto-generated canonical URL"
                        />
                      </div>
                    </div>
                  </div>

                  <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: "0.88rem", fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={postForm.published}
                      onChange={e => setPostForm({ ...postForm, published: e.target.checked })}
                      style={{ width: 16, height: 16, accentColor: "#16171b" }}
                    />
                    Publish immediately (visible on live site at /blog/slug)
                  </label>

                  <div style={{ display: "flex", gap: 10, borderTop: "1px solid #e6e7eb", paddingTop: 20 }}>
                    <button
                      onClick={savePost}
                      disabled={savingPost || !postForm.title || !postForm.content}
                      style={{ ...btnPrimary, opacity: (!postForm.title || !postForm.content) ? 0.5 : 1 }}
                    >
                      {savingPost ? "Saving..." : editingPost ? "Save Changes" : "Create Post"}
                    </button>
                    <button onClick={closePostEditor} style={btnSecondary}>Cancel</button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                <div style={{ padding: "18px 24px", borderBottom: "1px solid #e6e7eb", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ fontSize: "1.05rem", fontWeight: 700 }}>Blog Posts ({posts.length})</h2>
                  <button
                    onClick={openNewPost}
                    style={{ background: "#16171b", color: "#fff", border: "none", borderRadius: 50, padding: "9px 20px", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                  >
                    + New Post
                  </button>
                </div>

                {postsLoading ? (
                  <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>Loading posts...</div>
                ) : posts.length === 0 ? (
                  <div style={{ padding: 48, textAlign: "center", color: "#6c707a" }}>
                    No blog posts yet.{" "}
                    <button onClick={openNewPost} style={{ background: "none", border: "none", color: "#16171b", fontWeight: 700, cursor: "pointer", textDecoration: "underline", fontFamily: "Poppins, sans-serif" }}>
                      Write your first post
                    </button>
                  </div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "#f8f9fa" }}>
                          {["Title", "Category", "Author", "Status", "Updated", "Actions"].map(h => (
                            <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#6c707a", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {posts.map((p, i) => (
                          <tr key={p.id} style={{ borderTop: "1px solid #f1f2f4", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                            <td style={{ padding: "14px 16px", fontWeight: 600, fontSize: "0.88rem", maxWidth: 280 }}>{p.title}</td>
                            <td style={{ padding: "14px 16px", fontSize: "0.85rem", color: "#6c707a", whiteSpace: "nowrap" }}>{p.category}</td>
                            <td style={{ padding: "14px 16px", fontSize: "0.85rem", color: "#6c707a", whiteSpace: "nowrap" }}>{p.author}</td>
                            <td style={{ padding: "14px 16px" }}>
                              <button
                                onClick={() => togglePublish(p)}
                                style={{ padding: "4px 12px", borderRadius: 50, fontSize: "0.75rem", fontWeight: 700, border: "none", cursor: "pointer", background: p.published ? "#3f8d3a20" : "#f1f2f4", color: p.published ? "#3f8d3a" : "#6c707a", fontFamily: "Poppins, sans-serif" }}
                              >
                                {p.published ? "Published" : "Draft"}
                              </button>
                            </td>
                            <td style={{ padding: "14px 16px", fontSize: "0.82rem", color: "#6c707a", whiteSpace: "nowrap" }}>
                              {new Date(p.updatedAt).toLocaleDateString()}
                            </td>
                            <td style={{ padding: "14px 16px", whiteSpace: "nowrap" }}>
                              <button
                                onClick={() => openEditPost(p)}
                                style={{ background: "#16171b", color: "#fff", border: "none", borderRadius: 8, padding: "6px 12px", fontSize: "0.76rem", fontWeight: 600, cursor: "pointer", marginRight: 8, fontFamily: "Poppins, sans-serif" }}
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => deletePost(p.id)}
                                style={{ background: "#fff", color: "#d0334c", border: "1px solid #d0334c", borderRadius: 8, padding: "6px 12px", fontSize: "0.76rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ── PAGES & SECTIONS ── */}
        {section === "pages" && (
          <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
            <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", width: 280, flexShrink: 0 }}>
              <div style={{ padding: "18px 20px", borderBottom: "1px solid #e6e7eb" }}>
                <h2 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 14 }}>Pages ({cmsPages.length})</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <input style={inputStyle} placeholder="Slug (e.g. home)" value={newPageSlug} onChange={e => setNewPageSlug(e.target.value)} />
                  <input style={inputStyle} placeholder="Title (e.g. Homepage)" value={newPageTitle} onChange={e => setNewPageTitle(e.target.value)} />
                  <button
                    onClick={createCmsPage}
                    disabled={creatingCmsPage || !newPageSlug || !newPageTitle}
                    style={{ background: "#16171b", color: "#fff", border: "none", borderRadius: 8, padding: "9px 0", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                  >
                    + New Page
                  </button>
                </div>
              </div>
              <div>
                {cmsPagesLoading ? (
                  <div style={{ padding: 20, color: "#6c707a", fontSize: "0.85rem" }}>Loading...</div>
                ) : cmsPages.length === 0 ? (
                  <div style={{ padding: 20, color: "#6c707a", fontSize: "0.85rem" }}>No pages yet.</div>
                ) : cmsPages.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedCmsPage(p)}
                    style={{ width: "100%", textAlign: "left", padding: "12px 20px", border: "none", borderBottom: "1px solid #f1f2f4", background: selectedCmsPage?.id === p.id ? "#f1f2f4" : "#fff", cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                  >
                    <div style={{ fontWeight: 600, fontSize: "0.86rem" }}>{p.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "#6c707a" }}>/{p.slug} · {p.sections.length} sections</div>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ flex: 1, background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", padding: 28 }}>
              {!selectedCmsPage ? (
                <div style={{ padding: 40, textAlign: "center", color: "#6c707a" }}>
                  Select a page on the left to manage its editable sections.
                </div>
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <div>
                      <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{selectedCmsPage.title}</h2>
                      <p style={{ fontSize: "0.78rem", color: "#6c707a" }}>/{selectedCmsPage.slug}</p>
                    </div>
                    <button
                      onClick={() => deleteCmsPage(selectedCmsPage.id)}
                      style={{ background: "#fff", color: "#d0334c", border: "1px solid #d0334c", borderRadius: 8, padding: "8px 16px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                    >
                      Delete Page
                    </button>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
                    {selectedCmsPage.sections.length === 0 && (
                      <p style={{ color: "#6c707a", fontSize: "0.85rem" }}>No sections yet. Add one below.</p>
                    )}
                    {selectedCmsPage.sections.map(s => (
                      <div key={s.id} style={{ border: "1px solid #e6e7eb", borderRadius: 12, padding: 16 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <label style={{ fontSize: "0.8rem", fontWeight: 700 }}>
                            {s.label} <span style={{ color: "#6c707a", fontWeight: 400 }}>({s.key})</span>
                          </label>
                          <button
                            onClick={() => deleteSection(s.id)}
                            style={{ background: "none", border: "none", color: "#d0334c", cursor: "pointer", fontSize: "0.78rem", fontFamily: "Poppins, sans-serif" }}
                          >
                            Delete
                          </button>
                        </div>
                        {s.type === "textarea" ? (
                          <textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} defaultValue={s.value} onBlur={e => updateSection(s.id, e.target.value)} />
                        ) : (
                          <input style={inputStyle} defaultValue={s.value} onBlur={e => updateSection(s.id, e.target.value)} />
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: "1px solid #e6e7eb", paddingTop: 20 }}>
                    <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12 }}>Add New Section Field</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                      <div>
                        <label style={labelStyle}>Key (unique, no spaces)</label>
                        <input style={inputStyle} placeholder="hero_title" value={newSection.key} onChange={e => setNewSection({ ...newSection, key: e.target.value })} />
                      </div>
                      <div>
                        <label style={labelStyle}>Label</label>
                        <input style={inputStyle} placeholder="Hero Main Title" value={newSection.label} onChange={e => setNewSection({ ...newSection, label: e.target.value })} />
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 12, marginBottom: 12 }}>
                      <div>
                        <label style={labelStyle}>Type</label>
                        <select style={{ ...inputStyle, cursor: "pointer" }} value={newSection.type} onChange={e => setNewSection({ ...newSection, type: e.target.value })}>
                          <option value="text">Text (single line)</option>
                          <option value="textarea">Text (paragraph)</option>
                          <option value="image">Image URL</option>
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Initial Value</label>
                        <input style={inputStyle} value={newSection.value} onChange={e => setNewSection({ ...newSection, value: e.target.value })} />
                      </div>
                    </div>
                    <button
                      onClick={addSection}
                      disabled={savingSection || !newSection.key || !newSection.label}
                      style={{ background: "#16171b", color: "#fff", border: "none", borderRadius: 50, padding: "10px 24px", fontSize: "0.85rem", fontWeight: 700, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
                    >
                      {savingSection ? "Adding..." : "+ Add Section"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ── SETTINGS ── */}
        {section === "settings" && (
          <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", padding: 32, maxWidth: 640 }}>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 6 }}>Site Settings</h2>
            <p style={{ color: "#6c707a", fontSize: "0.85rem", marginBottom: 26 }}>
              Contact details and business info shown across the site.
            </p>

            {settingsLoading ? (
              <div style={{ padding: 24, textAlign: "center", color: "#6c707a" }}>Loading settings...</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label style={labelStyle}>Company Name</label>
                    <input style={inputStyle} value={settings.companyName} onChange={e => setSettings({ ...settings, companyName: e.target.value })} />
                  </div>
                  <div>
                    <label style={labelStyle}>Tagline</label>
                    <input style={inputStyle} value={settings.tagline} onChange={e => setSettings({ ...settings, tagline: e.target.value })} />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label style={labelStyle}>Phone</label>
                    <input style={inputStyle} value={settings.phone} onChange={e => setSettings({ ...settings, phone: e.target.value })} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input style={inputStyle} value={settings.email} onChange={e => setSettings({ ...settings, email: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Address</label>
                  <input style={inputStyle} value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label style={labelStyle}>Facebook URL</label>
                    <input style={inputStyle} value={settings.facebook} onChange={e => setSettings({ ...settings, facebook: e.target.value })} />
                  </div>
                  <div>
                    <label style={labelStyle}>Instagram URL</label>
                    <input style={inputStyle} value={settings.instagram} onChange={e => setSettings({ ...settings, instagram: e.target.value })} />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label style={labelStyle}>LinkedIn URL</label>
                    <input style={inputStyle} value={settings.linkedin} onChange={e => setSettings({ ...settings, linkedin: e.target.value })} />
                  </div>
                  <div>
                    <label style={labelStyle}>Twitter / X URL</label>
                    <input style={inputStyle} value={settings.twitter} onChange={e => setSettings({ ...settings, twitter: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>WhatsApp Number</label>
                  <input style={inputStyle} value={settings.whatsapp} onChange={e => setSettings({ ...settings, whatsapp: e.target.value })} />
                </div>

                <div>
                  <label style={labelStyle}>Footer Text</label>
                  <textarea style={{ ...inputStyle, minHeight: 70, resize: "vertical" }} value={settings.footerText} onChange={e => setSettings({ ...settings, footerText: e.target.value })} />
                </div>

                <div style={{ borderTop: "1px solid #e6e7eb", paddingTop: 20 }}>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: 14 }}>Default Blog Author</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    <div>
                      <label style={labelStyle}>Author Name</label>
                      <input style={inputStyle} value={settings.authorName} onChange={e => setSettings({ ...settings, authorName: e.target.value })} />
                    </div>
                    <div>
                      <label style={labelStyle}>Author Role</label>
                      <input style={inputStyle} value={settings.authorRole} onChange={e => setSettings({ ...settings, authorRole: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Author Image URL</label>
                    <input style={inputStyle} value={settings.authorImage} onChange={e => setSettings({ ...settings, authorImage: e.target.value })} />
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14, borderTop: "1px solid #e6e7eb", paddingTop: 20 }}>
                  <button onClick={saveSettings} disabled={savingSettings} style={btnPrimary}>
                    {savingSettings ? "Saving..." : "Save Settings"}
                  </button>
                  {settingsSaved && (
                    <span style={{ color: "#3f8d3a", fontSize: "0.85rem", fontWeight: 600 }}>✓ Saved successfully</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Lead detail modal */}
      {selectedLead && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
          onClick={() => setSelectedLead(null)}
        >
          <div
            style={{ background: "#fff", borderRadius: 20, padding: 36, maxWidth: 560, width: "100%", maxHeight: "90vh", overflowY: "auto" }}
            onClick={e => e.stopPropagation()}
          >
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
              <div style={{ background: "#f8f9fa", borderRadius: 10, padding: 16, marginBottom: 20 }}>
                <div style={{ fontSize: "0.72rem", color: "#6c707a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>Message</div>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#16171b" }}>{selectedLead.message}</p>
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Internal Notes</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Add notes about this lead..."
                style={{ ...inputStyle, minHeight: 90, resize: "vertical" }}
              />
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["new", "contacted", "closed"].map(s => (
                <button
                  key={s}
                  onClick={() => updateLead(selectedLead.id, s)}
                  disabled={updating}
                  style={{ flex: 1, padding: "11px 16px", borderRadius: 50, border: `2px solid ${statusColors[s]}`, background: selectedLead.status === s ? statusColors[s] : "#fff", color: selectedLead.status === s ? "#fff" : statusColors[s], fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", fontFamily: "Poppins, sans-serif", opacity: updating ? 0.7 : 1 }}
                >
                  {statusLabels[s]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cover image upload modal */}
      {pendingCoverFile && (
        <ImageUploadModal
          file={pendingCoverFile}
          uploading={uploadingCover}
          onCancel={() => setPendingCoverFile(null)}
          onConfirm={async ({ altText, caption, title }) => {
            const fd = new FormData();
            fd.append("file", pendingCoverFile);
            fd.append("altText", altText);
            fd.append("caption", caption);
            fd.append("title", title);
            setUploadingCover(true);
            try {
              const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
              const data = await res.json();
              if (data.url) setPostForm(prev => ({ ...prev, coverImage: data.url }));
            } finally {
              setUploadingCover(false);
              setPendingCoverFile(null);
            }
          }}
        />
      )}

    </div>
  );
}