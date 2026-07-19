"use client";
import { useState } from "react";

type Props = {
  file: File;
  onCancel: () => void;
  onConfirm: (data: { altText: string; caption: string; title: string }) => void;
  uploading: boolean;
};

export default function ImageUploadModal({ file, onCancel, onConfirm, uploading }: Props) {
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [title, setTitle] = useState(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " "));
  const previewUrl = URL.createObjectURL(file);

  const inputStyle: React.CSSProperties = {
    width: "100%", boxSizing: "border-box", padding: "10px 12px",
    border: "1px solid #e6e7eb", borderRadius: 8, fontFamily: "Poppins, sans-serif",
    fontSize: "0.85rem", outline: "none",
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#16171b",
    marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.03em",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "#fff", borderRadius: 18, padding: 28, maxWidth: 480, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
        <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 4 }}>Image Details</h3>
        <p style={{ fontSize: "0.78rem", color: "#6c707a", marginBottom: 18 }}>
          Add SEO details before uploading — this helps search engines and accessibility.
        </p>

        <img src={previewUrl} alt="" style={{ width: "100%", maxHeight: 180, objectFit: "cover", borderRadius: 10, marginBottom: 18, background: "#f1f2f4" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={labelStyle}>Alt Text * <span style={{ fontWeight: 400, textTransform: "none", color: "#6c707a" }}>— describes the image for screen readers & Google Images</span></label>
            <input style={inputStyle} value={altText} onChange={e => setAltText(e.target.value)} placeholder="e.g. Team analyzing SEO dashboard results" autoFocus />
          </div>
          <div>
            <label style={labelStyle}>Title <span style={{ fontWeight: 400, textTransform: "none", color: "#6c707a" }}>— used as the image's title attribute</span></label>
            <input style={inputStyle} value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Caption (optional) <span style={{ fontWeight: 400, textTransform: "none", color: "#6c707a" }}>— shown under the image if displayed</span></label>
            <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} value={caption} onChange={e => setCaption(e.target.value)} placeholder="Short caption..." />
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button
            onClick={() => onConfirm({ altText, caption, title })}
            disabled={uploading || !altText.trim()}
            style={{ flex: 1, background: "#16171b", color: "#fff", border: "none", borderRadius: 50, padding: "12px 20px", fontSize: "0.86rem", fontWeight: 700, cursor: "pointer", fontFamily: "Poppins, sans-serif", opacity: (!altText.trim() || uploading) ? 0.5 : 1 }}
          >
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <button
            onClick={onCancel}
            disabled={uploading}
            style={{ background: "#f1f2f4", color: "#16171b", border: "none", borderRadius: 50, padding: "12px 20px", fontSize: "0.86rem", fontWeight: 600, cursor: "pointer", fontFamily: "Poppins, sans-serif" }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}