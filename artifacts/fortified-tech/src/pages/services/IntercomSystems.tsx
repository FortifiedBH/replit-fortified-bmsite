import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "https://fortified-tech.com/wp-content/uploads/2025/11/240917_INTERCOM_COMMAND_CALL_UNLOCK0.png";
const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";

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
    title: "Intercom Systems | Fortified Technologies",
    description: "State of the art communication and remote door control for doors, gates, and garage doors.",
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

      {/* What We Do — Intro */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Cloud-Managed Entry Communication, Built for Modern Operations
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies we specialize in integrating advanced intercom solutions, delivering a seamless experience from consultation to implementation. We provide businesses with secure, scalable, and intelligent communication systems, ensuring effortless entry management, enhanced security, and streamlined operations.
              </p>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                Connect Us Now <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>

            <FadeIn delay={0.15}>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h3 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.3rem,2vw,26px)", lineHeight: 1.15 }}>
                Why Intercom?
              </h3>
              <p className="font-sans mb-5" style={{ color: "rgba(0,0,0,0.68)", fontSize: "14px", lineHeight: 1.75 }}>
                Cloud-managed video intercom systems combine high-definition video, clear audio, and smart access control, creating a secure and efficient entry experience. Each intercom includes a premium AI camera, door access controller, and two-way communication all in one device.
              </p>
              <ul className="flex flex-col gap-3 mb-6">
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
              <img src={BRAND_ICON} alt="Fortified Technologies" className="w-16 h-16 object-contain" loading="lazy" />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-4">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Solutions
            </span>
            <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Intercom Solutions
            </h2>
            <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "660px" }}>
              Fortified offers a range of intelligent intercom devices designed for businesses, schools, healthcare facilities, and enterprise environments:
            </p>
          </FadeIn>
          <FadeIn className="mb-10 flex flex-wrap gap-3">
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
              Build A Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
              Connect Us Now <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTIONS.map((s, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="p-6 flex flex-col h-full" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
                  <div className="w-7 h-7 flex items-center justify-center mb-4 font-display font-bold text-xs" style={{ background: NAVY, color: VOLT, borderRadius: "3px" }}>
                    {i + 1}
                  </div>
                  <h4 className="font-display uppercase font-bold text-sm mb-2" style={{ color: NAVY }}>
                    {s.title}
                  </h4>
                  <p className="font-sans text-xs leading-relaxed flex-1" style={{ color: "rgba(0,0,0,0.62)" }}>
                    {s.text}
                  </p>
                  <Link to="/contact-us" className="mt-4 inline-flex items-center gap-1 font-sans text-xs font-medium transition-opacity hover:opacity-70" style={{ color: NAVY }}>
                    Discover Now <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-10 flex flex-wrap gap-4">
            <p className="font-sans text-sm w-full" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.7, maxWidth: "700px" }}>
              Each intercom integrates seamlessly into cloud-based platforms, ensuring real-time monitoring, AI-driven analytics, and secure entry management.
            </p>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
              Connect Us Now <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Beyond Security */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Beyond Security
            </span>
            <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              How Intercom Enhances Business Operations
            </h2>
          </FadeIn>
          <div className="grid lg:grid-cols-3 gap-10">
            <FadeIn>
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

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(https://fortified-tech.com/wp-content/uploads/2025/11/240917_INTERCOM_COMMAND_CALL_UNLOCK0.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ color: STEEL, fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.15 }}>
              Start Your Journey With Us Today
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "17px", lineHeight: 1.6 }}>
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
