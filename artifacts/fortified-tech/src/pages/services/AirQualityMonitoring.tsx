import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "https://fortified-tech.com/wp-content/uploads/2025/12/221025_SV23_meeting_DSC04633_R1-scaled.jpg";
const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";

const FEATURES = [
  { bold: "Real-Time Environmental Tracking", text: "Continuously monitor CO2 levels, temperature, humidity, and airborne pollutants." },
  { bold: "AI-Powered Hazard Detection", text: "Identify vape, smoke, chemical exposure, and poor ventilation with automated alerts." },
  { bold: "Seamless Security Integration", text: "Pair air quality sensors with video surveillance, adding visual context to air quality events." },
  { bold: "Cloud-Based Management", text: "View and manage environmental data from anywhere, across multiple locations." },
  { bold: "Automatic Updates & Maintenance-Free Operation", text: "State of the art sensors receive continuous software enhancements without manual upkeep." },
  { bold: "Customizable Reporting and Alerts", text: "Set thresholds and respond to alerts that arrive via SMS, email, or mobile application quickly and effectively." },
];

const SENSOR_TIERS = [
  { text: "Monitor CO2 levels, temperature, and humidity, ideal for improving ventilation and air circulation." },
  { text: "Detect sound levels, smoke, vape, and airborne pollutants, helping businesses maintain clean indoor air and detect equipment health warnings in advance of failures." },
  { text: "Track all of the above, plus a wide range of environmental conditions, including motion and light levels for complete building oversight." },
];

export default function AirQualityMonitoring() {
  useSEO({
    title: "Air Quality Monitoring & Vape Detection | Fortified Technologies",
    description: "State of the art environmental monitoring for healthier, safer indoor spaces.",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Air Quality Monitoring & Vape Detection"
        subtitle="State of the art communication and remote door control for doors, gates, and garage doors."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Air Quality Monitoring" }]}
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
                Intelligent Environmental Monitoring for Healthier Indoor Spaces
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies, we help organizations create healthier, safer environments with intelligent air quality sensors. Our consultative approach ensures organizations can monitor air quality in real time, detect potential hazards, and take proactive steps to maintain safe indoor spaces.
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
                What is Air Quality Monitoring?
              </h3>
              <p className="font-sans mb-5" style={{ color: "rgba(0,0,0,0.68)", fontSize: "14px", lineHeight: 1.75 }}>
                Cloud-connected air quality sensors provide continuous environmental insights, helping organizations ensure clean air, proper ventilation, and compliance with safety standards. Designed for seamless integration with existing security systems, sensors make air quality monitoring effortless and insightful.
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
          <FadeIn className="mb-8">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Solutions
            </span>
            <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Air Quality Sensor Solutions
            </h2>
            <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "660px" }}>
              Sensors offers a range of smart environmental sensors designed for workplaces, schools, healthcare settings, and commercial buildings:
            </p>
          </FadeIn>
          <div className="grid lg:grid-cols-3 gap-5 mb-10">
            {SENSOR_TIERS.map((s, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="p-6 h-full" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
                  <div className="w-7 h-7 flex items-center justify-center mb-4 font-display font-bold text-xs" style={{ background: NAVY, color: VOLT, borderRadius: "3px" }}>
                    {i + 1}
                  </div>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.68)" }}>{s.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn>
            <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "14px", lineHeight: 1.75, maxWidth: "660px" }}>
              Each sensor integrates seamlessly with the cloud-based platform, ensuring real-time alerts, data-driven insights, and simple environmental management.
            </p>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Beyond Air Quality */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Beyond Air Quality
            </span>
            <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Improving Workplace Safety & Efficiency
            </h2>
            <p className="font-sans mt-4 max-w-2xl" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              Intelligent sensors don't just track air quality — they help businesses create safer, more efficient spaces by proactively detecting issues and optimizing indoor conditions.
            </p>
          </FadeIn>
          <div className="grid lg:grid-cols-3 gap-10">
            <FadeIn>
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Health & Safety Enhancements</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Optimized Air Quality", t: "Ensure proper ventilation and pollutant control, reducing health risks and improving employee well-being." },
                  { b: "Vape & Smoke Detection", t: "Instantly identify unauthorized smoking or vaping, supporting clean air policies." },
                  { b: "Environmental Hazard Alerts", t: "Detect chemical exposure, toxic gases, and mold risks, allowing quick action to prevent safety concerns." },
                  { b: "Noise Reporting", t: "Track sound levels for adequate PPE protection and equipment health reporting such as server and battery life." },
                  { b: "HVAC Efficiency", t: "Determine the effectiveness of HVAC systems cycling the air to improve on health related workplace absences and environmental energy." },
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
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Operational Benefits</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Automated Air Quality Reports", t: "Generate detailed environmental data to support compliance with health and safety regulations." },
                  { b: "Multi-Site Monitoring", t: "Track air quality across different locations, ensuring consistent conditions." },
                  { b: "Smart Building Integration", t: "Pair air sensors with HVAC systems to automate air adjustments based on real-time data." },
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
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Your Trusted Air Quality Integration Experts</h3>
              <p className="font-sans text-sm mb-4" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.75 }}>
                At Fortified Technologies, we work with businesses to design, install, and optimize air quality monitoring systems, ensuring healthier indoor environments and proactive hazard detection. Whether you need real-time air tracking, vape detection, or environmental compliance solutions, we provide the expertise to protect your workplace.
              </p>
              <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.75 }}>
                Let us help you take advantage of advanced air quality technology—creating a safer, healthier, and more efficient environment for employees and visitors.
              </p>
            </FadeIn>
          </div>
          <FadeIn className="mt-12">
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
              Build A Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(https://fortified-tech.com/wp-content/uploads/2025/12/221025_SV23_meeting_DSC04633_R1-scaled.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
