"use client";
import { useState, useRef, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import Color from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import Placeholder from "@tiptap/extension-placeholder";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import CharacterCount from "@tiptap/extension-character-count";
import {
  Minus, Plus, Bold, Italic, Strikethrough, Code, ChevronDown,
  Link as LinkIcon, Image as ImageIcon, List, ListOrdered, ListChecks,
  AlignLeft, AlignCenter, AlignRight, AlignJustify, Table as TableIcon,
  Undo2, Redo2, Highlighter, Quote, Minus as Rule,
  Subscript as SubscriptIcon, Superscript as SuperscriptIcon, Eraser,
} from "lucide-react";

const HEADING_OPTIONS = [
  { label: "Paragraph", level: 0 },
  { label: "Heading 1", level: 1 },
  { label: "Heading 2", level: 2 },
  { label: "Heading 3", level: 3 },
];

const FONT_SIZES = ["12", "14", "16", "18", "20", "24", "28", "32"];

function useClickOutside(ref: React.RefObject<HTMLElement>, onOutside: () => void) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onOutside]);
}

function Dropdown({ label, children, width = 160 }: { label: React.ReactNode; children: React.ReactNode; width?: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex", alignItems: "center", gap: 4, padding: "6px 10px",
          border: "none", background: "transparent", borderRadius: 6, cursor: "pointer",
          fontSize: "0.82rem", color: "#16171b", fontFamily: "Poppins, sans-serif", whiteSpace: "nowrap",
        }}
      >
        {label}
        <ChevronDown size={14} />
      </button>
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "absolute", top: "100%", left: 0, marginTop: 4, background: "#fff",
            border: "1px solid #e6e7eb", borderRadius: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            zIndex: 20, minWidth: width, overflow: "hidden",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

const iconBtnStyle = (active = false, disabled = false): React.CSSProperties => ({
  display: "flex", alignItems: "center", justifyContent: "center",
  width: 30, height: 30, border: "none", borderRadius: 6,
  background: active ? "#eef0f3" : "transparent",
  color: disabled ? "#c4c6cc" : "#16171b",
  cursor: disabled ? "not-allowed" : "pointer",
});

const Divider = () => <div style={{ width: 1, height: 22, background: "#e6e7eb", margin: "0 6px" }} />;

const CHARACTER_LIMIT = 20000;

export default function RichTextEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const [zoom, setZoom] = useState(100);
  const [uploadingInline, setUploadingInline] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Underline,
      Link.configure({ openOnClick: false, autolink: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Color,
      Image.configure({ inline: false, allowBase64: true }),
      TableKit.configure({ table: { resizable: true } }),
      Placeholder.configure({ placeholder: "Write your post content here..." }),
      Subscript,
      Superscript,
      CharacterCount.configure({ limit: CHARACTER_LIMIT }),
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    immediatelyRender: false,
  });

  if (!editor) return null;

  const currentHeading = HEADING_OPTIONS.find(h =>
    h.level === 0 ? editor.isActive("paragraph") : editor.isActive("heading", { level: h.level })
  ) || HEADING_OPTIONS[0];

  const setHeading = (level: number) => {
    if (level === 0) editor.chain().focus().setParagraph().run();
    else editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 }).run();
  };

  const setFontSize = (size: string) => {
    editor.chain().focus().setMark("textStyle", { fontSize: `${size}px` }).run();
  };

  const setLink = () => {
    const prev = editor.getAttributes("link").href;
    const url = window.prompt("Link URL:", prev || "https://");
    if (url === null) return;
    if (url === "") { editor.chain().focus().extendMarkRange("link").unsetLink().run(); return; }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const addImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const altText = window.prompt("Alt text for this image:") || "";
      const caption = window.prompt("Caption (optional):") || "";
      const fd = new FormData();
      fd.append("file", file);
      fd.append("altText", altText);
      fd.append("caption", caption);
      setUploadingInline(true);
      try {
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (data.url) editor.chain().focus().setImage({ src: data.url, alt: altText }).run();
      } finally {
        setUploadingInline(false);
      }
    };
    input.click();
  };

  const clearFormatting = () => {
    editor.chain().focus().clearNodes().unsetAllMarks().run();
  };

  const charCount = editor.storage.characterCount.characters();
  const wordCount = editor.storage.characterCount.words();

  return (
    <div style={{ border: "1px solid #e6e7eb", borderRadius: 10 }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 2, padding: "6px 10px",
        borderBottom: "1px solid #e6e7eb", flexWrap: "wrap", background: "#fff",
      }}>
        {/* Zoom */}
        <button type="button" onClick={() => setZoom(z => Math.max(50, z - 10))} style={iconBtnStyle()}>
          <Minus size={16} />
        </button>
        <span style={{ fontSize: "0.8rem", color: "#16171b", minWidth: 42, textAlign: "center" }}>{zoom}%</span>
        <button type="button" onClick={() => setZoom(z => Math.min(200, z + 10))} style={iconBtnStyle()}>
          <Plus size={16} />
        </button>
        <Divider />

        {/* Heading dropdown */}
        <Dropdown label={currentHeading.label}>
          {HEADING_OPTIONS.map(h => (
            <button
              key={h.level}
              type="button"
              onClick={() => setHeading(h.level)}
              style={{
                display: "block", width: "100%", textAlign: "left", padding: "9px 14px",
                border: "none", background: currentHeading.level === h.level ? "#f1f2f4" : "#fff",
                cursor: "pointer", fontSize: "0.85rem", fontFamily: "Poppins, sans-serif",
                fontWeight: h.level ? 700 : 400,
              }}
            >
              {h.label}
            </button>
          ))}
        </Dropdown>
        <Divider />

        {/* Font size dropdown */}
        <Dropdown label="Size" width={90}>
          {FONT_SIZES.map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setFontSize(s)}
              style={{
                display: "block", width: "100%", textAlign: "left", padding: "8px 14px",
                border: "none", background: "#fff", cursor: "pointer", fontSize: "0.85rem",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              {s}px
            </button>
          ))}
        </Dropdown>
        <Divider />

        {/* Marks */}
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} style={iconBtnStyle(editor.isActive("bold"))} title="Bold">
          <Bold size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} style={iconBtnStyle(editor.isActive("italic"))} title="Italic">
          <Italic size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} style={iconBtnStyle(editor.isActive("underline"))} title="Underline">
          <span style={{ fontSize: "0.8rem", fontWeight: 700, textDecoration: "underline" }}>U</span>
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} style={iconBtnStyle(editor.isActive("strike"))} title="Strikethrough">
          <Strikethrough size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleCode().run()} style={iconBtnStyle(editor.isActive("code"))} title="Inline code">
          <Code size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleSubscript().run()} style={iconBtnStyle(editor.isActive("subscript"))} title="Subscript">
          <SubscriptIcon size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleSuperscript().run()} style={iconBtnStyle(editor.isActive("superscript"))} title="Superscript">
          <SuperscriptIcon size={16} />
        </button>

        {/* Color dropdown */}
        <Dropdown label={<span style={{ fontWeight: 700 }}>A</span>} width={180}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, padding: 10 }}>
            {["#16171b", "#ef127e", "#2f57ff", "#f59e0b", "#3f8d3a", "#d0334c", "#6c707a", "#000000"].map(c => (
              <button
                key={c}
                type="button"
                onClick={() => editor.chain().focus().setColor(c).run()}
                style={{ width: 22, height: 22, borderRadius: "50%", background: c, border: "1px solid #e6e7eb", cursor: "pointer" }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 14px", border: "none", borderTop: "1px solid #e6e7eb", background: editor.isActive("highlight") ? "#f1f2f4" : "#fff", cursor: "pointer", fontSize: "0.85rem", fontFamily: "Poppins, sans-serif" }}
          >
            <Highlighter size={15} /> Highlight
          </button>
        </Dropdown>
        <Divider />

        {/* Clear formatting */}
        <button type="button" onClick={clearFormatting} style={iconBtnStyle()} title="Clear formatting">
          <Eraser size={16} />
        </button>
        <Divider />

        {/* Link / Image */}
        <button type="button" onClick={setLink} style={iconBtnStyle(editor.isActive("link"))} title="Link">
          <LinkIcon size={16} />
        </button>
        <button type="button" onClick={addImage} style={iconBtnStyle()} title="Image" disabled={uploadingInline}>
          <ImageIcon size={16} />
        </button>
        <Divider />

        {/* Lists */}
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} style={iconBtnStyle(editor.isActive("bulletList"))} title="Bullet list">
          <List size={16} />
        </button>
        <Dropdown label={<ListOrdered size={16} />} width={140}>
          <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 14px", border: "none", background: "#fff", cursor: "pointer", fontSize: "0.85rem", fontFamily: "Poppins, sans-serif" }}>
            <ListOrdered size={15} /> Numbered list
          </button>
        </Dropdown>
        <Divider />

        {/* Alignment dropdown */}
        <Dropdown label={<AlignLeft size={16} />} width={130}>
          {[
            { icon: <AlignLeft size={15} />, label: "Left", value: "left" },
            { icon: <AlignCenter size={15} />, label: "Center", value: "center" },
            { icon: <AlignRight size={15} />, label: "Right", value: "right" },
            { icon: <AlignJustify size={15} />, label: "Justify", value: "justify" },
          ].map(a => (
            <button
              key={a.value}
              type="button"
              onClick={() => editor.chain().focus().setTextAlign(a.value).run()}
              style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 14px", border: "none", background: editor.isActive({ textAlign: a.value }) ? "#f1f2f4" : "#fff", borderTop: a.value !== "left" ? "1px solid #e6e7eb" : "none", cursor: "pointer", fontSize: "0.85rem", fontFamily: "Poppins, sans-serif" }}
            >
              {a.icon} {a.label}
            </button>
          ))}
        </Dropdown>
        <Divider />

        {/* Blocks */}
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} style={iconBtnStyle(editor.isActive("blockquote"))} title="Blockquote">
          <Quote size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().setHorizontalRule().run()} style={iconBtnStyle()} title="Horizontal rule">
          <Rule size={16} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} style={iconBtnStyle()} title="Table">
          <TableIcon size={16} />
        </button>
        <Divider />

        {/* History */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
          <button type="button" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} style={iconBtnStyle(false, !editor.can().undo())} title="Undo">
            <Undo2 size={16} />
          </button>
          <button type="button" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} style={iconBtnStyle(false, !editor.can().redo())} title="Redo">
            <Redo2 size={16} />
          </button>
        </div>
      </div>

      <div style={{ minHeight: 220, padding: 14, fontSize: "0.9rem", zoom: `${zoom}%` }}>
        <EditorContent editor={editor} />
      </div>

      {uploadingInline && (
        <div style={{ padding: "6px 14px", fontSize: "0.76rem", color: "#6c707a", borderTop: "1px solid #e6e7eb" }}>
          Uploading & converting to WebP...
        </div>
      )}

      {/* Character count footer */}
      <div style={{
        display: "flex", justifyContent: "flex-end", gap: 14, padding: "6px 14px",
        borderTop: "1px solid #e6e7eb", fontSize: "0.74rem", color: "#6c707a",
      }}>
        <span>{wordCount} words</span>
        <span>{charCount} / {CHARACTER_LIMIT} characters</span>
      </div>
    </div>
  );
}