import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "https://fortified-tech.com/wp-content/uploads/2025/12/210128_Dome_GolfClub_AdobeStock_145249803_R1-min-scaled.jpg";
const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";

const FEATURES = [
  { bold: "Touchless Check-In", text: "Guests check in via QR codes or mobile devices, reducing congestion and manual entry." },
  { bold: "Customizable Visitor Experience", text: "Tailor check-in flows with photo capture, badge printing, and security screening." },
  { bold: "Automatic Host Alerts", text: "Employees receive instant notifications when their guests arrive, ensuring a smooth welcome." },
  { bold: "Seamless Security Integration", text: "Our solution works with video surveillance and access control, providing real-time visibility into visitor activity." },
  { bold: "Cloud-Based Management", text: "Oversee visitor logs, security events, and permissions from anywhere." },
];

export default function GuestManagement() {
  useSEO({
    title: "Workplace: Guest & Mailroom Management | Fortified Technologies",
    description: "Intelligent workplace experiences, designed for security and efficiency.",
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

      {/* What We Do — Intro */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Intelligent Workplace Experiences, Designed for Security and Efficiency
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies, we help businesses create a secure, efficient, and modern visitor experience with intelligent guest management system. From touchless check-ins to automated security screenings, simplify the process of welcoming visitors while maintaining a safe and organized workplace.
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
                A Smarter Way to Manage Visitors
              </h3>
              <p className="font-sans mb-5" style={{ color: "rgba(0,0,0,0.68)", fontSize: "14px", lineHeight: 1.75 }}>
                Integrate visitor check-in, security, and access control into a single cloud-based platform, making it effortless to track and manage visitors. With real-time notifications and automated workflows, businesses can focus on hospitality while maintaining security and compliance.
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

      {/* Enhancing Workplace */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Enhancing Workplace Security & Efficiency
            </h2>
            <p className="font-sans mt-4 max-w-2xl" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              Advanced guest management does more than just track visitors—it improves workplace organization, security, and compliance.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-10 mb-12">
            <FadeIn>
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Operational Benefits</h3>
              <ul className="flex flex-col gap-3">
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
            </FadeIn>
            <FadeIn delay={0.1}>
              <h3 className="font-display uppercase font-bold text-sm mb-4" style={{ color: NAVY }}>Workplace Safety & Compliance</h3>
              <ul className="flex flex-col gap-3">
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
            </FadeIn>
          </div>

          {/* Package Management */}
          <FadeIn>
            <div className="p-8 rounded-lg" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)" }}>
              <h3 className="font-display uppercase font-bold mb-4" style={{ color: NAVY, fontSize: "16px" }}>Simplified Package Management</h3>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                In addition to smart guest management, businesses can improve their mailroom efficiency with automated package tracking systems. Mailroom management makes it easy to manage deliveries, track shipments, and prevent lost packages.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {[
                  { b: "Instant Package Scanning", t: "Match deliveries to recipients automatically by scanning parcel labels." },
                  { b: "Automated Notifications", t: "Employees receive alerts when packages arrive, ensuring timely pickups." },
                  { b: "Photo Validation & Label Printing", t: "Capture package images for easy identification." },
                  { b: "Seamless Security Integration", t: "Link package tracking with video surveillance to monitor deliveries." },
                  { b: "Cloud-Based Dashboard", t: "View incoming shipments across multiple locations from a single system." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="mt-1 flex-shrink-0 w-3.5 h-3.5 flex items-center justify-center rounded-sm" style={{ background: VOLT }}>
                      <Check className="w-2 h-2" style={{ color: NAVY }} />
                    </span>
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

      {/* Trusted + CTA block */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <div className="p-8 rounded-lg" style={{ background: STEEL }}>
            <h3 className="font-display uppercase font-bold mb-3" style={{ color: NAVY, fontSize: "18px" }}>Your Trusted Workplace Integration Experts</h3>
            <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              At Fortified Technologies, we specialize in designing, installing, and optimizing workplace solutions, ensuring businesses can welcome guests effortlessly and manage deliveries seamlessly. Whether you need visitor check-in, security integration, or package tracking, we provide the expertise to create a more organized and secure workplace.
            </p>
            <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              Let us help you take advantage of intelligent workplace technology—creating a welcoming, efficient, and secure environment for employees and visitors alike.
            </p>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
              Build A Quote <ArrowRight className="w-4 h-4" />
            </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(https://fortified-tech.com/wp-content/uploads/2025/12/210128_Dome_GolfClub_AdobeStock_145249803_R1-min-scaled.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
