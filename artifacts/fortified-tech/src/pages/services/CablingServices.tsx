import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/warehouse.jpg";

const PROCESS_STEPS = [
  {
    title: "End-to-End Cabling Solutions for Modern Environments",
    text: "We specialize in structured cabling, fiber optic installations, audio-visual cabling, and low-voltage wiring, delivering reliable and scalable solutions for businesses of all sizes. Our structured cabling solutions are designed to support high-speed data transfer, minimize network downtime, and simplify future upgrades.",
  },
  {
    title: "High-Performance, Standards-Compliant Installations",
    text: "We use high-quality materials, adhere to industry standards, and provide detailed documentation for every installation. This approach not only enhances the performance and reliability of communication systems but also supports long-term business growth by ensuring infrastructure adaptability. Whether setting up a new office, expanding a facility, or retrofitting an existing building, our team provides clean, professional installations with minimal disruption to daily operations.",
  },
];

const SOLUTIONS = [
  { title: "Data and Voice Cabling", text: "Cat6, Cat6a, fiber optics, and more." },
  { title: "Cable Management", text: "Neat and organized installations to prevent disruptions." },
  { title: "End-to-End Solutions", text: "From planning and installation to maintenance and upgrades." },
  { title: "Testing and Certification", text: "Ensure cables meet performance and safety standards." },
  { title: "Support for All Environments", text: "Offices, industrial spaces, retail, and more." },
];

export default function CablingServices() {
  useSEO({
    title: "Cabling Services | Fortified Technologies",
    description: "Professional structured low-voltage and fiber cabling.",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Cabling"
        subtitle="Professional structured low-voltage and fiber cabling."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Cabling Services" }]}
        heroImage={HERO}
      />

      <ServiceIntroSection
        heading="Structured Infrastructure Built for Performance and Growth"
        body="For 30 years, Fortified Technologies has specialized in providing exceptional cabling and infrastructure installation — clean, professional, scalable, and built to unmatched standards. Our cabling solutions are designed for both data and voice communication, ensuring your infrastructure is ready for future growth and technology advancements."
        image={HERO}
        imageAlt="Professional cabling installation"
        ctaText="Connect Us Now"
      />

      {/* Our Process */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Our Process
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Cabling Infrastructure Built for Performance and Growth
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Fortified Technologies' Cabling Services provide businesses with a strong foundation for their communication and IT infrastructure. Our team handles end-to-end cabling projects, from design and planning to installation and maintenance, ensuring that all voice, data, and video communication systems are connected efficiently.
              </p>
              <div className="flex flex-col gap-6">
                {PROCESS_STEPS.map((step, i) => (
                  <div key={i} className="pl-5" style={{ borderLeft: "3px solid rgba(0,31,62,0.15)" }}>
                    <p className="font-sans font-bold mb-2" style={{ color: NAVY, fontSize: "15px" }}>{step.title}</p>
                    <p className="font-sans" style={{ color: "rgba(0,0,0,0.65)", fontSize: "14px", lineHeight: 1.75 }}>{step.text}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <img src={HERO} alt="Cabling infrastructure" className="w-full h-auto object-cover rounded-lg" loading="lazy" />
            </FadeIn>
          </div>
        </div>
      </section>

      <SolutionsSection
        heading="Comprehensive Cabling Expertise"
        description="From structured data runs to full fiber builds, our cabling services cover every aspect of your infrastructure — delivered on time, on standard, and built to last."
        solutions={SOLUTIONS}
        primaryCta={{ label: "Build A Quote", href: "/contact-us" }}
        secondaryCta={{ label: "Connect Us Now", href: "/contact-us" }}
      />

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/warehouse.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.15 }}>
              <span style={{ color: "#ffffff" }}>Have a Cohesive and Well-Oiled<br />Machine </span>
              <span style={{ color: VOLT }}>All-Day Every-Day</span>
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", lineHeight: 1.7 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                Build A Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm" style={{ border: "1px solid rgba(255,255,255,0.35)", color: "#ffffff", borderRadius: "6px" }}>
                Book a Virtual Call
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
