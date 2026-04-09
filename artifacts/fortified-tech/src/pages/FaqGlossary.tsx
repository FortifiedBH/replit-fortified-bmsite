import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useJsonLd } from "@/hooks/useJsonLd";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

const faqs = [
  {
    q: "What services does Fortified Technologies offer?",
    a: "Fortified Technologies specializes in technology optimization. Our team takes pride in rigorously testing and learning the best solutions in the physical security, communications, and networking sector so that your business does not have to. We offer in depth consultation and professional integration for Video Surveillance, Access Control, Intercom Systems, Environmental and Air Quality Monitoring, Workplace and Guest Management, Structured Cabling, Networking, and Wireless Connectivity Solutions.",
  },
  {
    q: "What industries do you serve?",
    a: "We provide cutting edge security and monitoring solutions for: Oil and Gas, Alternative Energy, Warehousing, Transportation & Logistics, Education (K-12 and Higher Ed), Non-Profit Organizations, Multi-Location Corporations, Automotive, Manufacturing, Property Management and Real Estate Development, and Construction.",
  },
  {
    q: "What areas do you operate in?",
    a: "Our company headquarters is situated in Calgary, Alberta. While our primary team is always to have a dedicated team of Fortified technicians ready to install, we recognize that agility can be pivotal in successfully implementing a cutting edge security solution. Through our technician team and a list of hand-selected partner integrators, our reach extends from Calgary, through Alberta, Western Canada and throughout all provinces, and finally into the United States. Have a unique situation? We are happy to help and likely have the network to accommodate beyond this too!",
  },
  {
    q: "Can your systems integrate with existing technology?",
    a: "The best solutions start from the ground up. We integrate with a variety of back-end infrastructure to make a shift to a new security solution as seamless as possible. That being said, we have put countless hours into vetting and understanding the best solutions on the market to date, and we believe that while solutions can be completed in phases, implementing a technology strategy that results in the consolidation of hardware and software into a single platform is the key to success.",
  },
  {
    q: "Do you offer installation and support services?",
    a: "Absolutely! Our team handles everything from initial consultation and installation to ongoing maintenance and support.",
  },
];

const glossary = [
  { term: "24/7 Monitoring", def: "Continuous professional monitoring of alarm systems.", why: "Ensures incidents are acted on immediately, not missed after hours." },
  { term: "Access Control", def: "A system that manages and restricts who can enter specific areas of a building, using technologies like keycards, mobile credentials, and biometric scanners.", why: null },
  { term: "Access Control System (ACS)", def: "Technology that controls who can enter doors, rooms, or facilities using credentials.", why: "Prevents unauthorized access and creates accountability." },
  { term: "AI Surveillance", def: "Security cameras that use artificial intelligence to automatically detect people, vehicles, and unusual activity in real time.", why: "Reduces theft, speeds investigations, and enables proactive security instead of reactive monitoring." },
  { term: "Anti-Tailgating", def: "Security measures designed to prevent unauthorized individuals from following someone through a secured door.", why: "Stops one of the most common physical security breaches." },
  { term: "Audit-Ready Installation", def: "Infrastructure installed to meet inspection, insurance, and compliance standards.", why: "Reduces risk, liability, and future remediation costs." },
  { term: "Biometric Authentication", def: "Security process that uses biological characteristics (e.g., fingerprints, facial recognition) to verify identity.", why: null },
  { term: "Cloud-Managed Video", def: "Video security systems managed through a cloud platform instead of on-site servers.", why: "Eliminates NVRs, simplifies scaling, and allows centralized management across locations." },
  { term: "Command Platform", def: "A cloud-based interface provided by Fortified Technologies that allows businesses to manage their security and workplace systems in real-time.", why: null },
  { term: "Computer Vision", def: "A branch of AI that enables cameras to interpret and understand visual information like people, vehicles, and motion.", why: "Makes video searchable, actionable, and operationally useful." },
  { term: "CPTED (Crime Prevention Through Environmental Design)", def: "A security strategy that reduces crime through layout, visibility, access control, and design.", why: "Prevents incidents before technology ever needs to intervene." },
  { term: "Credential", def: "A badge, key fob, or mobile device used to authenticate a user.", why: "Determines who can access what, and when." },
  { term: "Environmental Sensors", def: "Devices that monitor temperature, air quality, water leaks, or humidity.", why: "Protects assets, prevents damage, and reduces downtime." },
  { term: "Future-Proofing", def: "Designing systems that can scale and adapt without full replacement.", why: "Protects long-term investment and supports growth." },
  { term: "Hybrid-Cloud Architecture", def: "A system design that processes data locally on devices while using the cloud for analytics and management.", why: "Improves reliability, reduces bandwidth use, and increases cybersecurity." },
  { term: "HVAC Integration", def: "Connecting air quality systems with heating, ventilation, and air conditioning systems for automated control.", why: null },
  { term: "Intrusion Detection", def: "Sensors that detect unauthorized entry through doors, windows, or restricted areas.", why: "Provides immediate alerts when security is compromised." },
  { term: "Layer 1 Infrastructure", def: "The physical foundation of all technology systems, including cabling, fiber, racks, and pathways.", why: "Poor infrastructure causes failures regardless of how good the technology is." },
  { term: "LTE Connectivity", def: "A wireless communication standard used for fast and reliable internet connections, often used as a backup to prevent service disruptions.", why: null },
  { term: "Mobile Access Control", def: "Using smartphones instead of physical cards for door access.", why: "Reduces lost cards and simplifies user management." },
  { term: "Multi-Factor Authentication (MFA)", def: "An additional layer of security requiring multiple forms of verification to access systems.", why: null },
  { term: "Network Segmentation", def: "Separating security traffic from business traffic on a network.", why: "Improves performance and reduces cyber risk." },
  { term: "Power over Ethernet (PoE)", def: "Technology that delivers power and data through a single Ethernet cable.", why: "Simplifies installations and improves reliability." },
  { term: "Proactive Alerts", def: "Automated notifications triggered when defined security events occur.", why: "Allows teams to respond immediately instead of discovering incidents after the fact." },
  { term: "Quality of Service (QoS)", def: "Network rules that prioritize critical traffic like cameras and voice systems.", why: "Prevents lag, dropped video, and poor call quality." },
  { term: "Risk Mitigation", def: "The process of reducing theft, liability, and operational exposure through layered security.", why: "Lowers insurance claims and protects people and assets." },
  { term: "Role-Based Access Control (RBAC)", def: "Access permissions assigned based on job role rather than individuals.", why: "Improves security hygiene and simplifies onboarding and offboarding." },
  { term: "Structured Cabling", def: "Standardized cabling systems designed for long-term performance and scalability.", why: "Supports growth without costly rework." },
  { term: "Uptime", def: "The amount of time systems are fully operational.", why: "Downtime equals lost visibility, security risk, and operational disruption." },
];

export default function FaqGlossary() {
  useSEO({
    title: "Security Systems FAQ & Glossary | Fortified Technologies",
    description: "Answers to common questions about security systems, connectivity, and smart building technology. Explore our glossary of industry terms.",
    canonical: "https://fortified-tech.com/resources/faq-glossary",
  });

  useJsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": a,
      },
    })),
  });

  return (
    <Layout>
      <PageHeader
        title="FAQ & Glossary"
        subtitle="Clear answers for technology professionals seeking precise information about security and connectivity solutions."
        breadcrumbs={[{ label: "Resources" }, { label: "FAQ & Glossary" }]}
      />

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-start mb-20">
            <FadeIn>
              <span className="inline-flex w-fit self-start font-sans text-[11px] mb-4 px-2.5 py-1" style={{ background: "#F1F1F1", color: "rgba(0,31,62,0.68)", borderRadius: "3px" }}>FAQ</span>
              <h2 className="font-display uppercase mb-4" style={{ color: NAVY, fontSize: "clamp(1.4rem,2.5vw,32px)", lineHeight: 1.1 }}>
                Frequently Asked Questions
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.7 }}>
                If you have any questions, feel free to contact us or schedule a free consultation with our team.
              </p>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>

            <FadeIn delay={0.1}>
              <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} style={{ borderColor: "rgba(0,0,0,0.10)" }}>
                    <AccordionTrigger className="font-sans text-sm text-left hover:no-underline" style={{ color: NAVY, fontWeight: 600 }}>
                      {i + 1}. {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>

          <FadeIn>
            <span className="inline-flex w-fit self-start font-sans text-[11px] mb-4 px-2.5 py-1" style={{ background: "#F1F1F1", color: "rgba(0,31,62,0.68)", borderRadius: "3px" }}>Glossary</span>
            <h2 className="font-display uppercase mb-10" style={{ color: NAVY, fontSize: "clamp(1.4rem,2.5vw,32px)", lineHeight: 1.1 }}>
              Technology Glossary
            </h2>
            <div className="grid lg:grid-cols-[1fr_260px] gap-10 items-start">
              {/* Entries */}
              <div className="space-y-4">
                {glossary.map((item, i) => (
                  <div key={i} id={`glossary-${i}`} className="py-5 px-6" style={{ borderLeft: `3px solid ${VOLT}`, background: STEEL, borderRadius: "0 4px 4px 0" }}>
                    <h3 className="font-sans font-bold text-sm mb-2" style={{ color: NAVY }}>
                      {item.term}:
                    </h3>
                    <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>{item.def}</p>
                    {item.why && (
                      <p className="font-sans text-xs mt-2" style={{ color: "rgba(0,31,62,0.65)", fontStyle: "italic" }}>
                        Why it matters: {item.why}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Sticky index sidebar */}
              <div className="sticky top-24">
                <div className="rounded-sm overflow-hidden" style={{ border: "1px solid rgba(0,31,62,0.12)" }}>
                  <div className="px-5 py-4" style={{ backgroundColor: NAVY }}>
                    <p className="font-display uppercase font-bold text-sm tracking-widest" style={{ color: VOLT }}>Glossary</p>
                  </div>
                  <ol className="py-3 px-5 space-y-1" style={{ backgroundColor: "#ffffff" }}>
                    {glossary.map((item, i) => (
                      <li key={i}>
                        <a
                          href={`#glossary-${i}`}
                          className="font-sans text-xs leading-relaxed transition-colors hover:text-[#001F3E]"
                          style={{ color: "rgba(0,0,0,0.55)" }}
                        >
                          {i + 1}.&nbsp; {item.term}:
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
