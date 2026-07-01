import SeoHero from "@/components/seo/SeoHero";
import SeoGrowSection from "@/components/seo/SeoGrowSection";
import SeoWhyNeeded from "@/components/seo/SeoWhyNeeded";
import SeoServices from "@/components/seo/SeoServices";
import Process from "@/components/Process";
import SeoResults from "@/components/seo/SeoResults";
import ServiceCaseStudies from "@/components/ServiceCaseStudies";
import ServiceEstimate from "@/components/ServiceEstimate";
import SeoPackages from "@/components/seo/SeoPackages";
import SeoFaq from "@/components/seo/SeoFaq";
import Industries from "@/components/Industries";
import SeoCTABand from "@/components/seo/SeoCTABand";
import Footer from "@/components/Footer";

const seoCaseStudies = [
  { category: "Local SEO", tag: "Local Optimization", status: "Completed", client: "Residential Electrical Services", title: "Georgia Area Visibility Campaign", desc: "Highly competitive local map SEO delivering dominant top-3 positions across a 30-mile regional footprint.", metricLabel1: "MAP ACTIONS", metricVal1: "+180% Actions", metricLabel2: "INBOUND CALLS", metricVal2: "144 / Mo Avg", bg: "linear-gradient(135deg,#3a3a3f,#5a5b61)" },
  { category: "National SEO", tag: "Search Engine Campaign", status: "Completed", client: "Atlanta Law Firm (Fox & Moghul)", title: "SEO Dominance Campaign", desc: "Structured target-term SEO capturing highly commercial regional inquiries for civil litigation search trends.", metricLabel1: "ORGANIC CLICKS", metricVal1: "+210% Growth", metricLabel2: "MONTHLY LEADS", metricVal2: "3.4x Increase", bg: "linear-gradient(135deg,#2b2b30,#46474d)" },
  { category: "Technical SEO", tag: "Technical SEO Audit", status: "Live", client: "Horizon Dental Group", title: "Multi-Location SEO Overhaul", desc: "Technical SEO and on-page restructuring across 12 clinic location pages to capture branded and local search intent.", metricLabel1: "SITE TRAFFIC", metricVal1: "+165% Growth", metricLabel2: "RANK KEYWORDS", metricVal2: "2.8x Increase", bg: "linear-gradient(135deg,#1f2937,#374151)" },
];

const seoCategories = [
  { label: "Local SEO", key: "Local SEO" },
  { label: "National SEO", key: "National SEO" },
  { label: "Technical SEO", key: "Technical SEO" },
];

const seoServices = ["Keyword Research", "On-Page SEO", "Off-Page SEO", "Technical SEO", "Local SEO", "AEO"];

export default function SeoPage() {
  return (
    <div style={{ position: "relative" }}>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
  {/* Circles */}
  <div className="blob circleblob" style={{ width: 100, height: 100, top: "6%", left: "2%", background: "#e4e5e9", opacity: 0.65 }} />
  <div className="blob circleblob" style={{ width: 80, height: 80, top: "22%", right: "3%", background: "#e4e5e9", opacity: 0.6, animationDuration: "11s" }} />
  <div className="blob circleblob" style={{ width: 70, height: 70, top: "42%", left: "4%", background: "#e4e5e9", opacity: 0.55, animationDuration: "9s" }} />
  <div className="blob circleblob" style={{ width: 90, height: 90, top: "62%", right: "4%", background: "#e4e5e9", opacity: 0.6, animationDuration: "13s" }} />
  <div className="blob circleblob" style={{ width: 65, height: 65, top: "78%", left: "3%", background: "#e4e5e9", opacity: 0.55, animationDuration: "10s" }} />
  <div className="blob circleblob" style={{ width: 75, height: 75, top: "90%", right: "5%", background: "#e4e5e9", opacity: 0.5, animationDuration: "8s" }} />

  {/* Rounded rectangles */}
  <div className="blob" style={{ width: 56, height: 56, top: "14%", right: "12%", borderRadius: 16, background: "#e4e5e9", opacity: 0.6, animationDuration: "12s" }} />
  <div className="blob" style={{ width: 46, height: 46, top: "30%", left: "10%", borderRadius: 14, background: "#e4e5e9", opacity: 0.55, animationDuration: "9s", animationDirection: "reverse" }} />
  <div className="blob" style={{ width: 52, height: 52, top: "50%", right: "9%", borderRadius: 16, background: "#e4e5e9", opacity: 0.55, animationDuration: "11s" }} />
  <div className="blob" style={{ width: 44, height: 44, top: "68%", left: "7%", borderRadius: 14, background: "#e4e5e9", opacity: 0.5, animationDuration: "8s", animationDirection: "reverse" }} />
  <div className="blob" style={{ width: 58, height: 58, top: "82%", right: "7%", borderRadius: 16, background: "#e4e5e9", opacity: 0.55, animationDuration: "13s" }} />
  <div className="blob" style={{ width: 42, height: 42, top: "95%", left: "14%", borderRadius: 12, background: "#e4e5e9", opacity: 0.5, animationDuration: "7s" }} />
</div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <SeoHero />
        <SeoGrowSection />
        <SeoWhyNeeded />
        <SeoServices />
        <Process />
        <SeoResults />
        <ServiceCaseStudies categories={seoCategories} studies={seoCaseStudies} />
        <ServiceEstimate services={seoServices} heading="Build Your SEO Package Estimate" pageName="SEO Page" />
        <SeoPackages />
        <SeoFaq />
        <Industries />
        <SeoCTABand />
        <Footer />
      </div>
    </div>
  );
}