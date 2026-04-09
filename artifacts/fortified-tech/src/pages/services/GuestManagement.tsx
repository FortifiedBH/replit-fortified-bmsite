import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check, UserCheck, SlidersHorizontal, Bell, Camera, MonitorSmartphone } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "Does the system require a front-desk attendant?",
    a: "No. The check-in process is fully self-guided. Hosts are notified automatically when their visitor arrives, and the system manages the visitor flow without requiring someone stationed at reception.",
  },
  {
    q: "What information is collected from visitors during check-in?",
    a: "You control the fields — common captures include name, company, host name, photo, and a signed NDA or safety acknowledgement. Every step is configurable to match your organization's policy.",
  },
  {
    q: "Can the system print visitor badges?",
    a: "Yes. Badge printing is supported for organizations that require visible identification for visitors on-site. Badges can be customized with your branding, visitor name, and host information.",
  },
  {
    q: "How does guest management integrate with access control?",
    a: "Visitor check-in can automatically trigger temporary access credentials, allowing pre-approved guests to enter specific areas without manual intervention — all traceable in the access log.",
  },
  {
    q: "Is visitor data stored securely?",
    a: "Yes. All visitor records are stored in a compliant, cloud-based system with configurable data retention policies, helping you meet privacy regulations and internal security requirements.",
  },
  {
    q: "Can it handle mailroom and package management as well?",
    a: "Yes. The platform includes mailroom and delivery tracking features to manage incoming packages efficiently — notifying recipients and maintaining a searchable delivery log.",
  },
  {
    q: "Can we use this across multiple office locations?",
    a: "Yes. The cloud-based platform supports multi-site deployments, with centralized reporting and a consistent visitor experience across all your locations — managed from a single dashboard.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: UserCheck,
    title: "Touchless, Digital Check-In",
    text: "Guests check in via QR code or mobile device, eliminating front-desk congestion and the errors of manual sign-in sheets.",
  },
  {
    icon: SlidersHorizontal,
    title: "Fully Customizable Visitor Flows",
    text: "Tailor the experience with photo capture, badge printing, NDA signing, and security screening steps that match your policy.",
  },
  {
    icon: Bell,
    title: "Instant Host Notifications",
    text: "Employees are automatically alerted the moment their visitor arrives, ensuring a seamless and professional welcome every time.",
  },
  {
    icon: Camera,
    title: "Integrated with Access & Video",
    text: "Visitor data connects to surveillance cameras and access control for complete visibility into who is on-site and when.",
  },
  {
    icon: MonitorSmartphone,
    title: "Cloud-Managed From Anywhere",
    text: "Oversee visitor logs, delivery tracking, and permissions from any device — across all your locations — in one dashboard.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/corporate-offices-scaled.webp";

const FEATURES = [
  { bold: "Touchless Check-In", text: "Guests check in via QR codes or mobile devices, reducing congestion and manual entry." },
  { bold: "Customizable Visitor Experience", text: "Tailor check-in flows with photo capture, badge printing, and security screening." },
  { bold: "Automatic Host Alerts", text: "Employees receive instant notifications when their guests arrive, ensuring a smooth welcome." },
  { bold: "Seamless Security Integration", text: "Our solution works with video surveillance and access control, providing real-time visibility into visitor activity." },
  { bold: "Cloud-Based Management", text: "Oversee visitor logs, security events, and permissions from anywhere." },
];

export default function GuestManagement() {
  useSEO({
    title: "Guest & Visitor Management Calgary | Fortified Technologies",
    description: "Streamline guest check-in, mailroom operations, and visitor management for Calgary workplaces. Secure, cloud-managed, and integrated with your access control.",
    canonical: "https://fortified-tech.com/services/guest-management-workplace-solutions",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Workplace: Guest and Mailroom Management"
        subtitle="State of the art communication and remote door control for doors, gates, and garage doors."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Guest Management & Workplace Solutions" }]}
        heroImage={HERO}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Guest Management</>}
        intro="A modern visitor experience should be smooth, secure, and effortless — here's how intelligent guest management makes that happen."
        items={KEY_TAKEAWAYS}
      />

      <ServiceIntroSection
        heading="Intelligent Workplace Experiences, Designed for Security and Efficiency"
        body="At Fortified Technologies, we help businesses create a secure, efficient, and modern visitor experience with intelligent guest management system. From touchless check-ins to automated security screenings, simplify the process of welcoming visitors while maintaining a safe and organized workplace."
        image="/images/guest-management.webp"
        imageAlt="Guest management system"
        ctaText="Connect Us Now"
      />

      {/* A Smarter Way to Manage Visitors */}
      <section style={{ background: "#ffffff" }}>
        {/* Split: navy left + image right */}
        <div className="grid lg:grid-cols-2" style={{ minHeight: "400px" }}>
          <div className="flex flex-col justify-center px-10 py-16 lg:px-16" style={{ background: NAVY }}>
            <FadeIn>
              <span className="inline-block font-sans text-[11px] mb-5 px-2.5 py-1" style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-5" style={{ color: "#ffffff", fontSize: "clamp(1.6rem,2.6vw,38px)", lineHeight: 1.1 }}>
                A Smarter Way to Manage Visitors
              </h2>
              <p className="font-sans" style={{ color: "rgba(255,255,255,0.72)", fontSize: "15px", lineHeight: 1.8 }}>
                Integrate visitor check-in, security, and access control into a single cloud-based platform, making it effortless to track and manage visitors. With real-time notifications and automated workflows, businesses can focus on hospitality while maintaining security and compliance.
              </p>
            </FadeIn>
          </div>
          <div
            style={{
              backgroundImage: `url(/images/corporate-offices.webp)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "360px",
            }}
          />
        </div>

        {/* Feature cards */}
        <div className="max-w-[1300px] mx-auto px-4 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div
                  className="p-6 h-full flex flex-col gap-2"
                  style={{ background: STEEL, borderRadius: "6px", borderLeft: `4px solid ${VOLT}` }}
                >
                  <p className="font-sans font-bold text-sm" style={{ color: NAVY }}>{f.bold}</p>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>{f.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Enhancing Workplace */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <h2 className="font-display uppercase mb-4" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Enhancing Workplace Security &amp; Efficiency
            </h2>
            <p className="font-sans mx-auto" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "620px" }}>
              Advanced guest management does more than just track visitors—it improves workplace organization, security, and compliance.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Operational Benefits card */}
            <FadeIn>
              <div className="overflow-hidden" style={{ background: "#ffffff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.07)" }}>
                <img
                  src="/images/office-lifestyle.webp"
                  alt="Operational benefits of guest management"
                  className="w-full object-cover"
                  style={{ height: "260px", display: "block" }}
                />
                <div className="p-8">
                  <h3 className="font-display uppercase font-bold text-sm mb-5" style={{ color: NAVY, letterSpacing: "0.05em" }}>
                    Operational Benefits
                  </h3>
                  <ul className="flex flex-col gap-3.5">
                    {[
                      { b: "Automated Check-In & Notifications", t: "Streamline reception tasks with self-service check-in and instant guest alerts." },
                      { b: "Multi-Site Visitor Management", t: "Oversee guest activity across multiple locations with a unified dashboard." },
                      { b: "Integrated Security & Access Control", t: "Ensure only authorized visitors enter restricted areas." },
                      { b: "Simplify Pre-Requisite Documentation", t: "Provide NDAs, health questionnaires and other custom documents to be read and agreed to through the sign in process." },
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="mt-1 flex-shrink-0 w-3.5 h-3.5 flex items-center justify-center rounded-sm" style={{ background: VOLT }}>
                          <Check className="w-2 h-2" style={{ color: NAVY }} />
                        </span>
                        <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.65 }}>
                          <strong style={{ color: NAVY }}>{item.b} –</strong> {item.t}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>

            {/* Workplace Safety card */}
            <FadeIn delay={0.1}>
              <div className="overflow-hidden" style={{ background: "#ffffff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.07)" }}>
                <img
                  src="/images/office-lifestyle-connectivity.webp"
                  alt="Workplace safety and compliance"
                  className="w-full object-cover"
                  style={{ height: "260px", display: "block" }}
                />
                <div className="p-8">
                  <h3 className="font-display uppercase font-bold text-sm mb-5" style={{ color: NAVY, letterSpacing: "0.05em" }}>
                    Workplace Safety &amp; Compliance
                  </h3>
                  <ul className="flex flex-col gap-3.5 mb-8">
                    {[
                      { b: "Emergency Lockdown & Alerts", t: "Instantly restrict access in case of security threats." },
                      { b: "Health & Safety Monitoring", t: "Track occupancy limits and visitor compliance." },
                      { b: "Incident Documentation", t: "Maintain detailed visitor logs for audits and security reviews." },
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="mt-1 flex-shrink-0 w-3.5 h-3.5 flex items-center justify-center rounded-sm" style={{ background: VOLT }}>
                          <Check className="w-2 h-2" style={{ color: NAVY }} />
                        </span>
                        <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.65 }}>
                          <strong style={{ color: NAVY }}>{item.b} –</strong> {item.t}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-6" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                    <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                      Build A Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Package Management */}
          <FadeIn>
            <div className="p-8 rounded-lg" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)" }}>
              <h3 className="font-display uppercase font-bold mb-4" style={{ color: NAVY, fontSize: "16px" }}>Simplified Package Management</h3>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "700px" }}>
                In addition to smart guest management, businesses can improve their mailroom efficiency with automated package tracking systems. Mailroom management makes it easy to manage deliveries, track shipments, and prevent lost packages.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { b: "Instant Package Scanning", t: "Match deliveries to recipients automatically by scanning parcel labels." },
                  { b: "Automated Notifications", t: "Employees receive alerts when packages arrive, ensuring timely pickups." },
                  { b: "Photo Validation & Label Printing", t: "Capture package images for easy identification." },
                  { b: "Seamless Security Integration", t: "Link package tracking with video surveillance to monitor deliveries." },
                  { b: "Cloud-Based Dashboard", t: "View incoming shipments across multiple locations from a single system." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-start p-4" style={{ background: STEEL, borderRadius: "6px", borderLeft: `3px solid ${VOLT}` }}>
                    <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.65 }}>
                      <strong style={{ color: NAVY }}>{item.b} –</strong> {item.t}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
            <FadeIn>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>Frequently Asked Questions</p>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}>
                Common Questions<br />About Guest Management
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we most often hear from businesses looking to modernize their visitor experience.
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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/corporate-offices-scaled.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.15 }}>
              <span style={{ color: "#ffffff" }}>Start Your Journey<br />With Us </span>
              <span style={{ color: VOLT }}>Today</span>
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
