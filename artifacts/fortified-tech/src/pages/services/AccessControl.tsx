import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ChevronRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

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
    points: [
      "People & Space Utilization – Monitor foot traffic patterns to optimize workspace layouts, reduce congestion, and improve employee workflows.",
      "Queue & Wait Time Analysis – Identify bottlenecks in service areas, helping businesses streamline operations and enhance customer satisfaction.",
      "Inventory & Asset Tracking – Use video analytics to monitor stock levels, track equipment usage, and prevent loss or misplacement.",
    ],
  },
  {
    heading: "Workplace Safety & Compliance",
    points: [
      "Health & Safety Monitoring – Ensure compliance with workplace safety regulations by detecting hazards, monitoring PPE usage, and identifying unsafe behaviors.",
      "Environmental Monitoring – Integrated sensors track air quality, temperature, and humidity, helping businesses maintain optimal working conditions.",
      "Incident Documentation – Capture and analyze workplace incidents to improve training programs and prevent future risks.",
    ],
  },
  {
    heading: "Enhanced Customer & Employee Experience",
    points: [
      "Smart Access Control – Integrate surveillance with access control systems to streamline entry management and improve security without disrupting daily operations.",
      "AI-Powered Insights – Leverage facial recognition and behavioral analytics to personalize customer interactions and improve service efficiency.",
      "Remote Monitoring & Management – Enable managers to oversee multiple locations in real time, ensuring consistency and operational excellence.",
    ],
  },
];

export default function AccessControl() {
  useSEO({
    title: "Access Control | Fortified Technologies",
    description:
      "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.",
    ogImage: "/images/access-control.jpg",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Services" }, { label: "Access Control" }]} />

      {/* ── PAGE HEADER (light steel strip) ─────────────────────── */}
      <section className="py-10" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <h1
              className="font-display uppercase mb-3"
              style={{ color: NAVY, fontSize: "clamp(2rem,4vw,48px)", lineHeight: 1.1 }}
            >
              Access Control
            </h1>
            <p className="font-sans max-w-xl" style={{ color: "rgba(0,31,62,0.70)", fontSize: "16px", lineHeight: 1.65 }}>
              Secure and granularly manage door, gate, and muster point access. Flexible user
              management from anywhere within seconds.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── INTRO: IMAGE LEFT + TEXT RIGHT ──────────────────────── */}
      <section className="py-0" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto">
          <div className="grid lg:grid-cols-2 items-stretch">
            {/* Photo */}
            <div className="relative overflow-hidden" style={{ minHeight: "480px" }}>
              <img
                src="/images/access-control.jpg"
                alt="Smart door reader access control"
                className="absolute inset-0 w-full h-full object-cover"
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
                  Connect Us Now <ChevronRight className="w-4 h-4" />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS ADVANCED ACCESS CONTROL? ────────────────────── */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span
              className="inline-block font-sans text-xs mb-4 px-3 py-1 border"
              style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
            >
              What We Do
            </span>
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
            >
              What is Advanced Access Control?
            </h2>
            <p className="font-sans max-w-3xl" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
              Advanced Access Control simplifies facility access with easy-to-deploy devices and
              cloud-based management, creating a system that is secure, scalable, and simple.
              Here's why businesses trust Fortified for their access control needs:
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  className="p-6 h-full"
                  style={{
                    background: STEEL,
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: "4px",
                  }}
                >
                  <div
                    className="w-8 h-8 flex items-center justify-center mb-4"
                    style={{ background: VOLT, borderRadius: "4px" }}
                  >
                    <Check className="w-4 h-4" style={{ color: NAVY }} />
                  </div>
                  <p
                    className="font-sans text-sm leading-relaxed"
                    style={{ color: "rgba(0,0,0,0.75)" }}
                  >
                    <strong className="font-semibold" style={{ color: NAVY }}>
                      {b.title}
                    </strong>
                    {" – "}
                    {b.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-4">
            <span
              className="inline-block font-sans text-xs mb-3 px-3 py-1 border"
              style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
            >
              Solutions
            </span>
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
            >
              Fortified Access Control Solutions
            </h2>
            <p className="font-sans mb-10 max-w-3xl" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
              Fortified offers a range of secure and intelligent access control devices designed
              for businesses, schools, healthcare facilities, and enterprise environments.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {SOLUTIONS.map((s, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  className="p-7 flex flex-col h-full"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: "4px",
                  }}
                >
                  <div
                    className="font-display font-bold mb-4 flex items-center justify-center"
                    style={{
                      color: VOLT,
                      fontSize: "13px",
                      background: NAVY,
                      width: "28px",
                      height: "28px",
                      borderRadius: "2px",
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </div>
                  <h4
                    className="font-display uppercase text-sm mb-3"
                    style={{ color: NAVY, fontWeight: 700 }}
                  >
                    {s.title}
                  </h4>
                  <p className="font-sans text-xs leading-relaxed flex-1" style={{ color: "rgba(0,0,0,0.60)" }}>
                    {s.text}
                  </p>
                  <Link
                    to="/contact-us"
                    className="mt-5 inline-flex items-center gap-1 font-sans text-xs font-medium transition-opacity hover:opacity-70"
                    style={{ color: NAVY }}
                  >
                    Discover Now <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="flex flex-wrap gap-4">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Build A Quote <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-colors"
              style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}
            >
              Connect Us Now <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── BEYOND SECURITY ──────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#ffffff" }}>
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

          <div className="grid lg:grid-cols-3 gap-8">
            {BEYOND.map((section, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div
                  className="p-8 h-full"
                  style={{ background: STEEL, borderRadius: "4px", border: "1px solid rgba(0,0,0,0.06)" }}
                >
                  <h3
                    className="font-display uppercase mb-5 text-sm"
                    style={{ color: NAVY, letterSpacing: "0.04em" }}
                  >
                    {section.heading}
                  </h3>
                  <ul className="space-y-4">
                    {section.points.map((pt, j) => (
                      <li key={j} className="flex gap-3">
                        <div
                          className="flex-shrink-0 w-5 h-5 mt-0.5 flex items-center justify-center"
                          style={{ background: VOLT, borderRadius: "2px" }}
                        >
                          <Check className="w-3 h-3" style={{ color: NAVY }} />
                        </div>
                        <p className="font-sans text-xs leading-relaxed" style={{ color: "rgba(0,0,0,0.70)" }}>
                          {pt}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── VERKADA TRUST SECTION ────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2
                className="font-display uppercase mb-6"
                style={{ color: NAVY, fontSize: "clamp(1.4rem,2.5vw,34px)", lineHeight: 1.15 }}
              >
                Your Trusted Verkada Access Control Integrators
              </h2>
              <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies, we specialize in designing, integrating, and deploying
                Verkada access control solutions for businesses across Calgary, Alberta, and all of
                Canada. Our consultative approach ensures tailored solutions that meet your specific
                security and operational needs.
              </p>
              <p className="font-sans mb-4" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                Customize your solutions to leverage Verkada technology for seamless mustering,
                2-factor authentication, and more. Verkada's platform is all about processing as
                much data as possible and allowing you, the end-user, to leverage it to optimize
                your business.
              </p>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                Our Access Control platforms are built to centralize and simplify access control,
                offering real-time visibility and control across your organization. With unique data
                API engines, you can pull access events into custom dashboards, validate data, and
                uncover actionable insights around traffic patterns, emergency mustering, and
                operational workflows.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                  style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
                >
                  Build A Quote <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-colors"
                  style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}
                >
                  Connect Us Now <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
                <img
                  src="/images/access-control.jpg"
                  alt="Verkada access control door reader"
                  className="w-full object-cover"
                  style={{ maxHeight: "420px" }}
                />
                <div className="p-6" style={{ background: NAVY }}>
                  <p className="font-sans text-xs" style={{ color: "rgba(244,245,241,0.70)" }}>
                    Let us help you unlock the full potential of our AI-powered access control
                    solutions, enhancing security, efficiency, and business intelligence for your
                    organization.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
