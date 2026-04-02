import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "https://fortified-tech.com/wp-content/uploads/2025/11/250130_Alarms_LTE-Install_DM.jpg";
const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";

const WHY_CARDS = [
  { title: "Business Continuity", text: "Avoid downtime with reliable connectivity solutions." },
  { title: "Increased Productivity", text: "Ensure employees can access critical systems at all times." },
  { title: "Secure Communication", text: "Protect data with advanced network security features." },
  { title: "Easy Management", text: "Centralized control over network devices and performance." },
];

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

const SOLUTIONS = [
  { title: "LTE Backup Solutions", text: "Maintain internet access during outages with automatic failover." },
  { title: "Enterprise-Grade Network Equipment", text: "High-performance routers, switches, and Wi-Fi solutions." },
  { title: "Remote Management", text: "Monitor and manage network performance via the Command Platform." },
  { title: "Scalable Solutions", text: "Easily expand network capacity as your business grows." },
  { title: "Network Security", text: "Built-in firewalls and security features to protect against cyber threats." },
];

export default function ConnectivitySolutions() {
  useSEO({
    title: "Connectivity Solutions | Fortified Technologies",
    description: "Stay connected with LTE and Wireless network solutions.",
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

      {/* What We Do */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Connectivity Built for Modern Business Operations
              </h2>
              <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                As the world evolves, seamless connectivity is non-negotiable. Our Connectivity Solutions make certain that businesses remain connected and productive, even in challenging circumstances.
              </p>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                We provide robust network equipment and data connectivity to support reliable internet access and seamless communication.
              </p>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                Connect Us Now <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>

            <FadeIn delay={0.15}>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Why Choose Us
              </span>
              <h3 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.3rem,2vw,26px)", lineHeight: 1.15 }}>
                Reliable Networks That Power Productivity
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {WHY_CARDS.map((c, i) => (
                  <div key={i} className="p-5" style={{ background: STEEL, border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
                    <div className="w-8 h-8 flex items-center justify-center mb-3" style={{ background: VOLT, borderRadius: "4px" }}>
                      <Check className="w-4 h-4" style={{ color: NAVY }} />
                    </div>
                    <h4 className="font-display uppercase font-bold text-sm mb-1.5" style={{ color: NAVY }}>{c.title}</h4>
                    <p className="font-sans text-xs leading-relaxed" style={{ color: "rgba(0,0,0,0.60)" }}>{c.text}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Our Process
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Built for Performance, Visibility, and Scale
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Our Connectivity Solutions ensure that businesses remain operationally resilient and connected, even in challenging circumstances. We offer enterprise-grade network equipment, including high-performance routers, switches, and Wi-Fi systems, designed to handle the high bandwidth demands of modern workplaces.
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
            <FadeIn delay={0.15} className="flex items-center justify-center">
              <img src={BRAND_ICON} alt="Fortified Technologies" className="w-32 h-32 object-contain" loading="lazy" />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-4">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Solutions
            </span>
            <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Fortified Connectivity Solutions
            </h2>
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
                <div className="p-6 flex flex-col h-full" style={{ background: STEEL, border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
                  <div className="w-7 h-7 flex items-center justify-center mb-4 font-display font-bold text-xs" style={{ background: NAVY, color: VOLT, borderRadius: "3px" }}>
                    {i + 1}
                  </div>
                  <h4 className="font-display uppercase font-bold text-sm mb-2" style={{ color: NAVY }}>{s.title}</h4>
                  <p className="font-sans text-xs leading-relaxed flex-1" style={{ color: "rgba(0,0,0,0.62)" }}>{s.text}</p>
                  <Link to="/contact-us" className="mt-4 inline-flex items-center gap-1 font-sans text-xs font-medium transition-opacity hover:opacity-70" style={{ color: NAVY }}>
                    Discover Now <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(https://fortified-tech.com/wp-content/uploads/2025/11/250130_Alarms_LTE-Install_DM.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-6" style={{ color: STEEL, fontSize: "clamp(1.8rem,3.5vw,46px)", lineHeight: 1.15 }}>
              Connectivity Solutions to Put Your Brand On
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "17px", lineHeight: 1.6 }}>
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
