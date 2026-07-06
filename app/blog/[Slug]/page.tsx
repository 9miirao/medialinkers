import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({ where: { slug: params.slug } });
  if (!post) return {};
  return {
    title: post.metaTitle || post.title,
    description: post.metaDesc || post.excerpt,
    keywords: post.keywords,
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug, published: true },
  });

  if (!post) notFound();
  if (!post) return null;

  const content = post.content
    .replace(/^# (.+)$/gm, '<h1 style="font-size:2rem;font-weight:800;margin:32px 0 16px;letter-spacing:-0.02em">$1</h1>')
    .replace(/^## (.+)$/gm, '<h2 style="font-size:1.4rem;font-weight:700;margin:28px 0 12px">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 style="font-size:1.1rem;font-weight:700;margin:20px 0 10px">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, '<li style="margin-bottom:6px">$1</li>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#ef127e;text-decoration:underline">$1</a>')
    .replace(/\n\n/g, '</p><p style="margin:16px 0;line-height:1.8;color:#3a3b40">');

  return (
    <>
      <header style={{ borderBottom: "1px solid #e6e7eb", padding: "20px 24px", maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: "1.2rem", color: "#16171b", textDecoration: "none" }}>Media Linkers</Link>
        <Link href="/blog" style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--muted)", textDecoration: "none" }}>← All Posts</Link>
      </header>
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "56px 24px" }}>
        {post.coverImage && (
          <img src={post.coverImage} alt={post.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 16, marginBottom: 36 }} />
        )}
        <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--pink)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{post.category}</span>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, margin: "12px 0 18px" }}>{post.title}</h1>
        <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 36 }}>
          {post.author} · {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}
        </p>
        <div
          style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#3a3b40" }}
          dangerouslySetInnerHTML={{ __html: `<p style="margin:16px 0;line-height:1.8;color:#3a3b40">${content}</p>` }}
        />
        <div style={{ marginTop: 56, padding: "28px 32px", background: "#f8f9fa", borderRadius: 16 }}>
          <p style={{ fontWeight: 700, fontSize: "1rem", marginBottom: 6 }}>Ready to grow your business?</p>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: 18 }}>Get a free consultation from our digital marketing experts.</p>
          <Link href="/contact" className="btn-black">Get Free Consultation</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}