import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/connectivity-hero.jpg";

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

      <ServiceIntroSection
        heading="Connectivity Built for Modern Business Operations"
        body="As the world evolves, seamless connectivity is non-negotiable. Our Connectivity Solutions make certain that businesses remain connected and productive, even in challenging circumstances. We provide robust network equipment and data connectivity to support reliable internet access and seamless communication."
        image={HERO}
        imageAlt="Connectivity solutions infrastructure"
        ctaText="Connect Us Now"
      />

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
            <FadeIn delay={0.15}>
              <img src={HERO} alt="Network connectivity" className="w-full h-auto object-cover rounded-lg" loading="lazy" />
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

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/connectivity-hero.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
