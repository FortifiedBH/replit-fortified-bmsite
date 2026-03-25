import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Check, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const IMG_LEADERSHIP = "https://fortified-tech.com/wp-content/uploads/2025/11/230227_Leadership_VKD00119_R1.jpg";
const IMG_OFFICE = "https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R52463_R1.jpg";

export default function AboutUs() {
  useSEO({
    title: "About Us | Fortified Technologies",
    description: "Fortified Technologies is a leading provider of smart security, connectivity, and building technology solutions. Learn about our mission, values, and expert team.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "About Us" }]} />

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section
        className="relative py-24"
        style={{
          background: NAVY,
          minHeight: "380px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${IMG_OFFICE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.20,
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(0,31,62,0.95) 40%, rgba(0,31,62,0.5) 100%)",
          }}
        />
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center w-full">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              About Us
            </span>
            <h1
              className="font-display uppercase mb-5"
              style={{ color: "#ffffff", fontSize: "clamp(2.2rem,5vw,60px)", lineHeight: 1.05 }}
            >
              About Us
            </h1>
            <p className="font-sans max-w-2xl mx-auto" style={{ color: "rgba(244,245,241,0.85)", fontSize: "20px", lineHeight: 1.6 }}>
              Three decades of unwavering commitment to technological excellence. We solve complex challenges with precision and clarity.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── CORE VALUES ─────────────────────────────────────────── */}
      <section className="py-14" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="flex flex-wrap justify-center gap-4 mb-8">
            {["Integrity", "Innovation & Quality", "Customer Focus"].map((value, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-6 py-3 font-sans text-sm"
                style={{ border: `1px solid rgba(0,31,62,0.20)`, color: NAVY, borderRadius: "4px" }}
              >
                <Check className="w-4 h-4" style={{ color: VOLT, background: NAVY, borderRadius: "2px", padding: "2px", flexShrink: 0 }} />
                {value}
              </div>
            ))}
          </FadeIn>
          <FadeIn className="text-center">
            <Link
              to="/services/proactive-security"
              className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Explore Our Services <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── WHO WE ARE ──────────────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2
                className="font-display uppercase mb-6"
                style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
              >
                Helping You Navigate Technology Since 1995.
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  "Fortified Technologies is a next-generation technology partner with a 30-year legacy of helping businesses evolve, innovate, and lead. Founded in Calgary as a small family-run operation, we've grown into a national powerhouse trusted by organizations across Canada to deliver future-ready solutions in security, networking, infrastructure, and communication.",
                  "We specialize in building fully integrated systems that do more than just work. They pay you back every day through increased security, seamless connectivity, scalable growth, and a clear technology roadmap. Our systems are designed to eliminate vendor chaos, poor support, and patchwork upgrades so you can focus on running your business with confidence.",
                  "We offer cutting-edge technology paired with world-class service. Every project is delivered to the highest installation standards and backed by responsive, human support because our success is built on decades of earned trust.",
                  "As a long-term partner, we don't just meet today's needs, we help you future-proof for tomorrow.",
                ].map((p, i) => (
                  <p key={i} className="font-sans" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/services/proactive-security"
                  className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                  style={{ background: NAVY, color: STEEL, borderRadius: "6px" }}
                >
                  Products & Services
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-colors hover:bg-[#E0F479] hover:text-[#001F3E]"
                  style={{ background: "transparent", color: NAVY, border: `1px solid rgba(0,31,62,0.30)`, borderRadius: "6px" }}
                >
                  Connect With Us
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <img
                src={IMG_LEADERSHIP}
                alt="Fortified Technologies leadership team"
                className="w-full object-cover"
                style={{ borderRadius: "4px", maxHeight: "460px" }}
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-14">
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              Our Mission Drives Every Solution We Create
            </h2>
            <p className="font-sans max-w-3xl mx-auto" style={{ color: "rgba(0,0,0,0.70)", fontSize: "16px", lineHeight: 1.7 }}>
              We transform complex technological challenges into strategic advantages for businesses across Canada. Our approach goes beyond technology — we deliver integrated solutions that unlock potential and drive sustainable growth.
            </p>
          </FadeIn>
          <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <FadeIn delay={0.1}>
              <div
                className="p-10 h-full"
                style={{ background: STEEL, border: "1px solid rgba(0,0,0,0.07)", borderRadius: "4px" }}
              >
                <div className="w-10 h-10 mb-5 flex items-center justify-center" style={{ background: VOLT, borderRadius: "4px" }}>
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="rgb(0,31,62)" strokeWidth={2}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <h3 className="font-display uppercase text-lg mb-3" style={{ color: NAVY }}>Our Mission</h3>
                <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>
                  To provide businesses with reliable, integrated solutions that enhance security, improve operational efficiency, and support long-term growth.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="p-10 h-full" style={{ background: NAVY, borderRadius: "4px" }}>
                <div className="w-10 h-10 mb-5 flex items-center justify-center" style={{ background: VOLT, borderRadius: "4px" }}>
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="rgb(0,31,62)" strokeWidth={2}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                </div>
                <h3 className="font-display uppercase text-lg mb-3" style={{ color: "#ffffff" }}>Our Vision</h3>
                <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
                  To be recognized as a leader in technology-driven solutions, known for our expertise, exceptional service, and commitment to our clients' success.
                </p>
              </div>
            </FadeIn>
          </div>
          <FadeIn className="text-center mt-10">
            <Link
              to="/services/proactive-security"
              className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Explore Our Services <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── VALUES CARDS ────────────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-14">
            <h2
              className="font-display uppercase"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              Your Local Security Partner
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Integrity in Action", text: "Building trust through honest and transparent communication." },
              { title: "Innovation Drives Us", text: "Embracing new technologies and approaches to deliver the best solutions." },
              { title: "Customer Focus", text: "Putting clients at the center of everything we do." },
              { title: "Uncompromising Standards", text: "Upholding the highest standards in every project." },
            ].map((v, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div
                  className="p-8 text-center h-full"
                  style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "4px" }}
                >
                  <div
                    className="mx-auto w-12 h-12 mb-5 flex items-center justify-center font-display font-bold"
                    style={{ background: NAVY, color: VOLT, borderRadius: "4px", fontSize: "18px" }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                  <h4 className="font-display uppercase text-sm mb-3" style={{ color: NAVY, fontWeight: 700 }}>{v.title}</h4>
                  <p className="font-sans text-xs leading-relaxed" style={{ color: "rgba(0,0,0,0.60)" }}>{v.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ──────────────────────────────────────────── */}
      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: "rgb(244,245,241)", fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              Elevate Security.<br />Simplify Management.<br />Get Started Today.
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Get In Touch <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
