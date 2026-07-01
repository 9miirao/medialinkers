import SmmHero from "@/components/social-media-marketing/SmmHero";
import SmmWhyNeeded from "@/components/social-media-marketing/SmmWhyNeeded";
import SmmServices from "@/components/social-media-marketing/SmmServices";
import SmmProcess from "@/components/social-media-marketing/SmmProcess";
import SmmResults from "@/components/social-media-marketing/SmmResults";
import ServiceCaseStudies from "@/components/ServiceCaseStudies";
import ServiceEstimate from "@/components/ServiceEstimate";

import SmmPackages from "@/components/social-media-marketing/SmmPackages";
import Industries from "@/components/Industries";
import SmmCTABand from "@/components/social-media-marketing/SmmCTABand";
import Footer from "@/components/Footer";

const smmCaseStudies = [
  { category: "Instagram", tag: "Brand Growth Campaign", status: "Live", client: "Pure Glow Skincare Co.", title: "Instagram & TikTok Growth Engine", desc: "Full-funnel organic and paid social strategy built around UGC creative testing and influencer seeding.", metricLabel1: "FOLLOWER GROWTH", metricVal1: "+312% Growth", metricLabel2: "ENGAGEMENT RATE", metricVal2: "4.1x Increase", bg: "linear-gradient(135deg,#1e1b4b,#3730a3)" },
  { category: "Meta Ads", tag: "Paid Social Campaign", status: "Completed", client: "Urban Fit Studios", title: "Membership Funnel via Meta Ads", desc: "Daily content cadence and paid social retargeting to convert followers into trial memberships.", metricLabel1: "TRIAL SIGNUPS", metricVal1: "+96% Growth", metricLabel2: "COST PER LEAD", metricVal2: "-42% Reduc", bg: "linear-gradient(135deg,#312e81,#4338ca)" },
  { category: "Branding", tag: "Brand Identity Campaign", status: "Live", client: "Cedar & Stone Furniture", title: "Brand Awareness Overhaul", desc: "Cohesive cross-platform brand identity rolled out across Instagram, Facebook, and TikTok with consistent creative.", metricLabel1: "BRAND REACH", metricVal1: "+280% Growth", metricLabel2: "PROFILE VISITS", metricVal2: "3.2x Increase", bg: "linear-gradient(135deg,#292524,#44403c)" },
];

const smmCategories = [
  { label: "Instagram", key: "Instagram" },
  { label: "Meta Ads", key: "Meta Ads" },
  { label: "Branding", key: "Branding" },
];

const smmServices = ["Social Media Strategy", "Account Management", "Content Creation", "Meta Ads", "Analytics & Reporting", "Branding & Rebranding"];

export default function SmmPage() {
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
        <SmmHero />
        <SmmWhyNeeded />
        <SmmServices />
        <SmmProcess />
        <SmmResults />
        <ServiceCaseStudies categories={smmCategories} studies={smmCaseStudies} />
        <ServiceEstimate services={smmServices} heading="Build Your Social Media Estimate" pageName="Social Media Marketing Page" />
        <SmmPackages />
        <Industries />
        <SmmCTABand />
        <Footer />
      </div>
    </div>
  );
}

