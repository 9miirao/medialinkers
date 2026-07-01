import CwHero from "@/components/content-writing/CwHero";
import CwWhyNeeded from "@/components/content-writing/CwWhyNeeded";
import CwServices from "@/components/content-writing/CwServices";
import CwProcess from "@/components/content-writing/CwProcess";
import CwResults from "@/components/content-writing/CwResults";
import ServiceCaseStudies from "@/components/ServiceCaseStudies";
import ServiceEstimate from "@/components/ServiceEstimate";
import Industries from "@/components/Industries";
import CwCTABand from "@/components/content-writing/CwCTABand";
import Footer from "@/components/Footer";

const cwCaseStudies = [
  { category: "Blog Writing", tag: "Editorial Strategy", status: "Live", client: "Northfield Financial Advisors", title: "Authority Content Engine", desc: "Long-form, SEO-aligned editorial content positioning the firm as a trusted regional financial authority.", metricLabel1: "BLOG TRAFFIC", metricVal1: "+225% Growth", metricLabel2: "AVG TIME ON PAGE", metricVal2: "+58% Increase", bg: "linear-gradient(135deg,#1a2e1a,#2d4a2d)" },
  { category: "Product Copy", tag: "Product Storytelling", status: "Completed", client: "Cedar & Stone Furniture", title: "E-Commerce Copy Overhaul", desc: "Rewrote 200+ product descriptions and category pages to lift on-site conversion and reduce bounce.", metricLabel1: "PAGE CONVERSION", metricVal1: "+38% Growth", metricLabel2: "BOUNCE RATE", metricVal2: "-21% Drop", bg: "linear-gradient(135deg,#292524,#44403c)" },
  { category: "SEO Content", tag: "SEO Content Strategy", status: "Live", client: "Apex HVAC Solutions", title: "Service Page SEO Content Build", desc: "Built 24 service-area landing pages with fully optimised SEO copy targeting high-intent local search terms.", metricLabel1: "ORGANIC TRAFFIC", metricVal1: "+190% Growth", metricLabel2: "KEYWORD RANKS", metricVal2: "Top 3 x18", bg: "linear-gradient(135deg,#451a03,#7c2d12)" },
];

const cwCategories = [
  { label: "Blog Writing", key: "Blog Writing" },
  { label: "Product Copy", key: "Product Copy" },
  { label: "SEO Content", key: "SEO Content" },
];

const cwServices = ["SEO Blog Writing", "Website Copywriting", "Product Descriptions", "Long-Form Articles", "Brand Content", "SEO Content Strategy"];

export default function CwPage() {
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
        <CwHero />
        <CwWhyNeeded />
        <CwServices />
        <CwProcess />
        <CwResults />
        <ServiceCaseStudies categories={cwCategories} studies={cwCaseStudies} />
        <ServiceEstimate services={cwServices} heading="Build Your Content Writing Estimate" pageName="Content Writing Page" />
        <Industries />
        <CwCTABand />
        <Footer />
      </div>
    </div>
  );
}