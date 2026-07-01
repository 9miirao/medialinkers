import PpcHero from "@/components/ppc-advertising/PpcHero";
import PpcWhyNeeded from "@/components/ppc-advertising/PpcWhyNeeded";
import PpcServices from "@/components/ppc-advertising/PpcServices";
import PpcProcess from "@/components/ppc-advertising/PpcProcess";
import PpcResults from "@/components/ppc-advertising/PpcResults";
import ServiceCaseStudies from "@/components/ServiceCaseStudies";
import ServiceEstimate from "@/components/ServiceEstimate";
import Industries from "@/components/Industries";
import PpcCTABand from "@/components/ppc-advertising/PpcCTABand";
import Footer from "@/components/Footer";

const ppcCaseStudies = [
  { category: "Google Ads", tag: "Paid Search Campaign", status: "Live", client: "Apex HVAC Solutions", title: "Google Ads Lead Generation Sprint", desc: "Aggressive search and local service ads campaign targeting emergency repair intent keywords across three metro areas.", metricLabel1: "COST PER LEAD", metricVal1: "-47% Reduc", metricLabel2: "QUALIFIED LEADS", metricVal2: "3.1x Increase", bg: "linear-gradient(135deg,#451a03,#7c2d12)" },
  { category: "Meta Ads", tag: "Retargeting & Meta Ads", status: "Completed", client: "Coastal Outdoor Gear", title: "Cross-Platform Retargeting Funnel", desc: "Synced Google and Meta ad campaigns with dynamic product retargeting to recover abandoned cart revenue.", metricLabel1: "ROAS", metricVal1: "4.6x Return", metricLabel2: "CART RECOVERY", metricVal2: "+61% Growth", bg: "linear-gradient(135deg,#3f1d0f,#6b3a1f)" },
  { category: "Shopping Ads", tag: "Google Shopping Campaign", status: "Live", client: "Lux Healthcare Supply", title: "Medical Supply Shopping Ads", desc: "Full Google Shopping setup with product feed optimisation and smart bidding strategy for maximum product visibility.", metricLabel1: "IMPRESSION SHARE", metricVal1: "+340% Growth", metricLabel2: "REVENUE", metricVal2: "5.2x Return", bg: "linear-gradient(135deg,#1a0c1a,#2e1c40)" },
];

const ppcCategories = [
  { label: "Google Ads", key: "Google Ads" },
  { label: "Meta Ads", key: "Meta Ads" },
  { label: "Shopping Ads", key: "Shopping Ads" },
];

const ppcServices = ["Google PPC Advertising", "Facebook & Meta Ads", "PPC Campaign Management", "Landing Page Optimisation", "Retargeting Campaigns", "Monthly Reporting"];

export default function PpcPage() {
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
        <PpcHero />
        <PpcWhyNeeded />
        <PpcServices />
        <PpcProcess />
        <PpcResults />
        <ServiceCaseStudies categories={ppcCategories} studies={ppcCaseStudies} />
        <ServiceEstimate services={ppcServices} heading="Build Your PPC Campaign Estimate" pageName="PPC Advertising Page" />
        <Industries />
        <PpcCTABand />
        <Footer />
      </div>
    </div>
  );
}