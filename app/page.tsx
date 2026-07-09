import { prisma } from "@/lib/prisma";
import Hero from "@/components/Hero";
import About from "@/components/About";

import Services from "@/components/Services";
import Results from "@/components/Results";
import CaseStudies from "@/components/CaseStudies";
import ProjectEstimate from "@/components/ProjectEstimate";
import Process from "@/components/Process";
import CTABand from "@/components/CTABand";
import Industries from "@/components/Industries";
import Footer from "@/components/Footer";

async function getPageContent(slug: string) {
  const page = await prisma.page.findUnique({ where: { slug }, include: { sections: true } });
  const map: Record<string, string> = {};
  page?.sections.forEach(s => { map[s.key] = s.value; });
  return map;
}

export default async function Home() {
  const content = await getPageContent("home");

  return (
    <div style={{ position: "relative" }}>

      {/* ── Global floating blobs — light, cover full page ── */}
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
      {/* ── End global blobs ── */}

      <div style={{ position: "relative", zIndex: 1 }}>
        <Hero heroTitle={content.hero_title} />
        <About />
        
        <Services />
        <Results />
        <CaseStudies />
        <Process />
        <ProjectEstimate />
        <CTABand />
        <Industries />
        <Footer />
      </div>

    </div>
  );
}