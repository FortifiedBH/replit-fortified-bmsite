import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Wifi, BarChart2, Lock, RefreshCw, Layers } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What is LTE backup and why does my business need it?",
    a: "LTE backup provides a cellular internet connection that activates automatically if your primary internet fails — keeping POS systems, security cameras, alarms, and communications running without interruption. For most businesses, even a few minutes of downtime is costly.",
  },
  {
    q: "What types of businesses benefit most from connectivity solutions?",
    a: "Retail, hospitality, healthcare, financial services, and any business that depends on constant connectivity for point-of-sale, customer communications, or security systems benefit most — especially those with multiple locations.",
  },
  {
    q: "Can Fortified manage our network remotely?",
    a: "Yes. Our solutions include centralized remote management so our team (or yours) can monitor performance, troubleshoot issues, and configure devices without requiring an on-site visit.",
  },
  {
    q: "What cybersecurity protections are included?",
    a: "Network designs include firewall configuration, VLAN segmentation, secure remote access, and network monitoring as standard. Every connectivity solution is built with your data security in mind from day one.",
  },
  {
    q: "How does connectivity integrate with our security platform?",
    a: "Our network solutions are designed to support the Command Platform, ensuring cameras, access control, alarms, and intercoms have reliable, optimized connectivity — and that everything can be managed from one place.",
  },
  {
    q: "Can this scale as we open new locations?",
    a: "Yes. We design network architecture with growth in mind, making it straightforward to bring new sites online with consistent configurations, without needing to redesign your entire infrastructure.",
  },
  {
    q: "What does the implementation process look like?",
    a: "Fortified handles the full scope: network design, hardware procurement, on-site installation, configuration, testing, and staff handoff. Most implementations are completed with minimal disruption to your day-to-day operations.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: Wifi,
    title: "Always-On With LTE Backup",
    text: "Automatic failover during outages means critical operations — POS, access control, alarms — stay running without interruption.",
  },
  {
    icon: BarChart2,
    title: "Full Network Visibility",
    text: "Monitor performance, manage devices, and troubleshoot issues in real time from one centralized remote management console.",
  },
  {
    icon: Lock,
    title: "Security Built Into Every Design",
    text: "Robust cybersecurity measures, including secure remote access and network segmentation, are baked into every connectivity solution.",
  },
  {
    icon: RefreshCw,
    title: "Scales as You Grow",
    text: "Whether adding a location or expanding an existing network, connectivity architecture scales cleanly without disrupting operations.",
  },
  {
    icon: Layers,
    title: "Integrated With Your Security Platform",
    text: "Our connectivity solutions work hand-in-hand with your Command Platform for a truly unified and manageable operation.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/connectivity-hero.webp";

const PROCESS_STEPS = [
  {
    title: "Centralized Network Visibility & Remote Management",
    text: "These solutions integrate with the Command Platform, giving IT teams the ability to monitor network performance, manage devices remotely, and troubleshoot issues in real-time. A standout feature of our connectivity services is our LTE backup solutions, which provide automatic failover during internet outages.",
  },
  {
    title: "Secure, Scalable Network Architecture by Design",
    text: "This safeguards business continuity, allowing critical operations to continue uninterrupted, which is especially valuable for retail stores, call centers, and businesses with e-commerce platforms. Additionally, our network design and installation services offer businesses tailored solutions based on specific operational needs, including secure remote access, scalable network architecture, and robust cybersecurity measures.",
  },
];

const WHY_CARDS = [
  {
    title: "Business Continuity",
    text: "Avoid downtime with reliable connectivity solutions.",
  },
  {
    title: "Increased Productivity",
    text: "Ensure employees can access critical systems at all times.",
  },
  {
    title: "Secure Communication",
    text: "Protect data with advanced network security features.",
  },
  {
    title: "Easy Management",
    text: "Centralized control over network devices and performance.",
  },
];

const SOLUTIONS = [
  { title: "LTE Backup Solutions", text: "Maintain internet access during outages with automatic failover." },
  { title: "Enterprise-Grade Network Equipment", text: "High-performance routers, switches, and Wi-Fi solutions." },
  { title: "Remote Management", text: "Monitor and manage network performance via the Command Platform." },
  { title: "Scalable Solutions", text: "Easily expand network capacity as your business grows." },
  { title: "Network Security", text: "Built-in firewalls and security features to protect against cyber threats." },
];

export default function ConnectivitySolutions() {
  useSEO({
    title: "Connectivity Solutions Calgary | Fortified Technologies",
    description: "Enterprise LTE backup, wireless networking, and managed connectivity solutions for Calgary businesses. Centralized visibility via the Fortified Command Platform.",
    canonical: "https://fortified-tech.com/services/connectivity-solutions",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Connectivity Solutions"
        subtitle="Stay connected with LTE and Wireless network solutions."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Connectivity Solutions" }]}
        heroImage={HERO}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Connectivity Solutions</>}
        intro="A reliable, secure network is the foundation everything else runs on — here's how Fortified keeps your business connected."
        items={KEY_TAKEAWAYS}
      />

      <ServiceIntroSection
        heading="Connectivity Built for Modern Business Operations"
        body="As the world evolves, seamless connectivity is non-negotiable. Our Connectivity Solutions make certain that businesses remain connected and productive, even in challenging circumstances. We provide robust network equipment and data connectivity to support reliable internet access and seamless communication."
        image={HERO}
        imageAlt="Connectivity solutions infrastructure"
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
                Reliable Networks That<br />Power Productivity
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

      {/* Our Process */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Our Process
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Built for Performance, Visibility, and Scale
              </h2>
              <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Our Connectivity Solutions ensure that businesses remain operationally resilient and connected, even in challenging circumstances.
              </p>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                We offer enterprise-grade network equipment, including high-performance routers, switches, and Wi-Fi systems, designed to handle the high bandwidth demands of modern workplaces.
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
                  src="/images/office-lifestyle-connectivity.webp"
                  alt="Connectivity solutions in action"
                  className="w-full object-cover rounded-lg"
                  style={{ height: "100%", objectPosition: "center", position: "absolute", inset: 0 }}
                  loading="lazy"
                />
                <div
                  className="absolute top-4 left-4 flex items-center justify-center rounded-full"
                  style={{ width: "48px", height: "48px", backgroundColor: VOLT }}
                >
                  <img src="/images/brand-icon.png" alt="Fortified" className="w-7 h-7 object-contain" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <SolutionsSection
        heading="Fortified Connectivity Solutions"
        description="From reliable failover to enterprise-grade infrastructure, our connectivity portfolio is built to keep your business running at full speed — no matter what."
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
                Common Questions<br />About Connectivity
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we most commonly hear from businesses exploring managed connectivity solutions.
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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/connectivity-hero.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.15 }}>
              <span style={{ color: "#ffffff" }}>Connectivity Solutions to<br />Put Your </span>
              <span style={{ color: VOLT }}>Brand On</span>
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
