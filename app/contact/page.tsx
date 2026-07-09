"use client";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";

export default function ContactPage() {
  return (
    <div style={{ position: "relative" }}>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div className="blob circleblob" style={{ width: 100, height: 100, top: "6%", left: "2%", background: "#e4e5e9", opacity: 0.65 }} />
        <div className="blob circleblob" style={{ width: 80, height: 80, top: "22%", right: "3%", background: "#e4e5e9", opacity: 0.6, animationDuration: "11s" }} />
        <div className="blob circleblob" style={{ width: 70, height: 70, top: "42%", left: "4%", background: "#e4e5e9", opacity: 0.55, animationDuration: "9s" }} />
        <div className="blob circleblob" style={{ width: 90, height: 90, top: "62%", right: "4%", background: "#e4e5e9", opacity: 0.6, animationDuration: "13s" }} />
        <div className="blob circleblob" style={{ width: 65, height: 65, top: "78%", left: "3%", background: "#e4e5e9", opacity: 0.55, animationDuration: "10s" }} />
        <div className="blob circleblob" style={{ width: 75, height: 75, top: "90%", right: "5%", background: "#e4e5e9", opacity: 0.5, animationDuration: "8s" }} />
        <div className="blob" style={{ width: 56, height: 56, top: "14%", right: "12%", borderRadius: 16, background: "#e4e5e9", opacity: 0.6, animationDuration: "12s" }} />
        <div className="blob" style={{ width: 46, height: 46, top: "30%", left: "10%", borderRadius: 14, background: "#e4e5e9", opacity: 0.55, animationDuration: "9s", animationDirection: "reverse" }} />
        <div className="blob" style={{ width: 52, height: 52, top: "50%", right: "9%", borderRadius: 16, background: "#e4e5e9", opacity: 0.55, animationDuration: "11s" }} />
        <div className="blob" style={{ width: 44, height: 44, top: "68%", left: "7%", borderRadius: 14, background: "#e4e5e9", opacity: 0.5, animationDuration: "8s", animationDirection: "reverse" }} />
        <div className="blob" style={{ width: 58, height: 58, top: "82%", right: "7%", borderRadius: 16, background: "#e4e5e9", opacity: 0.55, animationDuration: "13s" }} />
        <div className="blob" style={{ width: 42, height: 42, top: "95%", left: "14%", borderRadius: 12, background: "#e4e5e9", opacity: 0.5, animationDuration: "7s" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <SiteNavbar />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
}