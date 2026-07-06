import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Footer from "@/components/Footer";

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <header style={{ borderBottom: "1px solid #e6e7eb", padding: "20px 24px", maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: "1.2rem", color: "#16171b", textDecoration: "none" }}>Media Linkers</Link>
        <Link href="/contact" style={{ fontWeight: 600, fontSize: "0.9rem", color: "#16171b", textDecoration: "none" }}>Contact Us</Link>
      </header>
      <main style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 24px" }}>
        <div className="section-head" style={{ marginBottom: 40 }}>
          <p style={{ color: "var(--muted)", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>Blog</p>
          <h1 style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.4rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>Digital Marketing Insights</h1>
        </div>
        {posts.length === 0 && <p style={{ color: "var(--muted)" }}>No posts yet. Check back soon.</p>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {posts.map(post => (
            <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="card" style={{ height: "100%", cursor: "pointer" }}>
                {post.coverImage && <img src={post.coverImage} alt={post.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, marginBottom: 16 }} />}
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--pink)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{post.category}</span>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "8px 0 10px", lineHeight: 1.35 }}>{post.title}</h2>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.6 }}>{post.excerpt}</p>
                <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 14 }}>{post.author} · {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}