import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const industries = [
  { title: "Oil and Gas Sector", desc: "Get support securing critical infrastructure, remote sites, and personnel with solutions designed for demanding environments." },
  { title: "Corporate Offices", desc: "Improve workplace safety, simplify visitor flow, and strengthen connectivity so your teams stay productive and your standards stay consistent." },
  { title: "Healthcare Facilities", desc: "Maintain a secure, compliant environment using connected video, access control, and air quality monitoring that supports patient care." },
  { title: "Educational Institutions", desc: "Create a safer, more connected campus with smart security tools like site-wide surveillance, emergency communication, and reliable network infrastructure." },
  { title: "Real Estate Development", desc: "Protect properties and manage access across growing developments with scalable systems that adapt as your projects expand." },
  { title: "Retail & Commercial Spaces", desc: "Protect your spaces, understand traffic patterns, and improve operations with integrated security and workplace management." },
  { title: "Non-Profit Organizations", desc: "Operate safely and efficiently while staying within budget, using flexible security solutions." },
  { title: "Distributed Organizations", desc: "Maintain visibility and control across multiple locations through centralized systems." },
  { title: "Nonprofits & Community", desc: "Protect your people and spaces while using resources wisely. Affordable, scalable solutions help you stay secure without losing focus on your mission." },
];

export default function Industries() {
  useSEO({
    title: "Industries We Serve | Fortified Technologies",
    description: "Fortified Technologies delivers expert security and connectivity solutions across oil & gas, education, healthcare, property management, construction, and more.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Industries" }]} />

      {/* Hero */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              Solutions
            </span>
            <h1
              className="font-display uppercase mb-5"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)", lineHeight: 1.05 }}
            >
              Industries We Serve
            </h1>
            <p className="font-sans max-w-2xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Fortified Technologies provides tailored security and connectivity solutions for a wide range of industries across Canada.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Industry cards */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  className="p-8 h-full flex flex-col"
                  style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "4px" }}
                >
                  <div
                    className="w-8 h-1 mb-5"
                    style={{ background: VOLT }}
                  />
                  <h3
                    className="font-display uppercase text-sm mb-3"
                    style={{ color: NAVY, fontWeight: 700 }}
                  >
                    {ind.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed flex-1 mb-6" style={{ color: "rgba(0,0,0,0.60)" }}>
                    {ind.desc}
                  </p>
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-1 font-sans text-xs font-medium transition-colors hover:opacity-70"
                    style={{ color: NAVY }}
                  >
                    Learn More <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: "rgb(244,245,241)", fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              Solutions Designed For Your Industry
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Discover how Fortified Technologies can meet the specific demands of your industry.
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
