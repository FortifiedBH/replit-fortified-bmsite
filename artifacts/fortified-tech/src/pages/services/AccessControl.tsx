import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check, KeyRound, Camera, Eye, Building2, Wrench } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What types of doors and access points can be controlled?",
    a: "Physical doors, gates, turnstiles, elevators, garage doors, and server rooms — any access point with compatible hardware. Fortified will specify the right hardware for your environment during the initial consultation.",
  },
  {
    q: "Can I manage access control remotely?",
    a: "Yes. The cloud-based platform lets you add or remove credentials, lock or unlock doors, and review access events from any device, anywhere — no VPN or on-site hardware required.",
  },
  {
    q: "Does access control integrate with video surveillance?",
    a: "Yes. Access events automatically link to camera footage so you can see exactly who entered, when, and what they did — providing a clear visual record for every entry and exit.",
  },
  {
    q: "What happens if the internet goes down?",
    a: "Most hardware operates locally during an outage, maintaining door functionality without interruption. Access logs sync automatically once connectivity is restored.",
  },
  {
    q: "What credentials are supported?",
    a: "Mobile credentials (phone-based), keycards, PIN codes, biometrics, and multi-factor combinations are all supported depending on the hardware. Fortified will recommend the right mix for your security requirements.",
  },
  {
    q: "Can I manage multiple sites from one dashboard?",
    a: "Yes. The platform includes site and subsite management so you can oversee thousands of doors and credentials across any number of locations — all from a single interface.",
  },
  {
    q: "How does Fortified handle the installation?",
    a: "We manage the full project: consultation, hardware specification, installation, configuration, testing, staff training, and ongoing support. You don't have to coordinate multiple vendors — Fortified handles everything.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: KeyRound,
    title: "Granular Control Over Every Door",
    text: "Define exactly who can access what, when, and from where — with role-based permissions, time schedules, and instant credential management.",
  },
  {
    icon: Camera,
    title: "Linked to Your Video System",
    text: "Access events connect directly to camera footage, giving you a clear visual record of every entry and exit across your facility.",
  },
  {
    icon: Eye,
    title: "AI-Powered Security Insights",
    text: "Automatically detect tailgating, unauthorized access attempts, and occupancy trends using built-in computer vision analytics.",
  },
  {
    icon: Building2,
    title: "Scales Across All Your Sites",
    text: "Manage thousands of doors and credentials across one or hundreds of locations from a single, unified cloud dashboard.",
  },
  {
    icon: Wrench,
    title: "Expert Setup by Fortified",
    text: "We design, configure, and support your access control system end-to-end — from initial consultation to ongoing optimization.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

const BENEFITS = [
  {
    title: "Cloud-Based Management",
    text: "No on-premise servers required. Cloud-native platforms allow for remote access control from any device, anywhere.",
  },
  {
    title: "Seamless Integration with Security Cameras",
    text: "Link access control with video surveillance, providing real-time visibility into entry events.",
  },
  {
    title: "AI-Powered Insights",
    text: "Detect tailgating, unauthorized access, and occupancy trends with computer vision analytics.",
  },
  {
    title: "Scalability for Multi-Site Businesses",
    text: "Manage and deploy thousands of doors and credentials across multiple locations from a single dashboard.",
  },
  {
    title: "Automatic Updates & Low Maintenance",
    text: "Stay up to date with the latest security enhancements—without the hassle of manual updates or downtime.",
  },
  {
    title: "Forget The Keys",
    text: "Easily scale and tailor your workforce without worrying about who has keys or whether your assets are being accessed without authorization.",
  },
];

const SOLUTIONS = [
  {
    title: "Door Controllers",
    text: "1-door, 4-door, and 16-door controllers provide secure, cloud-connected access control for anywhere from small offices to large enterprise campuses.",
  },
  {
    title: "Smart Door Readers",
    text: "Verkada's AD34 door readers support keycards, mobile credentials, and PIN-based access. The AD64 adds keycode + card 2-factor authentication and guest codes.",
  },
  {
    title: "Access Control Apps",
    text: "Our Access Control solutions provide users with an app to utilize mobile devices via Bluetooth and optional NFC, making physical keycards a thing of the past.",
  },
  {
    title: "Wireless Locks",
    text: "Wireless lock solutions enable secure access control without complex wiring, ideal for condos, offices, classrooms, and restricted areas. Partnerships with Assa Abloy and Schlage.",
  },
  {
    title: "Integrated Badge Management",
    text: "Design, print, and issue employee badges directly for streamlined credential management across your entire organization.",
  },
  {
    title: "One-Tap Lockdown",
    text: "Instantly secure doors in case of emergencies with customizable lockdown scenarios tailored to your facility.",
  },
  {
    title: "Advanced Reporting & Mustering",
    text: "Use advanced reporting to see scanning activity on a per-user basis, and run muster reports to ensure all employees are safe when you need it most.",
  },
];

const BEYOND = [
  {
    heading: "Operational Insights & Efficiency",
    image: "/images/corporate-offices-scaled.webp",
    points: [
      "People & Space Utilization – Monitor foot traffic patterns to optimize workspace layouts, reduce congestion, and improve employee workflows.",
      "Queue & Wait Time Analysis – Identify bottlenecks in service areas, helping businesses streamline operations and enhance customer satisfaction.",
      "Inventory & Asset Tracking – Use video analytics to monitor stock levels, track equipment usage, and prevent loss or misplacement.",
    ],
  },
  {
    heading: "Workplace Safety & Compliance",
    image: "/images/engineers-working.webp",
    points: [
      "Health & Safety Monitoring – Ensure compliance with workplace safety regulations by detecting hazards, monitoring PPE usage, and identifying unsafe behaviors.",
      "Environmental Monitoring – Integrated sensors track air quality, temperature, and humidity, helping businesses maintain optimal working conditions.",
      "Incident Documentation – Capture and analyze workplace incidents to improve training programs and prevent future risks.",
    ],
  },
  {
    heading: "Enhanced Customer & Employee Experience",
    image: "/images/corporate-offices.webp",
    points: [
      "Smart Access Control – Integrate surveillance with access control systems to streamline entry management and improve security without disrupting daily operations.",
      "AI-Powered Insights – Leverage facial recognition and behavioral analytics to personalize customer interactions and improve service efficiency.",
      "Remote Monitoring & Management – Enable managers to oversee multiple locations in real time, ensuring consistency and operational excellence.",
    ],
  },
];

export default function AccessControl() {
  useSEO({
    title: "Access Control Systems Calgary | Fortified Technologies",
    canonical: "https://fortified-tech.com/services/access-control",
    description:
      "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.",
    ogImage: "/images/access-control.webp",
  });

  return (
    <Layout>
      <PageHeader
        title="Access Control"
        subtitle="Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds."
        breadcrumbs={[{ label: "Services" }, { label: "Access Control" }]}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Access Control</>}
        intro="Access control has become the backbone of modern physical security — here's what makes it so effective when done right."
        items={KEY_TAKEAWAYS}
      />

      <section className="py-0" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto">
          <div className="grid lg:grid-cols-2" style={{ alignItems: "stretch" }}>
            {/* Photo */}
            <div style={{ position: "relative", overflow: "hidden", minHeight: "480px" }}>
              <img
                src="/images/access-control.webp"
                alt="Smart door reader access control"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* Text */}
            <div className="flex flex-col justify-center px-8 md:px-14 py-16">
              <FadeIn>
                <span
                  className="inline-block font-sans text-xs mb-4 px-3 py-1 border"
                  style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
                >
                  What We Do
                </span>
                <h2
                  className="font-display uppercase mb-6"
                  style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
                >
                  The New Era of Integrated Security Solutions
                </h2>
                <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                  At Fortified Technologies, we specialize in integrating advanced access control
                  solutions, delivering a seamless experience from consultation to implementation.
                  We provide businesses with secure, scalable, and intelligent access management,
                  ensuring safety, efficiency, and ease of use.
                </p>
                <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                  In order to ensure a comprehensive and positive experience for each of our
                  customers, our team consists of both access control technicians, as well as fully
                  certified locksmiths that can transform your existing lock-and-key solutions to
                  advanced, future-forward, and easy to use access systems.
                </p>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80 self-start"
                  style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
                >
                  Connect Us Now <ArrowRight className="w-4 h-4" />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            <FadeIn>
              <span
                className="inline-block font-sans text-xs mb-4 px-3 py-1 border"
                style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
              >
                What We Do
              </span>
              <h2
                className="font-display uppercase mb-5"
                style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
              >
                What is Advanced Access Control?
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                Advanced Access Control simplifies facility access with easy-to-deploy devices and
                cloud-based management, creating a system that is secure, scalable, and simple.
                Here's why businesses trust Fortified for their access control needs:
              </p>
              <ul className="flex flex-col gap-3 mb-8">
                {BENEFITS.map((b, i) => (
                  <li key={i} className="flex gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.75)", lineHeight: 1.65 }}>
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: NAVY }} />
                    <span>
                      <strong className="font-semibold" style={{ color: NAVY }}>{b.title}</strong>
                      {" – "}
                      {b.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-sans" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                Each camera integrates seamlessly with the cloud-based platform, ensuring{" "}
                <strong style={{ color: NAVY }}>real-time monitoring, AI-powered analytics, and secure data storage</strong>.
                Enhanced software development layered over high-powered hardware make these solutions the most sought after solution in the market today.
              </p>
            </FadeIn>

            <FadeIn delay={0.15} className="self-stretch">
              <img
                src="/images/access-control-lock.webp"
                alt="Smart home door lock system"
                className="w-full h-full object-cover rounded-lg"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      <SolutionsSection
        heading="Fortified Access Control Solutions"
        description="Fortified offers a range of secure and intelligent access control devices designed for businesses, schools, healthcare facilities, and enterprise environments."
        solutions={SOLUTIONS}
        secondaryCta={{ label: "Connect Us Now", href: "/contact-us" }}
        secondaryCtaOutline={true}
        cardLayout="stack"
        background="#ffffff"
        cardBg={STEEL}
      />

      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-14">
            <span
              className="inline-block font-sans text-xs mb-3 px-3 py-1 border"
              style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
            >
              Beyond Security
            </span>
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
            >
              How Access Control Enhances Business Operations
            </h2>
            <p className="font-sans max-w-3xl" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
              Our intelligent access control solutions do more than just secure entry points—they
              help businesses optimize operations, improve employee efficiency, and enhance
              workplace safety.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-3 gap-6">
            {BEYOND.map((section, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div
                  className="flex flex-col h-full overflow-hidden"
                  style={{ background: "#ffffff", borderRadius: "6px", border: "1px solid rgba(0,0,0,0.07)" }}
                >
                  <div style={{ height: "220px", overflow: "hidden", flexShrink: 0 }}>
                    <img
                      src={section.image}
                      alt={section.heading}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3
                      className="font-display uppercase mb-5"
                      style={{ color: NAVY, fontSize: "clamp(0.8rem,1.1vw,15px)", lineHeight: 1.3, letterSpacing: "0.03em" }}
                    >
                      {section.heading}
                    </h3>
                    <ul className="space-y-4">
                      {section.points.map((pt, j) => {
                        const dashIdx = pt.indexOf(" – ");
                        const label = dashIdx !== -1 ? pt.slice(0, dashIdx) : pt;
                        const rest = dashIdx !== -1 ? pt.slice(dashIdx) : "";
                        return (
                          <li key={j} className="flex gap-2">
                            <span className="font-sans text-sm flex-shrink-0 mt-0.5" style={{ color: NAVY }}>•</span>
                            <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.70)" }}>
                              <strong style={{ color: NAVY }}>{label}</strong>{rest}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
            <FadeIn>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>Frequently Asked Questions</p>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}>
                Common Questions<br />About Access Control
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Not sure what to expect? Here are the questions we hear most often from businesses considering access control.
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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/access-control.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
              <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-colors" style={{ border: "1px solid rgba(255,255,255,0.35)", color: "#ffffff", borderRadius: "6px" }}>
                Book a Virtual Call
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
