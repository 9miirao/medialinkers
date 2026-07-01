import WdHero from "@/components/web-development/WdHero";
import WdWhyNeeded from "@/components/web-development/WdWhyNeeded";
import WdServices from "@/components/web-development/WdServices";
import WdProcess from "@/components/web-development/WdProcess";
import WdResults from "@/components/web-development/WdResults";
import ServiceCaseStudies from "@/components/ServiceCaseStudies";
import ServiceEstimate from "@/components/ServiceEstimate";
import Industries from "@/components/Industries";
import WdCTABand from "@/components/web-development/WdCTABand";
import Footer from "@/components/Footer";

const wdCaseStudies = [
  { category: "Web Design", tag: "Corporate Web Portal", status: "Live Site", client: "RMS Home Automation Services", title: "Atlanta Tech Ecosystem", desc: "Complete modern UI overhaul replacing a standard template with specialised conversion funnels for high-ticket clients.", metricLabel1: "BOUNCE RATE", metricVal1: "-34% Drop", metricLabel2: "SITE SPEED", metricVal2: "0.9s Load", bg: "linear-gradient(135deg,#0c0e1a,#1c2240)" },
  { category: "Web App", tag: "Web App / Custom Database", status: "Live Platform", client: "Syed Law Firm", title: "Bespoke CMS & Customer Portal", desc: "Integrated proprietary CRM platform linked with front-end pages allowing clients to review real-time case status updates.", metricLabel1: "FILE ACCESS RATE", metricVal1: "100% Secure", metricLabel2: "INBOUND LEADS", metricVal2: "2.1x Scaled", bg: "linear-gradient(135deg,#0c0e1a,#1c2240)" },
  { category: "E-commerce", tag: "Custom E-Commerce Store", status: "Live Store", client: "Lux Healthcare Supply", title: "Global Medical Supply Portal", desc: "Robust digital storefront connected directly into enterprise ERP and shipping providers for real-time product variations.", metricLabel1: "CONVERSION LIFT", metricVal1: "+28.5% Growth", metricLabel2: "TRANSACTION SPEED", metricVal2: "-1.8s Reduc", bg: "linear-gradient(135deg,#1a0c1a,#2e1c40)" },
];

const wdCategories = [
  { label: "Web Design", key: "Web Design" },
  { label: "Web App", key: "Web App" },
  { label: "E-commerce", key: "E-commerce" },
];

const wdServices = ["Custom Web Design", "Website Redesign", "Full Web Development", "E-commerce Development", "Landing Page Design", "Ongoing Support"];

export default function WdPage() {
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
        <WdHero />
        <WdWhyNeeded />
        <WdServices />
        <WdProcess />
        <WdResults />
        <ServiceCaseStudies categories={wdCategories} studies={wdCaseStudies} />
       <ServiceEstimate services={wdServices} heading="Build Your Web Development Estimate" pageName="Web Development Page" />
        <Industries />
        <WdCTABand />
        <Footer />
      </div>
    </div>
  );
}