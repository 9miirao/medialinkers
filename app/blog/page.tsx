import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  
  return (
    <>
      <SiteNavbar />
      <main style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 24px" }}>
        <div className="section-head" style={{ marginBottom: 40 }}>
          <p style={{ color: "var(--muted)", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>Blog</p>
          <h1 style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.4rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>Digital Marketing Insights</h1>
        </div>
        {posts.length === 0 && <p style={{ color: "var(--muted)" }}>No posts yet. Check back soon.</p>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {posts.map(post => (
            <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div
  style={{
    height: "100%",
    cursor: "pointer",
    background: "#fff",
    border: "1px solid var(--line)",
    borderRadius: "var(--radius)",
    padding: "34px 28px",
    transition: "box-shadow 0.3s",
  }}
>
                {post.coverImage && <img src={post.coverImage} alt={post.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10, marginBottom: 16 }} />}
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--pink)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{post.category}</span>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "8px 0 10px", lineHeight: 1.35 }}>{post.title}</h2>
                {post.excerpt && <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.6 }}>{post.excerpt}</p>}
                <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 14 }}>
                  {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}