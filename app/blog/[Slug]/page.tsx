import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return {};

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const canonical = post.canonicalUrl || `${siteUrl}/blog/${post.slug}`;

  return {
    title: post.metaTitle || post.title,
    description: post.metaDesc || post.excerpt || undefined,
    keywords: post.keywords || undefined,
    alternates: {
      canonical,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();

  const settings = await prisma.siteSettings.findFirst();

  return (
    <>
      <SiteNavbar />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "56px 24px" }}>
        {post.coverImage && (
          <img src={post.coverImage} alt={post.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 16, marginBottom: 36 }} />
        )}
        <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--pink)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{post.category}</span>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, margin: "12px 0 18px" }}>{post.title}</h1>
        <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 36 }}>
          {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}
        </p>

        <div
          style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#3a3b40" }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 48, padding: "20px 24px", background: "#f8f9fa", borderRadius: 14 }}>
          {settings?.authorImage && (
            <img src={settings.authorImage} alt={settings.authorName} style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          )}
          <div>
            <p style={{ fontWeight: 700, fontSize: "0.95rem" }}>{settings?.authorName || "Media Linkers Team"}</p>
            <p style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{settings?.authorRole || "Content Team"}</p>
          </div>
        </div>

        <div style={{ marginTop: 32, padding: "28px 32px", background: "#f8f9fa", borderRadius: 16 }}>
          <p style={{ fontWeight: 700, fontSize: "1rem", marginBottom: 6 }}>Ready to grow your business?</p>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: 18 }}>Get a free consultation from our digital marketing experts.</p>
          <Link href="/contact" className="btn-black">Get Free Consultation</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}