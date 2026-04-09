import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIntroSection } from "@/components/ServiceIntroSection";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Wind, AlertTriangle, Camera, MonitorSmartphone, RefreshCw } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What does the sensor actually measure?",
    a: "Depending on the tier, sensors monitor CO2, temperature, humidity, noise levels, PM2.5 particles, smoke, vape, volatile organic compounds (VOCs), and more. Fortified will recommend the right sensor tier for your specific environment.",
  },
  {
    q: "How do alerts work?",
    a: "When a threshold is crossed, the system sends instant alerts via SMS, email, or mobile app so your team can respond quickly — before a situation escalates or compliance is at risk.",
  },
  {
    q: "Can the sensors detect vaping in washrooms or enclosed spaces?",
    a: "Yes. Fortified's air quality sensors can detect the chemical signatures associated with vaping — even in enclosed spaces that cannot have cameras — and trigger instant alerts to the appropriate staff.",
  },
  {
    q: "How do I access the environmental data?",
    a: "Through a cloud-based dashboard accessible from any device. You can view real-time readings across all sensors, set custom thresholds, receive alerts, and pull historical reports for any time period.",
  },
  {
    q: "Do the sensors require ongoing maintenance?",
    a: "No. Sensors are maintenance-free and receive automatic software updates continuously. No manual calibration or upkeep is required after installation.",
  },
  {
    q: "Does professional installation come included?",
    a: "Yes. Fortified handles sensor placement planning, installation, and configuration to ensure each unit is positioned optimally for your space and coverage requirements.",
  },
  {
    q: "Can air quality monitoring integrate with our existing security system?",
    a: "Yes. Sensors pair with your video surveillance to add visual context to air quality events, and integrate with the Command Platform for unified management across your entire security environment.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: Wind,
    title: "Real-Time Environmental Data",
    text: "Continuously monitor CO2, temperature, humidity, and airborne pollutants across every area of your facility — as they change.",
  },
  {
    icon: AlertTriangle,
    title: "AI-Powered Hazard Detection",
    text: "Automatically detect vape, smoke, chemical exposure, and poor ventilation, with instant alerts before conditions become a problem.",
  },
  {
    icon: Camera,
    title: "Paired with Video Surveillance",
    text: "Add visual context to air quality events by linking sensors directly with your existing camera system for a complete picture.",
  },
  {
    icon: MonitorSmartphone,
    title: "Cloud-Managed From Anywhere",
    text: "Access all environmental data, manage alerts, and review reports from any device — across all your locations — in one dashboard.",
  },
  {
    icon: RefreshCw,
    title: "Zero Maintenance, Always Current",
    text: "Sensors receive automatic software updates, keeping your monitoring accurate and current without any manual intervention.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/air-quality-hero.webp";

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
    title: "Air Quality Monitoring Calgary | Fortified Technologies",
    description: "Monitor air quality, CO2, vape detection, and environmental conditions in Calgary buildings. Automated alerts and HVAC integration for healthier, safer workplaces.",
    canonical: "https://fortified-tech.com/services/air-quality-monitoring",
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

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Air Quality Monitoring</>}
        intro="Indoor air quality directly affects productivity, health, and compliance — here's how intelligent monitoring keeps your environment in check."
        items={KEY_TAKEAWAYS}
      />

      <ServiceIntroSection
        heading="Intelligent Environmental Monitoring for Healthier Indoor Spaces"
        body="At Fortified Technologies, we help organizations create healthier, safer environments with intelligent air quality sensors. Our consultative approach ensures organizations can monitor air quality in real time, detect potential hazards, and take proactive steps to maintain safe indoor spaces."
        image={HERO}
        imageAlt="Air quality monitoring sensor"
        ctaText="Connect Us Now"
      />

      {/* What is Air Quality Monitoring? */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                What is Air Quality Monitoring?
              </h2>
              <p className="font-sans mb-5" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Cloud-connected air quality sensors provide continuous environmental insights, helping organizations ensure clean air, proper ventilation, and compliance with safety standards. Designed for seamless integration with existing security systems, sensors make air quality monitoring effortless and insightful.
              </p>
              <ul className="flex flex-col gap-3">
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
            <FadeIn delay={0.12}>
              <img
                src="/images/bathroom-vape-sensor.webp"
                alt="Verkada vape and air quality sensor installed in a commercial bathroom"
                className="w-full h-auto object-cover rounded-lg"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: image with volt overlay */}
            <FadeIn>
              <div className="relative">
                <img
                  src="/images/corporate-offices-scaled.webp"
                  alt="Commercial building air quality monitoring"
                  className="w-full object-cover"
                  style={{ borderRadius: "6px", maxHeight: "520px" }}
                  loading="lazy"
                />
                <div className="absolute bottom-6 left-6 p-5" style={{ background: VOLT, borderRadius: "6px", minWidth: "180px" }}>
                  <p className="font-sans font-bold text-sm mb-3" style={{ color: NAVY }}>Our Core Values</p>
                  {["Integrity", "Innovation & Quality", "Customer Focus"].map((v) => (
                    <div key={v} className="flex items-center gap-2 mb-1.5">
                      <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: NAVY }} />
                      <span className="font-sans text-sm" style={{ color: NAVY }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Right: content */}
            <FadeIn delay={0.12}>
              <span className="inline-flex w-fit font-sans text-[11px] mb-5 px-2.5 py-1" style={{ background: "#F1F1F1", color: "rgba(0,31,62,0.68)", borderRadius: "3px" }}>
                Solutions
              </span>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Air Quality Sensor Solutions
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                Sensors offers a range of smart environmental sensors designed for workplaces, schools, healthcare settings, and commercial buildings:
              </p>
              <ul className="flex flex-col gap-3.5 mb-6">
                {SENSOR_TIERS.map((s, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="mt-1 flex-shrink-0 w-3.5 h-3.5 flex items-center justify-center rounded-sm" style={{ background: VOLT }}>
                      <Check className="w-2 h-2" style={{ color: NAVY }} />
                    </span>
                    <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.65 }}>{s.text}</p>
                  </li>
                ))}
              </ul>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.55)", fontSize: "14px", lineHeight: 1.75 }}>
                Each sensor integrates seamlessly with the cloud-based platform, ensuring real-time alerts, data-driven insights, and simple environmental management.
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Beyond Air Quality */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <h2 className="font-display uppercase mb-4" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Improving Workplace Safety &amp; Efficiency
            </h2>
            <p className="font-sans mx-auto" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "660px" }}>
              <strong style={{ color: NAVY }}>Intelligent sensors don't just track air quality —</strong> they help businesses create safer, more efficient spaces by proactively detecting issues and optimizing indoor conditions.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Health & Safety card */}
            <FadeIn>
              <div className="overflow-hidden" style={{ background: "#ffffff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.07)" }}>
                <img
                  src="/images/mental-health-02.webp"
                  alt="Health and safety in the workplace"
                  className="w-full object-cover"
                  style={{ height: "280px", display: "block" }}
                />
                <div className="p-8">
                  <h3 className="font-display uppercase font-bold text-sm mb-5" style={{ color: NAVY, letterSpacing: "0.05em" }}>
                    Health &amp; Safety Enhancements
                  </h3>
                  <ul className="flex flex-col gap-3.5">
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
                </div>
              </div>
            </FadeIn>

            {/* Operational Benefits card */}
            <FadeIn delay={0.1}>
              <div className="overflow-hidden" style={{ background: "#ffffff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.07)" }}>
                <img
                  src="/images/office-lifestyle-2.webp"
                  alt="Team collaboration and operational benefits"
                  className="w-full object-cover"
                  style={{ height: "280px", display: "block" }}
                />
                <div className="p-8">
                  <h3 className="font-display uppercase font-bold text-sm mb-5" style={{ color: NAVY, letterSpacing: "0.05em" }}>
                    Operational Benefits
                  </h3>
                  <ul className="flex flex-col gap-3.5">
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
                </div>
              </div>
            </FadeIn>
          </div>
          <FadeIn className="mt-10">
            <div className="p-8 rounded-lg" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)" }}>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies, we work with businesses to design, install, and optimize air quality monitoring systems — ensuring healthier indoor environments and proactive hazard detection.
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
                Common Questions<br />About Air Quality Monitoring
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we hear most from organizations exploring air quality monitoring for the first time.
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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.78), rgba(0,31,62,0.78)), url(/images/air-quality-hero.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
