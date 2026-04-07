import { useState } from "react";
import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const BRAND_ICON = "/images/brand-icon.png";
const CASE_IMAGE = "/images/mental-health-02.jpg";

const useCases = [
  {
    title: "Emergency Response & Management",
    challenge: "Managing emergencies quickly and effectively with clear communication.",
    solution: "With integrated alarms and intercoms on the Command Platform, you get faster alerts and coordinated response capability that helps protect people and reduce risk.",
  },
  {
    title: "Enhancing School Safety",
    challenge: "Keeping students and staff safe while improving visibility and communication across campus.",
    solution: "By deploying video surveillance, access control, and emergency intercoms, you strengthen safety protocols and get reliable tools to respond faster when incidents occur.",
  },
  {
    title: "Streamlining Guest Management",
    challenge: "Welcoming visitors and managing resources without friction or confusion.",
    solution: "With modern guest management and workplace tools, you make check-in simple and efficient while getting better use of desks, rooms, and shared space.",
  },
  {
    title: "Business Continuity During Outages",
    challenge: "Keeping operations running when your network goes down.",
    solution: "With LTE connectivity solutions, you stay up and running even during internet outages so revenue, service, and productivity don't pause.",
  },
  {
    title: "Crime Prevention Through Design",
    challenge: "Reducing crime and safety risks through smarter design.",
    solution: "With a CPTED assessment and strategic changes like improved lighting, surveillance, and access control, you make environments safer and deter incidents before they happen.",
  },
];

const stories = [
  {
    tab: "Streamlining Corporate Security",
    desc: "A financial firm implemented our **Video Security** and **Access Control** systems, reducing security incidents by 30% within six months.",
    image: "/images/office-lifestyle-2.jpg",
  },
  {
    tab: "Ensuring Safety in Schools",
    desc: "Our **Intercom** and **Alarm Systems** helped a school district achieve faster emergency response times, improving safety protocols and staff readiness.",
    image: "/images/education.jpg",
  },
  {
    tab: "Logistics Operations",
    desc: "A logistics company utilized our **LTE Connectivity Solutions**, ensuring zero downtime during critical operations despite internet outages.",
    image: "/images/warehouse.jpg",
  },
];

export default function UseCases() {
  useSEO({
    title: "Real-World Applications | Fortified Technologies",
    description: "See how Fortified Technologies delivers measurable security, connectivity, and smart technology outcomes for businesses across industries.",
  });

  const [activeStory, setActiveStory] = useState(0);

  return (
    <Layout>
      <PageHeader
        title="Real-World Applications of Security Expertise"
        subtitle="Our solutions adapt to a variety of real-world scenarios, providing practical benefits and enhancing operational efficiency across multiple environments."
        breadcrumbs={[{ label: "Solutions" }, { label: "Real-World Applications of Security Expertise" }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-start">
            <FadeIn>
              <p
                className="inline-flex w-fit self-start font-sans text-[11px] mb-3 px-2.5 py-1"
                style={{ background: "#F1F1F1", color: "rgba(0,31,62,0.68)", borderRadius: "3px" }}
              >
                Use Cases
              </p>
              <h2 className="font-display uppercase mb-8 leading-tight" style={{ color: NAVY, fontSize: "clamp(1.8rem,3vw,42px)" }}>
                Real World Applications
              </h2>
              <div className="relative">
                <img
                  src={CASE_IMAGE}
                  alt="Security technology in use"
                  className="w-full object-cover rounded-sm"
                  style={{ height: "380px" }}
                />
                <div
                  className="absolute bottom-0 right-0 m-4 rounded-sm p-5"
                  style={{ backgroundColor: VOLT, maxWidth: "230px" }}
                >
                  <p
                    className="font-sans font-bold text-sm mb-3"
                    style={{ color: NAVY }}
                  >
                    Our Core Values
                  </p>
                  <ul className="space-y-2 mb-4">
                    {["Integrity", "Innovation & Quality", "Customer Focus"].map((v) => (
                      <li key={v} className="flex items-center gap-2 font-sans text-[15px]" style={{ color: NAVY }}>
                        <Check className="w-4 h-4 shrink-0" style={{ color: NAVY }} />
                        {v}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/resources/about-us"
                    className="inline-flex items-center gap-2 font-sans font-semibold text-sm px-4 py-3 rounded transition-opacity hover:opacity-80"
                    style={{ backgroundColor: NAVY, color: "#ffffff", minWidth: "180px" }}
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="font-sans text-sm mb-8 leading-relaxed" style={{ color: "rgba(0,0,0,0.55)" }}>
                Below are some key use cases demonstrating how Fortified Technologies can help.
              </p>
              <Accordion type="single" collapsible defaultValue="case-0" className="w-full rounded-md border border-black/10 bg-white">
                {useCases.map((c, i) => (
                  <AccordionItem key={i} value={`case-${i}`} className="px-6 first:pt-4 last:pb-2" style={{ borderColor: "rgba(0,0,0,0.12)" }}>
                    <AccordionTrigger
                      className="font-sans normal-case tracking-normal font-bold text-[15px] text-left hover:no-underline py-5"
                      style={{ color: NAVY }}
                    >
                      {c.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pb-6 pt-4 border-t border-black/10">
                        <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.70)" }}>
                          <span className="font-bold" style={{ color: NAVY }}>Challenge:</span>{" "}
                          {c.challenge}
                        </p>
                        <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.70)" }}>
                          <span className="font-bold" style={{ color: NAVY }}>Solution:</span>{" "}
                          {c.solution}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </div>
      </section>

      <section>
        <div
          className="w-full py-14 flex items-center justify-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,31,62,0.82), rgba(0,31,62,0.82)), url(/images/pattern-bg.png)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h2
            className="font-display uppercase tracking-widest text-center"
            style={{ color: "#ffffff", fontSize: "clamp(1.6rem,3vw,40px)", letterSpacing: "0.12em" }}
          >
            Success Stories
          </h2>
        </div>

        <div style={{ backgroundColor: STEEL }}>
          <div className="max-w-[1300px] mx-auto px-6">
            <div className="flex border-b pt-6" style={{ borderColor: "rgba(0,0,0,0.12)" }}>
              {stories.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStory(i)}
                  className="font-sans text-sm pb-4 px-6 border-b-2 transition-all"
                  style={{
                    borderBottomColor: activeStory === i ? NAVY : "transparent",
                    color: activeStory === i ? NAVY : "rgba(0,0,0,0.45)",
                    fontWeight: activeStory === i ? 700 : 400,
                    marginBottom: "-1px",
                  }}
                >
                  {s.tab}
                </button>
              ))}
            </div>

            <FadeIn key={activeStory} delay={0.05}>
              <div className="grid lg:grid-cols-2 gap-16 items-center py-14">
                <div className="flex flex-col justify-between h-full">
                  <p className="font-sans text-base leading-relaxed" style={{ color: "rgba(0,0,0,0.70)" }}>
                    {stories[activeStory].desc.split(/\*\*(.+?)\*\*/).map((part, j) =>
                      j % 2 === 1
                        ? <strong key={j} style={{ color: NAVY }}>{part}</strong>
                        : part
                    )}
                  </p>
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 self-start mt-10 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                    style={{ background: VOLT, color: NAVY, borderRadius: "4px" }}
                  >
                    Connect Us Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="relative">
                  <img
                    src={stories[activeStory].image}
                    alt={stories[activeStory].tab}
                    className="w-full object-cover rounded-sm"
                    style={{ height: "340px" }}
                  />
                  <div
                    className="absolute top-4 left-4 flex items-center justify-center rounded-full"
                    style={{ width: "48px", height: "48px", backgroundColor: VOLT }}
                  >
                    <img src={BRAND_ICON} alt="Fortified" className="w-7 h-7 object-contain" />
                  </div>
                  <div
                    className="absolute bottom-4 right-4 rounded-sm p-5"
                    style={{ backgroundColor: VOLT, maxWidth: "230px" }}
                  >
                    <p className="font-sans font-bold text-sm mb-3" style={{ color: NAVY }}>
                      Our Core Values
                    </p>
                    <ul className="space-y-2 mb-4">
                      {["Integrity", "Innovation & Quality", "Customer Focus"].map((v) => (
                        <li key={v} className="flex items-center gap-2 font-sans text-[15px]" style={{ color: NAVY }}>
                          <Check className="w-4 h-4 shrink-0" style={{ color: NAVY }} />
                          {v}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/resources/about-us"
                      className="inline-flex items-center gap-2 font-sans font-semibold text-sm px-4 py-3 rounded transition-opacity hover:opacity-80"
                      style={{ backgroundColor: NAVY, color: "#ffffff", minWidth: "180px" }}
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(/images/cta-bg.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-6 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-4"
              style={{ color: STEEL, fontSize: "clamp(1.6rem,3.2vw,42px)", lineHeight: 1.15 }}
            >
              Elevate Security. Simplify Management. Start Today.
            </h2>
            <p className="font-sans text-sm mb-8" style={{ color: "rgba(255,255,255,0.60)" }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Button asChild>
              <Link to="/contact-us">Get In Touch</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
