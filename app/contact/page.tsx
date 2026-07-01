import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import ContactNavbar from "@/components/ContactNavbar";

export default function ContactPage() {
  return (
    <div style={{ position: "relative" }}>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div className="blob circleblob" style={{ width: 90, height: 90, top: "8%", left: "3%", background: "#e4e5e9", opacity: 0.5 }} />
        <div className="blob circleblob" style={{ width: 70, height: 70, top: "40%", right: "4%", background: "#e4e5e9", opacity: 0.45, animationDuration: "11s" }} />
        <div className="blob circleblob" style={{ width: 60, height: 60, top: "72%", left: "5%", background: "#e4e5e9", opacity: 0.4, animationDuration: "9s" }} />
        <div className="blob" style={{ width: 50, height: 50, top: "20%", right: "10%", borderRadius: 14, background: "#e4e5e9", opacity: 0.45, animationDuration: "12s" }} />
        <div className="blob" style={{ width: 44, height: 44, top: "58%", left: "8%", borderRadius: 12, background: "#e4e5e9", opacity: 0.4, animationDuration: "10s", animationDirection: "reverse" }} />
        <div className="blob" style={{ width: 54, height: 54, top: "85%", right: "7%", borderRadius: 14, background: "#e4e5e9", opacity: 0.4, animationDuration: "13s" }} />
      </div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <ContactNavbar />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
}