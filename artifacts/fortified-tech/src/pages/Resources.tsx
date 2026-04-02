import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { BookOpen, HelpCircle, Users, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";

const resources = [
  {
    icon: Users,
    title: "Insights About Us",
    desc: "Learn the story behind Fortified Technologies and our commitment to innovation.",
    cta: "Learn More",
    to: "/resources/about-us",
  },
  {
    icon: BookOpen,
    title: "Blog",
    desc: "Latest insights on security and connectivity trends.",
    cta: "Read Now",
    to: "/blog",
  },
  {
    icon: HelpCircle,
    title: "FAQ and Glossary",
    desc: "Quick answers to complex technology questions.",
    cta: "Explore Now",
    to: "/resources/faq-glossary",
  },
];

export default function Resources() {
  useSEO({
    title: "Resources | Fortified Technologies",
    description: "Access guides, FAQs, and expert resources on security, connectivity, and smart building technology from Fortified Technologies.",
  });

  return (
    <Layout>
      <PageHeader
        title="Resources"
        subtitle="Delivering confidence, security, and reliability where it matters most."
        breadcrumbs={[{ label: "Resources" }]}
      />

      {/* Discover section */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Discover Our Resources
            </span>
            <h2 className="font-display uppercase mb-3" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Your Knowledge Hub
            </h2>
            <p className="font-sans" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.7 }}>
              Navigate through our comprehensive technology resources
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link
                  to={r.to}
                  className="group flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "4px", overflow: "hidden" }}
                >
                  <div className="p-8 text-center flex flex-col flex-1">
                    <div className="mx-auto w-14 h-14 flex items-center justify-center mb-6 transition-colors group-hover:bg-[#E0F479]" style={{ background: NAVY, borderRadius: "4px" }}>
                      <r.icon className="w-6 h-6 transition-colors group-hover:text-[#001F3E]" style={{ color: VOLT }} />
                    </div>
                    <h3 className="font-display uppercase text-base mb-4 transition-colors" style={{ color: NAVY, fontWeight: 700 }}>
                      {r.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed flex-1 mb-8" style={{ color: "rgba(0,0,0,0.60)" }}>{r.desc}</p>
                    <span className="inline-flex items-center justify-center gap-1 font-sans text-xs font-medium" style={{ color: NAVY }}>
                      {r.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Featured
            </span>
            <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Latest Insights From Our Experts
            </h2>
            <p className="font-sans mt-3" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.75, maxWidth: "700px" }}>
              Dive deep into our most recent thought leadership article exploring cutting-edge security technologies and integration strategies.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="p-8 flex flex-col md:flex-row gap-8 items-center" style={{ background: STEEL, border: "1px solid rgba(0,0,0,0.07)", borderRadius: "8px" }}>
              <img src={BRAND_ICON} alt="Fortified Technologies" className="w-20 h-20 flex-shrink-0 object-contain" loading="lazy" />
              <div>
                <span className="inline-block font-sans text-xs mb-3 px-2 py-0.5" style={{ background: VOLT, color: NAVY, borderRadius: "3px", fontWeight: 600 }}>
                  Infrastructure
                </span>
                <h3 className="font-display uppercase mb-3" style={{ color: NAVY, fontSize: "clamp(1.1rem,2vw,22px)", lineHeight: 1.15 }}>
                  The Future of Cloud-Based Security Systems
                </h3>
                <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.65)", fontSize: "14px", lineHeight: 1.75 }}>
                  Exploring how modern organizations are transforming their security infrastructure.
                </p>
                <Link to="/blog/the-future-of-cloud-based-security-systems" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                  Read Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Get in Touch CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(https://fortified-tech.com/wp-content/uploads/2025/11/250813_Interior_Lobby_Command_Devices_Print_Main0024.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-4" style={{ color: STEEL, fontSize: "clamp(1.6rem,3vw,40px)", lineHeight: 1.15 }}>
              Get in Touch With Us
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.75)", fontSize: "17px", lineHeight: 1.6 }}>
              Transforming technology, empowering businesses, securing futures. We are Fortified. Built for what's next.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/services" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                Our Services <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm" style={{ border: "1px solid rgba(255,255,255,0.35)", color: "#ffffff", borderRadius: "6px" }}>
                Build Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
