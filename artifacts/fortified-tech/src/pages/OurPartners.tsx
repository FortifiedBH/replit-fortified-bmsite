import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const techPartners = [
  "Schneider Electric", "Eaton", "APC", "Jabra GN", "Yealink", "Microsoft Teams",
  "Zoom", "Fluke", "Leviton", "Panduit", "Avaya", "Verkada", "Grandstream", "Ubiquiti",
];

const featuredPartners = [
  {
    name: "Verkada Security Solutions",
    desc: "You gain access to Verkada's smart security platform, bringing video surveillance, access control, and workplace management together in one unified system.",
  },
  {
    name: "Ubiquiti Networking",
    desc: "You gain high-performance networking designed to keep your systems connected, stable, and responsive.",
  },
  {
    name: "Panduit Infrastructure",
    desc: "You build a dependable foundation for your security and IT systems with industry-leading cabling and physical infrastructure.",
  },
];

export default function OurPartners() {
  useSEO({
    title: "Our Partners | Fortified Technologies",
    description: "Fortified Technologies partners with industry-leading technology vendors to deliver best-in-class security and connectivity solutions.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Our Partners" }]} />

      {/* Hero */}
      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              Technology Partners
            </span>
            <h1
              className="font-display uppercase mb-6"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)", lineHeight: 1.05 }}
            >
              Our Partners
            </h1>
            <p className="font-sans max-w-2xl mx-auto mb-10" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Navigating security and connectivity technology can be complex. That's why we don't expect you to do it alone.
            </p>
            <a
              href="#tech-partners"
              className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Discover Now <ChevronRight className="w-4 h-4" />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Partner logos */}
      <section className="py-16" style={{ background: "#ffffff" }} id="tech-partners">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <h2
              className="font-display uppercase"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              Technology Partners
            </h2>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-4">
            {techPartners.map((partner, i) => (
              <FadeIn key={i} delay={i * 0.03}>
                <div
                  className="font-display uppercase text-sm tracking-widest px-7 py-5 min-w-[180px] text-center transition-colors hover:bg-[#E0F479] hover:text-[#001F3E]"
                  style={{
                    background: STEEL,
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "4px",
                    color: "rgba(0,31,62,0.75)",
                    cursor: "default",
                  }}
                >
                  {partner}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured partners */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="space-y-16">
            {featuredPartners.map((p, i) => (
              <FadeIn key={i} delay={0.1}>
                <div
                  className={`flex flex-col ${i % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-12 items-center`}
                >
                  <div
                    className="flex-1 w-full flex items-center justify-center"
                    style={{
                      height: "240px",
                      background: NAVY,
                      borderRadius: "4px",
                    }}
                  >
                    <span
                      className="font-display uppercase tracking-widest"
                      style={{ color: VOLT, fontSize: "clamp(1rem,2vw,20px)", textAlign: "center", padding: "1rem" }}
                    >
                      {p.name}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3
                      className="font-display uppercase mb-5"
                      style={{ color: NAVY, fontSize: "clamp(1.4rem,2.5vw,30px)", lineHeight: 1.1 }}
                    >
                      {p.name}
                    </h3>
                    <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.65)", fontSize: "16px", lineHeight: 1.75 }}>
                      {p.desc}
                    </p>
                    <Link
                      to="/contact-us"
                      className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                      style={{ background: NAVY, color: STEEL, borderRadius: "6px" }}
                    >
                      Contact Us <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
