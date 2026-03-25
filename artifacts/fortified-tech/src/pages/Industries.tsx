import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const industries = [
  {
    title: "Oil and Gas Sector",
    desc: "Get support securing critical infrastructure, remote sites, and personnel with solutions designed for demanding environments and continuous operations.",
  },
  {
    title: "Education",
    desc: "Create safer campuses and learning environments with guidance on integrated security, access control, and monitoring for students, staff, and visitors.",
  },
  {
    title: "Real Estate Development",
    desc: "Protect properties and manage access across growing developments with scalable systems that adapt as your projects expand.",
  },
  {
    title: "Non-Profit Organizations",
    desc: "Operate safely and efficiently while staying within budget, using flexible security solutions that align with your mission.",
  },
  {
    title: "Geographically Distributed Organizations",
    desc: "Maintain visibility and control across multiple locations through centralized systems that keep every site connected and secure.",
  },
];

export default function Industries() {
  useSEO({
    title: "Industries We Serve | Fortified Technologies",
    description: "Fortified Technologies delivers expert security and connectivity solutions across oil & gas, education, healthcare, property management, construction, and more.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Industries" }]} />

      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-start">

            {/* Left: heading + text + buttons */}
            <FadeIn className="lg:sticky lg:top-28">
              <span
                className="inline-block font-sans text-xs mb-5 px-3 py-1"
                style={{
                  border: `1px solid ${NAVY}`,
                  color: NAVY,
                  borderRadius: "999px",
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                }}
              >
                Industries Served
              </span>

              <h1
                className="font-display uppercase mb-5 leading-tight"
                style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,38px)" }}
              >
                Serving Industries<br />Across Canada
              </h1>

              <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.7 }}>
                You receive technology solutions designed for your industry, not one size fits all systems.
              </p>
              <p className="font-sans mb-10" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.7 }}>
                Discover the industries supported and how these solutions apply to you.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                  style={{ background: VOLT, color: NAVY, borderRadius: "4px" }}
                >
                  Explore Our Services <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-colors hover:bg-navy/5"
                  style={{
                    background: "#ffffff",
                    color: NAVY,
                    border: `1px solid ${NAVY}`,
                    borderRadius: "4px",
                  }}
                >
                  Connect With Us Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>

            {/* Right: 2-col card grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {industries.map((ind, i) => (
                <FadeIn key={i} delay={i * 0.07}>
                  <div
                    className="p-6 h-full"
                    style={{
                      background: "#ffffff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "6px",
                    }}
                  >
                    <p
                      className="mb-3"
                      style={{ color: NAVY, fontSize: "15px", lineHeight: 1.3, fontWeight: 700, fontFamily: "var(--font-sans)" }}
                    >
                      {ind.title}
                    </p>
                    <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.60)", fontSize: "14px" }}>
                      {ind.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}

              {/* Volt highlight card */}
              <FadeIn delay={industries.length * 0.07}>
                <div
                  className="p-6 h-full flex flex-col"
                  style={{ background: VOLT, borderRadius: "6px" }}
                >
                  <p
                    className="mb-3"
                    style={{ color: NAVY, fontSize: "15px", lineHeight: 1.3, fontWeight: 700, fontFamily: "var(--font-sans)" }}
                  >
                    Fortified Technologies &amp; Other Industries
                  </p>
                  <p
                    className="font-sans text-sm leading-relaxed mb-6 flex-1"
                    style={{ color: "rgba(0,31,62,0.75)", fontSize: "14px" }}
                  >
                    Access security and connectivity solutions tailored to your unique operational needs, regardless of industry or environment.
                  </p>
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center justify-between px-4 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                    style={{ background: NAVY, color: "#ffffff", borderRadius: "4px" }}
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
