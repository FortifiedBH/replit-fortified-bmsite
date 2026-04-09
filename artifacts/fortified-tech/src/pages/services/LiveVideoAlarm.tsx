import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck, Cpu, Layers, MonitorSmartphone, RefreshCw } from "lucide-react";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

const FAQS = [
  {
    q: "What makes live video alarm different from a traditional alarm system?",
    a: "Traditional alarms trigger a siren and notify a call centre that then contacts you. Live video alarm uses AI triggers and trained monitoring agents who visually verify the event in real time — dramatically reducing false alarms and ensuring a faster, more accurate response when it counts.",
  },
  {
    q: "What happens when an alarm is triggered?",
    a: "AI detects the trigger event (such as line crossing or loitering), a live agent immediately reviews the video feed, verifies the threat, and coordinates an emergency response — including contacting authorities if the situation warrants it.",
  },
  {
    q: "What is a talkdown horn?",
    a: "A talkdown horn is a weatherproof outdoor speaker that allows monitoring agents to speak directly to intruders or trespassers in real time. Agents can also broadcast pre-recorded deterrent messages — often preventing a crime before it occurs.",
  },
  {
    q: "How does Fortified reduce false alarms?",
    a: "AI-powered video verification means only confirmed events reach a monitoring agent, filtering out motion from weather, animals, or routine activity that would cause traditional systems to trigger unnecessarily.",
  },
  {
    q: "Can I access and review alarm events myself?",
    a: "Yes. You receive real-time notifications and have access to a full incident report for every event — including video footage, agent transcript, timeline, and a record of all actions taken.",
  },
  {
    q: "Does live video alarm integrate with access control and cameras?",
    a: "Yes. Alarms connect directly to the camera and access control platform, enabling automated responses — such as locking doors or isolating an area — the moment a verified alarm is triggered.",
  },
  {
    q: "What alarm hardware is compatible?",
    a: "The platform supports alarm panels, wireless sensors (motion, door, leak, auxiliary), sirens, strobe lights, and talkdown horns. Fortified will specify the right hardware mix for your environment during the initial consultation.",
  },
];

const KEY_TAKEAWAYS = [
  {
    icon: ShieldCheck,
    title: "Professional 24/7 Monitoring",
    text: "Trained agents verify alarms through live video in real time, coordinate emergency responses, and contact authorities when necessary.",
  },
  {
    icon: Cpu,
    title: "AI Cuts False Alarms",
    text: "Intelligent video triggers confirm threats with visual evidence before dispatch, dramatically reducing costly false alarm incidents.",
  },
  {
    icon: Layers,
    title: "One Unified Security Ecosystem",
    text: "Alarms work hand-in-hand with cameras and access control, so every system responds together as one coordinated platform.",
  },
  {
    icon: MonitorSmartphone,
    title: "Manage From Anywhere",
    text: "Arm, disarm, and review alarm events remotely — with custom SMS, email, and mobile app notifications — from any device.",
  },
  {
    icon: RefreshCw,
    title: "Automatic Updates, Always Protected",
    text: "Continuous software enhancements are pushed automatically, keeping your alarm system current without any manual intervention.",
  },
];

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const HERO = "/images/office-lifestyle-2.webp";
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
    title: "Live Video Alarm Monitoring Calgary | Fortified Technologies",
    description: "AI-triggered live video alarms with real-time agent response and loudspeaker talkdown. Stop threats before incidents occur across Calgary and Canada.",
    canonical: "https://fortified-tech.com/services/live-video-alarm",
    ogImage: HERO,
  });

  return (
    <Layout>
      <PageHeader
        title="Live Video Alarm"
        subtitle="Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before and incident can occur."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Live Video Alarm" }]}
      />

      <KeyTakeaways
        heading={<>5 Things to Know<br />About Live Video Alarm</>}
        intro="Live video alarm monitoring combines AI intelligence with human expertise — here's what makes it far more effective than traditional systems."
        items={KEY_TAKEAWAYS}
      />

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
      <SolutionsSection
        heading="Alarm Solutions"
        description="Fortified offers a range of wired and wireless alarm devices to help your business protect its premises as well as its most valuable assets. Advanced alarms allow you to proactively de-escalate a situation before damage is done, helping to preserve the integrity of your site in a way traditional alarm solutions can't."
        solutions={SOLUTIONS}
        secondaryCta={{ label: "Connect Now", href: "/contact-us" }}
        cardLayout="stack"
      />

      {/* FAQ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
            <FadeIn>
              <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>Frequently Asked Questions</p>
              <h2 className="font-display uppercase mb-5" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,44px)", lineHeight: 1.05 }}>
                Common Questions<br />About Live Video Alarm
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "15px", lineHeight: 1.75 }}>
                Here are the questions we hear most often from businesses exploring live video alarm monitoring for the first time.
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
