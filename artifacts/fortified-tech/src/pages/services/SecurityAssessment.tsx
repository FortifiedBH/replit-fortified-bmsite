import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, ShieldCheck, MapPin, Users, FileText } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What is CPTED?",
    a: "CPTED stands for Crime Prevention Through Environmental Design. It's a methodology that uses the physical design and layout of a space — lighting, landscaping, sightlines, and access design — to naturally reduce the opportunity for crime, rather than relying solely on technology.",
  },
  {
    q: "Who should get a security assessment?",
    a: "Any organization planning a new facility, undergoing a renovation, experiencing security incidents, or simply wanting to strengthen their existing posture should consider a professional assessment. It's also highly valuable before investing in new security technology.",
  },
  {
    q: "What does the assessment process involve?",
    a: "Our team conducts a thorough on-site evaluation covering lighting, landscaping, entry points, natural surveillance opportunities, and existing security technology. This is followed by a detailed written report with prioritized, specific recommendations.",
  },
  {
    q: "How long does an assessment take?",
    a: "Most assessments are completed in a single site visit, with the written report delivered within a few business days. Larger or more complex properties may require additional evaluation time, which we'll discuss upfront.",
  },
  {
    q: "Can Fortified implement the recommendations after the assessment?",
    a: "Yes. We offer end-to-end service — from assessment through to technology specification, procurement, installation, and ongoing support. You won't need to find a separate vendor to action the report's findings.",
  },
  {
    q: "Does a security assessment help with insurance or compliance?",
    a: "In many cases, yes. A documented assessment and the resulting improvements can support insurance applications, reduce premiums, and demonstrate due diligence for regulatory or compliance requirements.",
  },
  {
    q: "What types of properties benefit most?",
    a: "Commercial offices, retail environments, educational institutions, healthcare facilities, multi-family residential developments, and any public-facing property can all benefit significantly from a CPTED-based assessment.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: ClipboardList,
    title: "Assess Before You Invest",
    text: "Identify physical vulnerabilities in your environment before committing budget to any specific security technology or solution.",
  },
  {
    icon: ShieldCheck,
    title: "CPTED-Certified Methodology",
    text: "Our assessments apply Crime Prevention Through Environmental Design — the internationally recognized standard for proactive security.",
  },
  {
    icon: MapPin,
    title: "Every Inch of Your Site Covered",
    text: "From lighting and landscaping to entry points, sightlines, and camera placement — every physical element is thoroughly evaluated.",
  },
  {
    icon: Users,
    title: "Built for Collaboration",
    text: "We work directly with architects, property managers, and business owners to integrate recommendations seamlessly into your design plans.",
  },
  {
    icon: FileText,
    title: "Clear, Actionable Reports",
    text: "Every assessment delivers a written report with prioritized, specific recommendations your team can act on immediately.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/security-assessment-hero.webp";

const PROCESS_STEPS = [
  {
    title: "Comprehensive CPTED Site Evaluation & Risk Identification",
    text: "Our team conducts comprehensive evaluations, assessing lighting, landscaping, building access points, and natural surveillance opportunities to identify vulnerabilities and develop tailored recommendations. We collaborate closely with architects, property managers, and business owners, integrating security measures seamlessly into design plans.",
  },
  {
    title: "Design-Integrated Security Strategies & Actionable Guidance",
    text: "Our reports include detailed analyses and actionable steps, such as enhancing sightlines, improving lighting, strategically placing security cameras, and designing physical barriers to guide movement and discourage unauthorized access. By combining modern technology with smart design principles, we help businesses create safer environments that are also welcoming and functional. Our CPTED services are particularly valuable for commercial properties, educational institutions, public spaces, and residential developments, where safety and aesthetics must coexist harmoniously.",
  },
];

const WHY_CARDS = [
  { title: "Proactive Security Measures", text: "Prevent incidents before they occur." },
  { title: "Enhanced Property Safety", text: "Improve the safety and appeal of your facilities." },
  { title: "Regulatory Compliance", text: "Ensure compliance with safety and security standards." },
  { title: "Expert Guidance", text: "Benefit from our extensive experience in security design." },
];

const SOLUTIONS = [
  { title: "Comprehensive Site Evaluations", text: "Identify risks and security gaps." },
  { title: "Customized Recommendations", text: "Tailored strategies based on specific business needs." },
  { title: "Design Integration", text: "Collaborate with architects and planners to enhance safety." },
  { title: "Technology Solutions", text: "Suggest security technologies that align with CPTED strategies." },
  { title: "Actionable Reports", text: "Provide clear guidance on improving site security." },
];

export default function SecurityAssessment() {
  useSEO({
    title: "Security Assessment (CPTED) Calgary | Fortified Technologies",
    description: "Proactive security audits identifying design strategies to prevent crime and enhance safety.",
    canonical: "https://fortified-tech.com/services/security-assessment-cpted",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Security Assessment - CPTED"
        subtitle="Proactive security audits identifying design strategies to prevent crime and enhance safety."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Security Assessment (CPTED)" }]}
        heroImage={HERO}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Security Assessment</>}
        intro="The most effective security strategy begins before any technology is installed — here's how a CPTED assessment sets the right foundation."
        items={KEY_TAKEAWAYS}
      />

      <ServiceIntroSection
        heading="Crime Prevention Through Environmental Design"
        body="Our Security Assessment Services incorporate CPTED principles to help businesses design safer environments. Through strategic planning and design, we enhance security by addressing potential vulnerabilities and implementing effective prevention strategies."
        image={HERO}
        imageAlt="Security assessment"
        ctaText="Connect Us Now"
      />

      {/* Our Process */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Our Process
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Strategic Security Assessments Using CPTED Principles
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Our Security Assessment Services incorporate CPTED principles, offering businesses a strategic approach to enhancing safety through environmental design. Unlike traditional security measures that focus solely on reactive responses, our CPTED assessments provide proactive strategies that deter crime by influencing the design of physical spaces.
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
            <FadeIn delay={0.15} className="h-full">
              <div className="relative h-full" style={{ minHeight: "520px" }}>
                <img
                  src="/images/engineers-working-cpted.webp"
                  alt="Engineers working on security assessment"
                  className="w-full object-cover rounded-lg"
                  style={{ position: "absolute", inset: 0, height: "100%" }}
                  loading="lazy"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Why Choose Us
            </span>
            <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}>
              A Strong Foundation for<br />Reliable Security
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CARDS.map((card, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="p-6 h-full" style={{ background: STEEL, border: "1px solid rgba(0,0,0,0.07)", borderLeft: `4px solid ${NAVY}`, borderRadius: "6px" }}>
                  <p className="font-sans font-bold mb-3" style={{ color: NAVY, fontSize: "15px", lineHeight: 1.3 }}>{card.title}</p>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.62)" }}>{card.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <SolutionsSection
        heading="What You Receive From a CPTED Assessment"
        description="Our Security Assessment Services provide a clear path to safer, smarter spaces. Each assessment delivers actionable recommendations designed to reduce risk, improve compliance, and strengthen long-term security outcomes."
        solutions={SOLUTIONS}
        primaryCta={{ label: "Contact Us", href: "/contact-us" }}
        secondaryCta={{ label: "Connect Us Now", href: "/contact-us" }}
      />

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
            <FadeIn>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>Frequently Asked Questions</p>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}>
                Common Questions<br />About Security Assessment
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we most commonly hear from businesses considering a professional security assessment.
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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(/images/engineers-working-cpted.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.05 }}>
              <span style={{ color: "#ffffff" }}>Raise Security.<br />Simplify Management.<br /></span>
              <span style={{ color: VOLT }}>Today</span>
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto font-bold" style={{ color: "rgba(255,255,255,0.92)", fontSize: "18px", lineHeight: 1.55 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                Get In Touch <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
