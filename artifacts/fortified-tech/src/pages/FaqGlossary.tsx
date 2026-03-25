import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const faqs = [
  { q: "What services does Fortified Technologies offer?", a: "Fortified Technologies specializes in technology optimization with rigorous testing across physical security, communications, and networking. Services include Video Surveillance, Access Control, Intercom Systems, Environmental Monitoring, Workplace/Guest Management, Structured Cabling, Networking, and Wireless Connectivity Solutions." },
  { q: "What industries do you serve?", a: "The company provides cutting-edge security and monitoring solutions for: Oil/Gas, Alternative Energy, Warehousing, Education, Non-Profits, Corporations, Automotive, Manufacturing, Property Management, and Construction sectors." },
  { q: "What areas do you operate in?", a: "Headquarters in Calgary, Alberta. Primary service team operates locally. Through partner integrators, coverage extends from Calgary, through Alberta, Western Canada and throughout all provinces, and finally into the United States." },
  { q: "Can your systems integrate with existing technology?", a: "Yes, systems integrate with a variety of back-end infrastructure for seamless transitions. Fortified advocates consolidating hardware/software into a single platform as the key success strategy." },
  { q: "Do you offer installation and support services?", a: "Yes. Our team handles everything from initial consultation and installation to ongoing maintenance and support." },
];

const glossary = [
  { term: "24/7 Monitoring", desc: "Continuous professional alarm system oversight ensuring incidents receive immediate response rather than being missed after-hours." },
  { term: "Access Control", desc: "System managing entry authorization using keycards, mobile credentials, and biometric scanners." },
  { term: "AI Surveillance", desc: "Security cameras that use artificial intelligence to automatically detect people, vehicles, and unusual activity in real time." },
  { term: "Cloud-Managed Video", desc: "Video systems managed through cloud platforms rather than on-site servers, eliminating NVRs." },
  { term: "CPTED", desc: "Crime Prevention Through Environmental Design: Security strategy that reduces crime through layout, visibility, access control, and design." },
];

export default function FaqGlossary() {
  useSEO({
    title: "FAQ & Glossary | Fortified Technologies",
    description: "Answers to common questions about security systems, connectivity, and smart building technology. Explore our glossary of industry terms.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Resources" }, { label: "FAQ & Glossary" }]} />

      {/* Hero */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              Resources
            </span>
            <h1
              className="font-display uppercase mb-5"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)", lineHeight: 1.05 }}
            >
              FAQ & Glossary
            </h1>
            <p className="font-sans max-w-2xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Clear answers for technology professionals seeking precise information about security and connectivity solutions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-4xl mx-auto px-4">
          <FadeIn>
            <h2
              className="font-display uppercase mb-10"
              style={{ color: NAVY, fontSize: "clamp(1.4rem,2.5vw,32px)", lineHeight: 1.1 }}
            >
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full mb-20">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} style={{ borderColor: "rgba(0,0,0,0.10)" }}>
                  <AccordionTrigger
                    className="font-sans text-sm text-left hover:no-underline"
                    style={{ color: NAVY, fontWeight: 600 }}
                  >
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>

          <FadeIn>
            <h2
              className="font-display uppercase mb-10"
              style={{ color: NAVY, fontSize: "clamp(1.4rem,2.5vw,32px)", lineHeight: 1.1 }}
            >
              Technology Glossary
            </h2>
            <div className="space-y-6">
              {glossary.map((item, i) => (
                <div
                  key={i}
                  className="py-5 px-6"
                  style={{
                    borderLeft: `3px solid ${VOLT}`,
                    background: STEEL,
                    borderRadius: "0 4px 4px 0",
                  }}
                >
                  <h3 className="font-display uppercase text-sm mb-2" style={{ color: NAVY, fontWeight: 700 }}>{item.term}</h3>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
