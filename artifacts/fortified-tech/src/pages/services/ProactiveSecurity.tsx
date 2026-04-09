import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Layers, MonitorSmartphone, Zap, Building2, Wrench } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const SAAP_FAQS = [
  {
    q: "What is Security as a Platform (SaaP)?",
    a: "Security as a Platform (SaaP) is a cloud-based approach to physical security that unifies your cameras, access control, alarms, intercoms, air quality sensors, and guest management into one dashboard. Instead of juggling disconnected systems, SaaP gives you a single, centralized view of your entire security environment — accessible from any device, anywhere.",
  },
  {
    q: "What systems can be managed through SaaP?",
    a: "Through the SaaP platform, you can manage video surveillance, access control, alarms and monitoring, intercom systems, air quality and environmental sensors, and guest and workplace management — all from one interface. Fortified Technologies specializes in integrating these systems to work together seamlessly, tailored to your specific environment.",
  },
  {
    q: "Is SaaP suitable for businesses with multiple locations?",
    a: "Yes — scaling across multiple sites is one of SaaP's core strengths. Whether you operate two locations or fifty, the platform provides site and subsite filtering so you can manage your entire security operation from a single dashboard, no matter where you are.",
  },
  {
    q: "Do I need on-premise servers or dedicated IT infrastructure?",
    a: "No. SaaP is fully cloud-native, meaning there are no on-premise servers required. Everything is securely hosted in the cloud, so your team can access the platform from any device without a VPN or dedicated hardware on-site.",
  },
  {
    q: "How does Fortified Technologies support the implementation?",
    a: "Fortified handles the full scope of your SaaP deployment — from the initial consultation and site assessment through hardware installation, system configuration, staff training, and ongoing support. We don't just supply the platform; we make sure it's fully optimized and performing for your specific use case.",
  },
  {
    q: "Can SaaP integrate with our existing security technology?",
    a: "In many cases, yes. SaaP platforms are designed with compatibility in mind and can often integrate with third-party tools and existing infrastructure. Fortified's team will assess your current setup and advise on the most effective path to integration or upgrade.",
  },
  {
    q: "How long does it take to get up and running?",
    a: "Timelines vary based on the scope and complexity of your environment, but most deployments are completed efficiently with minimal disruption to your operations. Fortified will provide a clear project timeline after the initial consultation and site assessment.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

const PLATFORM_ITEMS = [
  "Video Surveillance",
  "Access Control",
  "Alerts & Incidents",
  "Alarms",
  "Intercom",
  "Environmental and Air Quality Monitoring",
  "Workplace / Guest Management",
];

const WHY_CHOOSE = [
  {
    title: "You Stay in Command",
    text: "You stay in control of your security environment by identifying issues early and responding before they escalate.",
  },
  {
    title: "Improved Efficiency",
    text: "Streamlines security management and reduces operational complexity while offering you anytime, anywhere access.",
  },
  {
    title: "Enhanced Security",
    text: "Real-time alerts, optional 3rd party monitoring, and advanced analytics help mitigate risks proactively.",
  },
  {
    title: "Cost-Effective & Simple",
    text: 'Reduces the need for multiple, disjointed systems connected through complicated APIs by offering an all-in-one solution.',
  },
  {
    title: "Flexibility",
    text: "Easily scale your security solution across an entire organization regardless of size or location.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: Layers,
    title: "One Platform for Everything",
    text: "Cameras, access control, alarms, intercoms, air quality, and guest management — all managed from a single cloud dashboard.",
  },
  {
    icon: MonitorSmartphone,
    title: "Access From Anywhere",
    text: "Monitor and control your security in real time from any device, any location — no VPN or on-site server required.",
  },
  {
    icon: Zap,
    title: "Proactive, Not Reactive",
    text: "Rule-based automation and intelligent alerts let you detect and respond to threats before they escalate.",
  },
  {
    icon: Building2,
    title: "Built to Scale",
    text: "Whether you have one site or fifty, the platform adapts to your organization's size and complexity without disruption.",
  },
  {
    icon: Wrench,
    title: "Expert Implementation by Fortified",
    text: "We don't just supply the technology — we configure, optimize, train your team, and support it end-to-end for your specific environment.",
  },
];

const PROCESS_STEPS = [
  {
    label: "Advanced Security, Delivered by Fortified",
    text: "Fortified Technologies integrates industry-leading Command Platforms to give clients a truly unified approach to physical security and workplace systems. We source best-in-class technology from trusted partners, then specialize in consulting, configuring, and implementing it to align with your environment, goals, and compliance needs.",
  },
  {
    label: "One Platform. Expertly Implemented. Fully Optimized.",
    text: "Through the advanced security platforms, clients gain a single, cloud-based dashboard that brings together video security, access control, air quality monitoring, alarms, intercoms, and guest management, remotely accessible from any device. But it's Fortified that ensures it's installed correctly, fully operational, and optimized for your specific use case.",
  },
  {
    label: "From Platform to Performance",
    text: "Our role is to bridge the gap between powerful technology and real-world application. We help clients customize their workflows, apply role-based access, trigger automated responses to events, and set up actionable alerts. We don't just sell the platform — we ensure it delivers results, and that your team is fully trained and supported along the way.",
  },
];


export default function ProactiveSecurity() {
  useSEO({
    title: "Security as a Platform (SaaP) Calgary | Fortified Technologies",
    description: "Unify alarm, cameras, and access control into one proactive security platform. Deter threats and respond faster with Security as a Platform (SaaP) in Calgary.",
    canonical: "https://fortified-tech.com/services/proactive-security",
    ogImage: "/images/proactive-security.webp",
  });

  return (
    <Layout>
      <PageHeader
        title="Security as a Platform (SaaP)"
        subtitle="The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Proactive Security" }]}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About SaaP</>}
        intro="Security as a Platform is the most efficient way to protect, manage, and scale your physical security — here's what sets it apart."
        items={KEY_TAKEAWAYS}
      />

      {/* What We Do */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            <FadeIn className="self-stretch">
              <img
                src="/images/proactive-security.webp"
                alt="Security as a Platform dashboard"
                className="w-full h-full rounded-lg object-cover"
                loading="lazy"
              />
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.45)" }}>
                What We Do
              </p>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                The Future of Physical Security
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.70)", fontSize: "16px", lineHeight: 1.75 }}>
                Physical security has evolved rapidly over the last several years. Gone are the days of disparate camera, access, alarm and monitoring systems (and hiring someone to manage all of it). We see and promote the value in optimizing your security strategy so that all of your services are consolidated on one simple platform, that you can access from anywhere, anytime.
              </p>
              <p className="font-sans mb-5" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.7 }}>
                Enter the future of security: A single pane of glass where you can access:
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 mb-8">
                {PLATFORM_ITEMS.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-sans text-sm" style={{ color: "rgba(0,0,0,0.75)" }}>
                    <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: VOLT }}>
                      <Check className="w-3 h-3" style={{ color: NAVY }} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.7 }}>
                Delivering unmatched visibility and control across an entire organization, with easy to use site/subsite filtering making it simple to manage your entire system regardless of scale or location.
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80 rounded-[6px]"
                style={{ background: VOLT, color: NAVY }}
              >
                Connect With Us Now <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          {/* Header row: big heading left, description right */}
          <FadeIn className="grid lg:grid-cols-2 gap-12 items-end mb-14">
            <div>
              <p className="font-sans uppercase tracking-widest text-xs mb-4" style={{ color: "rgba(0,0,0,0.45)" }}>
                Why Choose Us
              </p>
              <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.8rem,3.2vw,46px)", lineHeight: 1.05 }}>
                {WHY_CHOOSE[0].title}
              </h2>
            </div>
            <p className="font-sans" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.75 }}>
              {WHY_CHOOSE[0].text}
            </p>
          </FadeIn>

          {/* Four cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE.slice(1).map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  className="p-6 h-full"
                  style={{
                    background: STEEL,
                    borderRadius: "8px",
                    borderLeft: `3px solid ${NAVY}`,
                  }}
                >
                  <p className="font-sans font-semibold mb-3" style={{ color: NAVY, fontSize: "15px" }}>
                    {item.title}
                  </p>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.62)", lineHeight: 1.7 }}>
                    {item.text}
                  </p>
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
              <span
                className="inline-block font-sans text-xs mb-4 px-3 py-1 border"
                style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
              >
                Our Process
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}>
                Advanced Security, Delivered by Fortified
              </h2>
              <p className="font-sans mb-10" style={{ color: "rgba(0,0,0,0.65)", fontSize: "15px", lineHeight: 1.75 }}>
                {PROCESS_STEPS[0].text}
              </p>
              <div className="flex flex-col gap-8">
                {PROCESS_STEPS.slice(1).map((step, i) => (
                  <div key={i} className="pl-5" style={{ borderLeft: `3px solid ${NAVY}` }}>
                    <p className="font-sans font-bold mb-2" style={{ color: NAVY, fontSize: "15px" }}>
                      {step.label}
                    </p>
                    <p className="font-sans" style={{ color: "rgba(0,0,0,0.65)", fontSize: "14px", lineHeight: 1.75 }}>
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="self-stretch">
              <img
                src="/images/cabling.webp"
                alt="Fortified Technologies security camera installation"
                className="w-full h-full rounded-lg object-cover"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* YouTube Video */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <div
              className="w-full overflow-hidden mb-8"
              style={{ borderRadius: "10px", aspectRatio: "16/9" }}
            >
              {/* Replace the video ID below with the correct Fortified/Verkada demo video ID */}
              <iframe
                src="https://www.youtube.com/embed/ZuXVPTnstoE?rel=0&modestbranding=1"
                title="Fortified Technologies – Security as a Platform Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="flex justify-center">
              <a
                href="https://www.youtube.com/@fortifiedtechnologies"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm rounded-[6px] transition-opacity hover:opacity-80"
                style={{ background: VOLT, color: NAVY }}
              >
                View On YouTube <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features */}
      <SolutionsSection
        badge="Features"
        heading="Powerful Features Designed for Comprehensive Protection"
        description="A unified platform that brings together every layer of your physical security — giving you real-time visibility, intelligent automation, and seamless control from any device, anywhere."
        background={STEEL}
        primaryCta={{ label: "Build A Quote", href: "/contact-us" }}
        secondaryCta={{ label: "Connect Us Now", href: "/contact-us" }}
        cardLayout="stack"
        solutions={[
          {
            title: "Unified Dashboard",
            text: "Manage all security and workplace systems from a single interface, with easy site/subsite filtering for large or multi-location organizations.",
            image: "/images/proactive-security.webp",
            discoverHref: "/contact-us",
          },
          {
            title: "Real-Time Monitoring",
            text: "Instant access to live video feeds, system alerts, and analytics — keeping you informed and in control at all times.",
            image: "/images/live-video-alarm.webp",
            discoverHref: "/services/live-video-alarm",
          },
          {
            title: "Cloud-Based Accessibility",
            text: "Securely access the platform from any device, anywhere — no VPN or on-premise server required.",
            image: "/images/connectivity.webp",
            discoverHref: "/contact-us",
          },
          {
            title: "Scalability",
            text: "Easily integrate new devices and expand system capabilities as your business grows, without disrupting existing infrastructure.",
            image: "/images/corporate-offices.webp",
            discoverHref: "/contact-us",
          },
          {
            title: "Smart Integrations",
            text: "Compatible with third-party tools and software to enhance operational efficiency and unify your entire security ecosystem.",
            image: "/images/engineers-working.webp",
            discoverHref: "/contact-us",
          },
          {
            title: "Automated Responses",
            text: "Set up rule-based automation — lock doors, trigger alerts, or notify teams the moment specific events are detected.",
            image: "/images/access-control.webp",
            discoverHref: "/services/access-control",
          },
        ]}
      />

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
            <FadeIn>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>
                Frequently Asked Questions
              </p>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}>
                Common Questions<br />About SaaP
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Not sure where to start? Here are the answers to the questions we hear most often about Security as a Platform.
              </p>
              <Link
                to="/resources/faq-glossary"
                className="inline-flex items-center gap-2 font-sans font-medium text-sm transition-colors"
                style={{ color: NAVY }}
              >
                View full FAQ & Glossary <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>

            <FadeIn delay={0.1}>
              <Accordion type="single" collapsible className="w-full">
                {SAAP_FAQS.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    style={{ borderColor: "rgba(0,31,62,0.12)" }}
                  >
                    <AccordionTrigger
                      className="text-left text-base normal-case tracking-normal font-semibold font-sans py-5 hover:no-underline"
                      style={{ color: NAVY }}
                    >
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent
                      className="text-sm pb-5"
                      style={{ color: "rgba(0,0,0,0.65)" }}
                    >
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/cta-bg.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.15 }}>
              <span style={{ color: "#ffffff" }}>Elevate Security.<br />Simplify Management.<br /></span>
              <span style={{ color: VOLT }}>Get Started Today.</span>
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", lineHeight: 1.7 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm rounded-[6px] transition-opacity hover:opacity-80"
                style={{ background: VOLT, color: NAVY }}
              >
                Build A Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm rounded-[6px] transition-colors hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.35)", color: "#ffffff" }}
              >
                Book a Virtual Call
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
