import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

const industries = [
  {
    name: "Corporate Offices",
    slug: "corporate-offices",
    badge: "Industries",
    desc: "Improve workplace safety, simplify visitor flow, and strengthen connectivity so your teams stay productive and your standards stay consistent.",
    image: "/images/corporate-offices.jpg",
  },
  {
    name: "Healthcare Facilities",
    slug: "healthcare-facilities",
    badge: "Industries",
    desc: "Maintain a secure, compliant environment using connected video, access control, and air quality monitoring that supports patient care and protects staff and visitors.",
    image: "/images/mental-health-02.jpg",
  },
  {
    name: "Educational Institutions",
    slug: "educational-institutions",
    badge: "Industries",
    desc: "Create a safer, more connected campus with smart security tools like site-wide surveillance, emergency communication, and reliable network infrastructure.",
    image: "/images/education.jpg",
  },
  {
    name: "Retail & Commercial Spaces",
    slug: "retail-commercial-spaces",
    badge: "Industries",
    desc: "Protect your spaces, understand traffic patterns, and improve operations with integrated security and workplace management that helps you respond faster and run smoother.",
    image: "/images/retail-commercial.jpg",
  },
  {
    name: "Nonprofits & Community Organizations",
    slug: "nonprofits-community-organizations",
    badge: "Industries",
    desc: "Protect your people and spaces while using resources wisely. Affordable, scalable solutions help you stay secure without losing focus on your mission.",
    image: "/images/mental-health-01.jpg",
  },
];

export default function Industries() {
  useSEO({
    title: "Industries We Serve | Fortified Technologies",
    description: "Fortified Technologies delivers expert security and connectivity solutions across corporate offices, healthcare, education, retail, and nonprofits.",
  });

  return (
    <Layout>
      <PageHeader
        title="Industries We Serve"
        subtitle="Fortified Technologies provides tailored security and connectivity solutions for a wide range of industries. Our adaptable approach ensures that businesses of all sizes can benefit from advanced technology, robust security, and streamlined management through our Command Platform."
        breadcrumbs={[{ label: "Solutions" }, { label: "Industries" }]}
      />

      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-[1300px] mx-auto px-6">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-0 py-4">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <a
                  href={`#${ind.slug}`}
                  className="font-sans text-sm font-medium transition-colors hover:opacity-60 whitespace-nowrap"
                  style={{ color: NAVY }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(ind.slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  {ind.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="py-16" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-6 flex flex-col gap-10">
          {industries.map((ind, i) => {
            const imageRight = i % 2 !== 0;
            return (
              <FadeIn key={ind.name} delay={i * 0.06}>
                <div
                  id={ind.slug}
                  className={`grid lg:grid-cols-2 overflow-hidden${imageRight ? " lg:[direction:rtl]" : ""}`}
                  style={{
                    borderRadius: "8px",
                    border: "1px solid rgba(0,0,0,0.09)",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="relative min-h-[320px] lg:min-h-[400px] lg:[direction:ltr]"
                    style={{
                      backgroundImage: `url(${ind.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="absolute inset-0" style={{ background: "rgba(0,31,62,0.25)" }} />
                    <div className="absolute top-5 left-5">
                      <span
                        className="font-sans text-xs px-3 py-1"
                        style={{ background: VOLT, color: NAVY, borderRadius: "3px", fontWeight: 600 }}
                      >
                        {ind.badge}
                      </span>
                    </div>
                  </div>

                  <div
                    className="flex flex-col justify-center p-10 lg:p-14 lg:[direction:ltr]"
                    style={{ background: "#ffffff" }}
                  >
                    <h2
                      className="font-display uppercase mb-5 leading-tight"
                      style={{ color: NAVY, fontSize: "clamp(1.6rem,2.6vw,36px)" }}
                    >
                      {ind.name}
                    </h2>
                    <p
                      className="font-sans leading-relaxed mb-8"
                      style={{ color: "rgba(0,0,0,0.62)", fontSize: "16px" }}
                    >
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
            );
          })}
        </div>
      </section>

      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(/images/cta-bg.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-5"
              style={{ color: STEEL, fontSize: "clamp(1.6rem,3.2vw,44px)", lineHeight: 1.15 }}
            >
              Raise Security. Simplify Management.<br />Move Forward Today.
            </h2>
            <p
              className="font-sans mb-10 max-w-xl mx-auto"
              style={{ color: "rgba(244,245,241,0.75)", fontSize: "17px", lineHeight: 1.6 }}
            >
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-semibold text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "4px" }}
            >
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
