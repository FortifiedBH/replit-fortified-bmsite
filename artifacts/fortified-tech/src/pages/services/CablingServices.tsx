import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Network, ShieldCheck, TrendingUp, CheckCircle, Wrench } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What types of cabling does Fortified install?",
    a: "We install Cat5e, Cat6, Cat6A, fiber optic, and coaxial cabling for data, voice, video, security systems, and AV infrastructure — designed to handle your current and future needs.",
  },
  {
    q: "Do you work on new construction and retrofit projects?",
    a: "Yes, both. We work with architects and contractors on new builds, and retrofit existing spaces with minimal disruption to your ongoing operations. Our team plans around your schedule.",
  },
  {
    q: "How do you ensure the cabling is future-proof?",
    a: "We design infrastructure to support higher bandwidth standards than currently required, so you won't need to re-run cable when your technology evolves. Good cabling should last decades.",
  },
  {
    q: "Is the work tested and certified?",
    a: "Yes. Every cabling installation is tested and certified to industry standards using professional testing equipment. You receive full documentation and test results as part of the project handoff.",
  },
  {
    q: "How disruptive is a cabling installation to our operations?",
    a: "We plan all work to minimize disruption — scheduling in off-hours for critical areas, maintaining clean work sites, and communicating clearly throughout the project. Most clients experience minimal interruption.",
  },
  {
    q: "Does Fortified handle the full project, or just the installation?",
    a: "Fortified manages the entire scope: site survey, infrastructure design, hardware procurement, installation, testing, certification, and full documentation. You have one point of contact from start to finish.",
  },
  {
    q: "What warranty do you provide on cabling work?",
    a: "We stand behind all workmanship with a warranty, and the materials used carry manufacturer warranties. Specific terms are outlined clearly in your project agreement before work begins.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: Network,
    title: "The Foundation of Every System",
    text: "Every camera, access point, sensor, and reader depends on reliable structured cabling beneath it to perform at its best.",
  },
  {
    icon: ShieldCheck,
    title: "Built to Last",
    text: "Premium-grade materials and expert installation minimize downtime, connection failures, and the expense of future re-runs.",
  },
  {
    icon: TrendingUp,
    title: "Future-Proof by Design",
    text: "Cabling infrastructure is planned from day one with future bandwidth demands and technology upgrades firmly in mind.",
  },
  {
    icon: CheckCircle,
    title: "Clean, Code-Compliant Work",
    text: "Every installation meets industry standards — with tidy cable management, professional labelling, and documentation you can rely on.",
  },
  {
    icon: Wrench,
    title: "Full-Scope Project Management",
    text: "From planning and trenching to termination and certification testing, Fortified handles the entire cabling project.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/warehouse.webp";

const WHY_CARDS = [
  {
    title: "Reliability",
    text: "High-quality cabling minimizes downtime and connectivity issues.",
  },
  {
    title: "Scalability",
    text: "Easily adapt to new technologies and increased bandwidth needs.",
  },
  {
    title: "Cost Efficiency",
    text: "Durable installations reduce the need for frequent replacements.",
  },
  {
    title: "Professional Installation",
    text: "Experienced technicians provide clean and compliant setups.",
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
    title: "Structured Cabling Services Calgary | Fortified Technologies",
    description: "Expert low-voltage structured cabling, fiber optics, and cable management for Calgary offices, industrial spaces, and retail environments. Tested and certified.",
    canonical: "https://fortified-tech.com/services/cabling-services",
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

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Cabling Services</>}
        intro="Structured cabling is the invisible backbone every modern system relies on — here's what separates a job done right from one done over."
        items={KEY_TAKEAWAYS}
      />

      <ServiceIntroSection
        heading="Structured Infrastructure Built for Performance and Growth"
        body="For 30 years, Fortified Technologies has specialized in providing exceptional cabling and infrastructure installation — clean, professional, scalable, and built to unmatched standards. Our cabling solutions are designed for both data and voice communication, ensuring your infrastructure is ready for future growth and technology advancements."
        image={HERO}
        imageAlt="Professional cabling installation"
        ctaText="Connect Us Now"
      />

      {/* Why Choose Us */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Why Choose Us
              </span>
              <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,42px)", lineHeight: 1.1 }}>
                A Strong Foundation for<br />Reliable Connectivity
              </h2>
            </div>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CARDS.map((card, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="h-full p-6" style={{ background: STEEL, borderRadius: "6px", borderLeft: "3px solid rgba(0,31,62,0.18)" }}>
                  <p className="font-sans font-bold mb-3" style={{ color: NAVY, fontSize: "15px" }}>{card.title}</p>
                  <p className="font-sans" style={{ color: "rgba(0,0,0,0.65)", fontSize: "14px", lineHeight: 1.75 }}>{card.text}</p>
                </div>
              </FadeIn>
            ))}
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

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
            <FadeIn>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>Frequently Asked Questions</p>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}>
                Common Questions<br />About Cabling Services
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we hear most often from businesses planning a cabling project for the first time.
              </p>
              <Link to="/resources/faq-glossary" className="inline-flex items-center gap-2 font-sans font-medium text-sm transition-colors" style={{ color: NAVY }}>
                View full FAQ & Glossary <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} style={{ borderColor: "rgba(0,31,62,0.12)" }}>
                    <AccordionTrigger className="text-left text-base normal-case tracking-normal font-semibold font-sans py-5 hover:no-underline" style={{ color: NAVY }}>
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm pb-5" style={{ color: "rgba(0,0,0,0.65)" }}>
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/warehouse.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
