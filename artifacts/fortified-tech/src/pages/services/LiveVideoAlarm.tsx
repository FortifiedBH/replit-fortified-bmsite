import { Layout } from "@/components/Layout";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/office-lifestyle-2.jpg";
const BRAND_ICON = "/images/brand-icon.png";

const FEATURES = [
  { bold: "Cloud-Based Alarm Management", text: "Arm, disarm, and monitor alarm events from anywhere, ensuring flexible security control." },
  { bold: "AI-Powered Video Verification", text: "Reduce false alarms with intelligent triggers, giving monitoring agents and security teams accurate threat detection." },
  { bold: "24/7 Professional Monitoring", text: "Trained agents verify alarms in real time from video feeds, coordinate emergency response, and contact authorities when necessary." },
  { bold: "Tailored Notifications", text: "View and respond to incidents in real time through SMS, mobile application and email notifications. If you miss an event, find a comprehensive report of the incident and how it was solved." },
  { bold: "Seamless Security Integration", text: "Alarms work hand in hand with video surveillance and access control, creating a holistic security ecosystem." },
  { bold: "Simple Management", text: "Add, change, and remove codes for staff, cleaners, and other users as required in just a few clicks." },
  { bold: "Automatic System Updates", text: "Stay protected with continuous software enhancements, eliminating the hassle of manual updates." },
];

const SOLUTIONS = [
  { title: "Video Alarms", text: "Ensure instant video verification of incidents and enable cameras and access control to be a part of your seamless alarm solution through a single monitoring license." },
  { title: "Alarm Panels", text: "Manage multiple sensors with cloud-connected alarm and expander panels, ideal for upgrading existing security infrastructure." },
  { title: "Wireless Sensors", text: "Deploy motion, leak, door, and auxiliary sensors without complicated wiring leveraging Verkada's wireless hub technology." },
  { title: "Siren & Strobe Alerts", text: "Loud, visible alarm notifications provide an immediate deterrent to intruders." },
  { title: "Talkdown Horns", text: "Indoor/outdoor loudspeakers designed for agents to actively talk down, as well as for situational pre-recorded messages deterring crime from happening before it is even committed." },
  { title: "Remote Arming & Disarming", text: "Lock down or disable alarm systems from any device, ensuring ease of use for security teams." },
];

export default function LiveVideoAlarm() {
  useSEO({
    title: "Live Video Alarm | Fortified Technologies",
    description: "Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before an incident can occur.",
    ogImage: HERO,
  });

  return (
    <Layout>
      {/* ── Split Hero ───────────────────────────────────────────── */}
      <section style={{ background: STEEL, paddingTop: "50px" }}>
        {/* Breadcrumbs */}
        <div style={{ borderBottom: "1px solid rgba(0,0,0,0.10)" }}>
          <div className="max-w-[1300px] mx-auto px-6 py-3 flex items-center gap-2 text-sm font-sans overflow-x-auto whitespace-nowrap" style={{ color: "rgba(0,0,0,0.50)" }}>
            <Link to="/" className="hover:underline" style={{ color: "rgba(0,0,0,0.50)" }}>Home</Link>
            <span>&gt;</span>
            <Link to="/services" className="hover:underline" style={{ color: "rgba(0,0,0,0.50)" }}>Services</Link>
            <span>&gt;</span>
            <span style={{ color: "rgba(0,0,0,0.70)" }}>Live Video Alarm</span>
          </div>
        </div>
        {/* Split: text left, image right */}
        <div className="max-w-[1300px] mx-auto px-6 grid lg:grid-cols-2 gap-0 items-stretch" style={{ minHeight: "320px" }}>
          <div className="flex flex-col justify-center py-12 pr-10">
            <h1 className="font-display uppercase mb-4" style={{ color: NAVY, fontSize: "clamp(1.8rem,3.5vw,44px)", lineHeight: 1.1 }}>
              Live Video Alarm
            </h1>
            <p className="font-sans" style={{ color: "rgba(0,0,0,0.55)", fontSize: "16px", lineHeight: 1.65, maxWidth: 560 }}>
              Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before and incident can occur.
            </p>
          </div>
          <div className="hidden lg:block relative overflow-hidden" style={{ minHeight: "320px" }}>
            <img
              src={HERO}
              alt="Live Video Alarm"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* ── What We Do ───────────────────────────────────────────── */}
      <section className="py-0" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4 grid lg:grid-cols-2 gap-0">

          {/* LEFT column: tall image + features list */}
          <div className="flex flex-col">
            {/* Image */}
            <div className="relative w-full overflow-hidden" style={{ minHeight: "440px" }}>
              <img
                src={HERO}
                alt="Live Video Alarm"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Brand icon + feature list below image */}
            <FadeIn className="py-12 pr-10 flex flex-col gap-5">
              <img src={BRAND_ICON} alt="Fortified Technologies" className="w-14 h-14 object-contain mb-2" loading="lazy" />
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
          </div>

          {/* RIGHT column: heading + text + CTA, then "What is Advanced Alarm" */}
          <div className="flex flex-col">
            {/* Top: Proactive Deterrence */}
            <FadeIn className="py-16 pl-12 border-b" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.5rem,2.5vw,34px)", lineHeight: 1.1 }}>
                Proactive Deterrence. Real-Time Verification. Immediate Response.
              </h2>
              <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies, we revolutionize the traditional alarm system by providing our partners with the next generation of proactive deterrence. Our alarm solutions utilize state of the art cameras with unique AI triggers such as line crossing and loitering to trigger live agent video verification via live 24/7 monitoring center. Agents can verify the threat in record time, and immediately deter the threat through loud speaker talkdown horns. Simultaneously, agents will dispatch emergency services, or the contacts you provide.
              </p>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                Connect Us Now <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>

            {/* Bottom: What is an Advanced Alarm */}
            <FadeIn delay={0.15} className="py-12 pl-12">
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                What We Do
              </span>
              <h3 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.2rem,1.8vw,24px)", lineHeight: 1.15 }}>
                What is an Advanced Alarm?
              </h3>
              <p className="font-sans" style={{ color: "rgba(0,0,0,0.68)", fontSize: "14px", lineHeight: 1.75 }}>
                Cloud-managed alarm system combines AI-powered threat detection, real-time alerts, and professional monitoring to give businesses peace of mind. With an intuitive dashboard and smart automation, Advanced Video alarms help organizations respond to threats quickly and effectively. Eliminating unnecessary costs and streamlining your operations.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Alarm Solutions ──────────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4 grid lg:grid-cols-[1fr_1.5fr] gap-16 items-start">

          {/* Left: heading + intro + CTAs */}
          <FadeIn className="lg:sticky lg:top-28">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Solutions
            </span>
            <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              Alarm Solutions
            </h2>
            <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              Fortified offers a range of wired and wireless alarm devices to help your business protect its premises as well as its most valuable assets. Advanced alarms allow you to proactively de-escalate a situation before damage is done, helping to preserve the integrity of your site in a way traditional alarm solutions can't.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                Build A Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                Connect Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          {/* Right: 2-column grid of solution cards (no number badges) */}
          <div className="grid sm:grid-cols-2 gap-4">
            {SOLUTIONS.map((s, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="p-6 flex flex-col h-full" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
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
        </div>
      </section>

      {/* ── Beyond Security ──────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
              Beyond Security
            </span>
            <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
              How Advanced Alarms Improve Operations
            </h2>
            <p className="font-sans" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75, maxWidth: "700px" }}>
              Advanced alarms are more than just intrusion detection systems—they help businesses create safer workplaces, streamline security operations, and reduce disruptions.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <FadeIn>
              <h3 className="font-display uppercase font-bold text-sm mb-5" style={{ color: NAVY }}>Emergency Preparedness & Incident Response</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Fast Emergency Alerts", t: "Verkada's professional monitoring ensures rapid response, helping businesses act swiftly during critical events." },
                  { b: "Security Compliance & Documentation", t: "Maintain detailed records of alarm events, improving safety protocols and employee training." },
                  { b: "Customizable Alarm Triggers", t: "Set specific conditions for alarms, ensuring protection is tailored to unique operational needs." },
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
              <h3 className="font-display uppercase font-bold text-sm mb-5" style={{ color: NAVY }}>Operational Efficiency & Workplace Safety</h3>
              <ul className="flex flex-col gap-3">
                {[
                  { b: "Automated Scheduling", t: "Set custom arming and disarming schedules based on business hours and employee access needs." },
                  { b: "AI-Powered Threat Detection", t: "Reduce false alarms by leveraging smart analytics and video verification." },
                  { b: "Multi-Site Management", t: "Manage alarms across multiple locations, ensuring consistent security policies." },
                  { b: "Advanced Reporting", t: "Review the video of the incident, transcripts of the agents, what actions were taken, and streamline the process for the future." },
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

          {/* Trusted Experts — dark sub-section */}
          <FadeIn>
            <div className="p-10 lg:p-14" style={{ background: NAVY, borderRadius: "8px" }}>
              <h3 className="font-display uppercase font-bold mb-5" style={{ color: VOLT, fontSize: "clamp(1rem,1.6vw,20px)" }}>
                Your Trusted Advanced Alarm Integration Experts
              </h3>
              <p className="font-sans mb-4" style={{ color: "rgba(244,245,241,0.80)", fontSize: "15px", lineHeight: 1.75, maxWidth: "780px" }}>
                At Fortified Technologies our team works closely with businesses to design, install, and optimize customized alarm systems, ensuring comprehensive security coverage. Whether you need intrusion detection, professional monitoring, or seamless security integration, we provide the expertise to protect what matters most.
              </p>
              <p className="font-sans mb-8" style={{ color: "rgba(244,245,241,0.70)", fontSize: "15px", lineHeight: 1.75, maxWidth: "780px" }}>
                Let us help you take advantage of intelligent alarm technology—creating a safer, more efficient, and more secure business environment.
              </p>
              <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                Build A Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
