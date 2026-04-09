import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check, PhoneCall, Video, Volume2, KeyRound, Building2 } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What devices can I use to answer intercom calls?",
    a: "You can answer from a physical desk station, mobile app, web browser, or an existing phone or SIP system — whichever works best for your team. Calls can be routed to multiple devices simultaneously.",
  },
  {
    q: "Can I see who's at the door before answering?",
    a: "Yes. All intercom units include high-definition video, so you can view the visitor clearly before deciding whether to answer, speak, or grant access.",
  },
  {
    q: "What is the talkdown feature?",
    a: "Talkdown allows you to speak to someone at the entry point without them needing to press the intercom button. It's commonly used to address visitors proactively, deter loitering, or issue instructions to delivery personnel.",
  },
  {
    q: "Does the intercom integrate with my existing access control?",
    a: "Yes. Intercom integrates directly with the access control platform, so you can grant or deny entry from the same interface — no need to manage two separate systems.",
  },
  {
    q: "Can calls be routed to different people or departments?",
    a: "Yes. Cloud-based call routing lets you direct calls to specific staff, teams, or external call centers — with customizable routing based on time of day, location, or visitor type.",
  },
  {
    q: "What happens if the internet connection is lost?",
    a: "Most systems support local functionality during connectivity interruptions, maintaining basic entry management. All events and call logs sync automatically once connectivity is restored.",
  },
  {
    q: "How long does a typical intercom installation take?",
    a: "Most installations are completed in a single day, depending on the number of units and site complexity. Fortified manages the full project from design through commissioning and staff training.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: PhoneCall,
    title: "Answer From Any Device",
    text: "Respond to entry calls from a desk station, mobile app, web browser, or existing phone system — wherever your team is located.",
  },
  {
    icon: Video,
    title: "See Every Visitor in HD",
    text: "High-definition video and crystal-clear two-way audio ensure you can make secure, informed entry decisions every time.",
  },
  {
    icon: Volume2,
    title: "Speak Without Being Prompted",
    text: "Use the talkdown feature to address visitors or deter unwanted behaviour proactively — no button press from them required.",
  },
  {
    icon: KeyRound,
    title: "Access Control Built Right In",
    text: "Grant or revoke credentials instantly from the same system — no separate access control platform needed.",
  },
  {
    icon: Building2,
    title: "Manage All Locations in One Place",
    text: "Deploy and administer intercom systems across a single building or an entire portfolio from one centralized cloud dashboard.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/intercom-hero.webp";

const FEATURES = [
  { bold: "Effortless Cloud-Based Call Management", text: "Answer calls, manage entry, and monitor access remotely from any device." },
  { bold: "Integrated Video & Audio", text: "See and speak with visitors in high-definition video and crystal-clear audio, ensuring secure and informed entry decisions." },
  { bold: "Talkdown & Interject", text: "Use the intercom as a two-way speaker without customers needing to press a button." },
  { bold: "Built-In Access Control", text: "Grant or deny access instantly with smart credential management, eliminating the need for separate systems." },
  { bold: "AI-Powered Analytics", text: "Detect unauthorized access, tailgating, and visitor trends with unique AI triggers and analytics." },
  { bold: "Scalability for Multi-Site Businesses", text: "Manage intercom systems across multiple locations from a single cloud-based dashboard." },
];

const SOLUTIONS = [
  { title: "Slim Intercom", text: "Compact design for mullion installations, featuring high-definition video, noise-canceling microphones, and secure credential access." },
  { title: "Standard Intercom", text: "Full-sized intercom with exceptional audio clarity, AI-powered analytics, and seamless access control integration." },
  { title: "Intercoms with Keypad", text: "Includes a built-in keypad, allowing for PIN-based access and multi-factor authentication." },
  { title: "Desk Station & Mobile Receivers", text: "Answer calls from lobby stations, mobile apps, web browsers, or existing phone systems, ensuring flexible communication." },
  { title: "Cloud-Based Call Routing", text: "Customize call workflows, direct calls to on-site staff or central call centers, and search call transcripts at scale." },
];

export default function IntercomSystems() {
  useSEO({
    title: "Commercial Intercom Systems Calgary | Fortified Technologies",
    description: "Cloud-managed intercom systems with HD video, AI analytics, and flexible call routing for Calgary commercial buildings, gates, parking garages, and entry points.",
    canonical: "https://fortified-tech.com/services/intercom-systems",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Intercom Systems"
        subtitle="State of the art communication and remote door control for doors, gates, and garage doors."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Intercom Systems" }]}
        heroImage={HERO}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Intercom Systems</>}
        intro="Modern intercom goes well beyond a doorbell — here's what makes cloud-managed entry communication the smarter choice."
        items={KEY_TAKEAWAYS}
      />

      <ServiceIntroSection
        heading="Cloud-Managed Entry Communication, Built for Modern Operations"
        body="At Fortified Technologies we specialize in integrating advanced intercom solutions, delivering a seamless experience from consultation to implementation. We provide businesses with secure, scalable, and intelligent communication systems, ensuring effortless entry management, enhanced security, and streamlined operations."
        image="/images/intercom-td33-insitu.webp"
        imageAlt="Fortified Technologies TD33 intercom installed in-situ"
        ctaText="Connect Us Now"
      />

      {/* Why Intercom? */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <img src="/images/intercom-guest-main.webp" alt="Intercom guest lobby entry management" className="w-full h-auto object-cover rounded-lg mb-8" loading="lazy" />
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Why Intercom?
              </h2>
              <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Cloud-managed video intercom systems combine high-definition video, clear audio, and smart access control, creating a secure and efficient entry experience. Intercom solutions are the future of building management giving you complete control of your building entryways from anywhere.
              </p>
              <p className="font-sans" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Each intercom includes a premium AI camera, door access controller, and two-way communication all in one device. Our partners trust intercom solutions for:
              </p>
            </FadeIn>
            <FadeIn delay={0.12}>
              <ul className="flex flex-col gap-4">
                {FEATURES.map((f, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="mt-1 flex-shrink-0 w-4 h-4 flex items-center justify-center rounded-sm" style={{ background: VOLT }}>
                      <Check className="w-2.5 h-2.5" style={{ color: NAVY }} />
                    </span>
                    <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)", lineHeight: 1.65 }}>
                      <strong style={{ color: NAVY }}>{f.bold}</strong> – {f.text}
                    </p>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      <SolutionsSection
        heading="Intercom Solutions"
        description="Fortified offers a range of intelligent intercom devices designed for businesses, schools, healthcare facilities, and enterprise environments:"
        solutions={SOLUTIONS}
        primaryCta={{ label: "Build A Quote", href: "/contact-us" }}
        secondaryCta={{ label: "Connect Us Now", href: "/contact-us" }}
      />

      {/* Beyond Security */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Beyond Security
            </span>
            <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              How Intercom Enhances Business Operations
            </h2>
            <p className="font-sans" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "720px" }}>
              Intelligent intercom solutions do more than just manage entry points — they help businesses optimize operations, improve visitor experiences, and enhance workplace security.
            </p>
          </FadeIn>
          <div className="grid lg:grid-cols-3 gap-10">
            <FadeIn>
              <img src="/images/intercom-command-call.webp" alt="Intercom command call unlock interface" className="w-full h-48 object-cover rounded-lg mb-6" loading="lazy" />
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Operational Efficiency & Workplace Intelligence</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Visitor Management & Call Routing", t: "Automate call workflows, ensuring efficient visitor handling and entry approvals. This includes after hours messaging for unmanned desk stations, as well as direct to emergency (911) calling." },
                  { b: "AI-Powered Call Analytics", t: "Detect entry trends, unauthorized access attempts, and occupancy patterns." },
                  { b: "AI-Powered Camera Analytics", t: "Each intercom comes with a full high-definition camera loaded with all of the features that the video surveillance solution has to offer." },
                  { b: "Multi-Site Communication", t: "Oversee intercom systems across multiple locations, ensuring consistent security policies, and potential centralization of on-site facility services." },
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
            </FadeIn>
            <FadeIn delay={0.1}>
              <img src="/images/intercom-guest-main-2.webp" alt="Intercom guest lobby management" className="w-full h-48 object-cover rounded-lg mb-6" loading="lazy" />
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Workplace Safety & Compliance</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Emergency Lockdown & Alerts", t: "Instantly secure entry points in case of emergencies with customizable lockdown scenarios." },
                  { b: "Health & Safety Monitoring", t: "Ensure compliance with workplace safety regulations by tracking visitor access and entry patterns." },
                  { b: "Incident Documentation", t: "Capture and analyze entry events to improve security protocols and employee training." },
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
            </FadeIn>
            <FadeIn delay={0.2}>
              <img src="/images/intercom-desk-station.webp" alt="Intercom receiver desk station and iPad UI" className="w-full h-48 object-cover rounded-lg mb-6" loading="lazy" />
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Smart Access & Remote Management</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Integrated Access Control", t: "Secure facilities with door access solutions, enabling remote entry management, all while providing a convenient intercom and camera solution." },
                  { b: "Mobile & Keycard Access", t: "Enable secure entry with mobile credentials, keycards, and PIN-based authentication." },
                  { b: "AI-Powered Security Insights", t: "Detect tailgating, unauthorized access, and visitor trends with computer vision analytics." },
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
            </FadeIn>
          </div>
          <FadeIn className="mt-14">
            <div className="p-8 rounded-lg" style={{ background: STEEL }}>
            <h3 className="font-display uppercase font-bold mb-3" style={{ color: NAVY, fontSize: "18px" }}>Your Trusted Intercom Integrators</h3>
            <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              At Fortified Technologies we specialize in designing, integrating, and deploying intercom solutions for businesses across Canada. Our consultative approach ensures tailored solutions that meet your specific security and operational needs. Let us help you unlock the full potential of AI-powered intercom technology—enhancing security, efficiency, and business intelligence for your organization.
            </p>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
              Build A Quote <ArrowRight className="w-4 h-4" />
            </Link>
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
                Common Questions<br />About Intercom Systems
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we most commonly hear from businesses exploring cloud-managed intercom systems.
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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/intercom-hero.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
