import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

const industries = [
  {
    name: "Corporate Offices",
    desc: "Improve workplace safety, simplify visitor flow, and strengthen connectivity so your teams stay productive and your standards stay consistent.",
    image: "/images/office-lifestyle.jpg",
  },
  {
    name: "Healthcare Facilities",
    desc: "Maintain a secure, compliant environment using connected video, access control, and air quality monitoring that supports patient care and protects staff and visitors.",
    image: "/images/engineers-working.jpg",
  },
  {
    name: "Educational Institutions",
    desc: "Create a safer, more connected campus with smart security tools like site-wide surveillance, emergency communication, and reliable network infrastructure.",
    image: "/images/cpted.jpg",
  },
  {
    name: "Retail & Commercial Spaces",
    desc: "Protect your spaces, understand traffic patterns, and improve operations with integrated security and workplace management that helps you respond faster and run smoother.",
    image: "/images/gallery-1.jpg",
  },
  {
    name: "Nonprofits & Community Organizations",
    desc: "Protect your people and spaces while using resources wisely. Affordable, scalable solutions help you stay secure without losing focus on your mission.",
    image: "/images/leadership.jpg",
  },
];

export default function Industries() {
  useSEO({
    title: "Industries We Serve | Fortified Technologies",
    description: "Fortified Technologies delivers expert security and connectivity solutions across corporate offices, healthcare, education, retail, and nonprofits.",
  });

  const [active, setActive] = useState(0);
  const ind = industries[active];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Industries" }]} />

      <section className="pt-14 pb-0" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-6">
          <FadeIn>
            <p className="font-sans text-base leading-relaxed mb-8" style={{ color: NAVY, maxWidth: 860 }}>
              Fortified Technologies provides tailored security and connectivity solutions for a wide range of industries. Our adaptable approach ensures that businesses of all sizes can benefit from advanced technology, robust security, and streamlined management through our Command Platform.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="flex flex-wrap gap-2 mb-8">
              {industries.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="font-sans text-sm px-4 py-2 transition-all"
                  style={{
                    background: active === i ? NAVY : "#ffffff",
                    color: active === i ? "#ffffff" : NAVY,
                    border: `1px solid ${active === i ? NAVY : "rgba(0,31,62,0.22)"}`,
                    borderRadius: "4px",
                    fontWeight: active === i ? 600 : 400,
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="pb-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-6">
          <FadeIn key={active}>
            <div
              className="grid lg:grid-cols-2 overflow-hidden"
              style={{ borderRadius: "8px", border: "1px solid rgba(0,0,0,0.09)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
            >
              <div
                className="relative min-h-[340px] lg:min-h-[440px]"
                style={{
                  backgroundImage: `url(${ind.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0" style={{ background: "rgba(0,31,62,0.30)" }} />
                <div className="absolute top-5 left-5">
                  <span
                    className="font-sans text-xs px-3 py-1"
                    style={{ background: VOLT, color: NAVY, borderRadius: "3px", fontWeight: 600 }}
                  >
                    Industries
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center p-10 lg:p-14" style={{ background: "#ffffff" }}>
                <h1
                  className="font-display uppercase mb-5 leading-tight"
                  style={{ color: NAVY, fontSize: "clamp(1.6rem,2.6vw,36px)" }}
                >
                  {ind.name}
                </h1>
                <p className="font-sans leading-relaxed mb-8" style={{ color: "rgba(0,0,0,0.62)", fontSize: "16px" }}>
                  {ind.desc}
                </p>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 self-start font-sans font-semibold text-sm px-5 py-2.5 transition-opacity hover:opacity-80"
                  style={{ background: NAVY, color: "#ffffff", borderRadius: "4px" }}
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-5"
              style={{ color: STEEL, fontSize: "clamp(1.6rem,3.2vw,44px)", lineHeight: 1.15 }}
            >
              Raise Security. Simplify Management.<br />Move Forward Today.
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.75)", fontSize: "17px", lineHeight: 1.6 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-semibold text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "4px" }}
            >
              Get In Touch <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
