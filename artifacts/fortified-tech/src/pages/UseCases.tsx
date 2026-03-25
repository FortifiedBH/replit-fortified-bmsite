import { useState } from "react";
import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";
const CASE_IMAGE = "https://fortified-tech.com/wp-content/uploads/2025/11/201201_Dome_MentalHealthInSitu03_R1.jpg";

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
    metric: "30%",
    metricSub: "within 6 months",
    metricLabel: "reduce security incidents",
    desc: "A financial firm implemented our Video Security and Access Control systems, reducing security incidents by 30% within six months.",
  },
  {
    tab: "Ensuring Safety in Schools",
    metric: "Faster",
    metricSub: "emergency response",
    metricLabel: "improving safety protocols",
    desc: "Our Intercom and Alarm Systems helped a school district achieve faster emergency response times, improving safety protocols and staff readiness.",
  },
  {
    tab: "Logistics Operations",
    metric: "Zero",
    metricSub: "downtime",
    metricLabel: "despite internet outages",
    desc: "A logistics company utilized our LTE Connectivity Solutions, ensuring zero downtime during critical operations despite internet outages.",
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
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Real-World Applications of Security Expertise" }]} />

      <section className="py-14 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-display uppercase mb-4 leading-tight" style={{ color: "#001F3E" }}>
              Real-World Applications of Security Expertise
            </h1>
            <p className="font-sans text-base max-w-2xl" style={{ color: "rgba(0,0,0,0.55)" }}>
              Our solutions adapt to a variety of real-world scenarios, providing practical benefits and enhancing operational efficiency across multiple environments.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-[420px_1fr] gap-12 items-start">
            <FadeIn>
              <p className="text-xs font-display uppercase tracking-widest mb-3" style={{ color: "rgba(0,0,0,0.40)" }}>Use Cases</p>
              <h2 className="text-3xl md:text-4xl font-display uppercase mb-6" style={{ color: "#001F3E" }}>Real World Applications</h2>
              <div className="relative">
                <img
                  src={CASE_IMAGE}
                  alt="Security technology in use"
                  className="w-full h-72 object-cover rounded-sm"
                />
                <div className="absolute bottom-0 left-0 right-0 m-4 rounded-sm p-5" style={{ backgroundColor: "#E0F479" }}>
                  <h3 className="font-display text-sm uppercase tracking-wider mb-3" style={{ color: "#001F3E" }}>Our Core Values</h3>
                  <ul className="space-y-1 mb-4">
                    {["Integrity", "Innovation & Quality", "Customer Focus"].map((v) => (
                      <li key={v} className="flex items-center gap-2 font-sans text-sm" style={{ color: "#001F3E" }}>
                        <Check className="w-4 h-4 shrink-0" style={{ color: "#001F3E" }} />
                        {v}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/resources/about-us"
                    className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider px-4 py-2 rounded"
                    style={{ backgroundColor: "#001F3E", color: "#F4F5F1" }}
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="font-sans text-sm mb-6" style={{ color: "rgba(0,0,0,0.55)" }}>
                Below are some key use cases demonstrating how Fortified Technologies can help.
              </p>
              <Accordion type="single" collapsible defaultValue="case-0" className="w-full">
                {useCases.map((c, i) => (
                  <AccordionItem key={i} value={`case-${i}`} style={{ borderColor: "rgba(0,0,0,0.12)" }}>
                    <AccordionTrigger className="font-display uppercase tracking-wide text-sm text-left hover:no-underline" style={{ color: "#001F3E" }}>
                      {c.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pb-2">
                        <div>
                          <span className="font-display text-xs uppercase tracking-widest" style={{ color: "#001F3E" }}>Challenge:</span>
                          <p className="font-sans text-sm mt-1" style={{ color: "rgba(0,0,0,0.65)" }}>{c.challenge}</p>
                        </div>
                        <div>
                          <span className="font-display text-xs uppercase tracking-widest" style={{ color: "#001F3E" }}>Solution:</span>
                          <p className="font-sans text-sm mt-1" style={{ color: "rgba(0,0,0,0.65)" }}>{c.solution}</p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-10 overflow-hidden" style={{ backgroundColor: "#001F3E" }}>
        <div className="flex gap-8 items-center justify-center flex-wrap opacity-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <img key={i} src={BRAND_ICON} alt="" className="h-16 w-16 select-none pointer-events-none" aria-hidden="true" />
          ))}
        </div>
      </section>

      <section className="py-24" style={{ backgroundColor: "#F4F5F1" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <div className="flex flex-wrap gap-2 border-b" style={{ borderColor: "rgba(0,0,0,0.12)" }}>
              {stories.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStory(i)}
                  className="font-display text-xs uppercase tracking-wider pb-3 px-1 border-b-2 transition-colors"
                  style={{
                    borderBottomColor: activeStory === i ? "#001F3E" : "transparent",
                    color: activeStory === i ? "#001F3E" : "rgba(0,0,0,0.45)",
                    marginBottom: "-1px",
                  }}
                >
                  {s.tab}
                </button>
              ))}
            </div>
          </FadeIn>

          <FadeIn key={activeStory}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col items-start gap-4">
                <img src={BRAND_ICON} alt="Fortified Technologies" className="h-14 w-14" />
                <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.60)" }}>
                  {stories[activeStory].desc}
                </p>
                <Button asChild>
                  <Link to="/contact-us">Connect Us Now</Link>
                </Button>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="text-6xl md:text-7xl font-display" style={{ color: "#001F3E" }}>
                  {stories[activeStory].metric}
                </span>
                <span className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.50)" }}>
                  {stories[activeStory].metricSub}
                </span>
                <div className="mt-4 px-4 py-2 rounded text-xs font-display uppercase tracking-wider" style={{ backgroundColor: "#E0F479", color: "#001F3E" }}>
                  {stories[activeStory].metricLabel}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#001F3E" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display uppercase mb-4 text-white">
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

      <section className="py-16 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-display uppercase mb-3" style={{ color: "#001F3E" }}>Stay Informed</h2>
              <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.55)" }}>
                Get the latest technology and security insights delivered to your inbox
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <form
                className="flex gap-3"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 border px-4 py-2 text-sm font-sans rounded focus:outline-none focus:ring-1"
                  style={{ borderColor: "rgba(0,0,0,0.20)", color: "#001F3E" }}
                />
                <Button type="submit">Subscribe</Button>
              </form>
              <p className="text-xs font-sans mt-2" style={{ color: "rgba(0,0,0,0.40)" }}>
                By subscribing, you agree to our privacy policy
              </p>
            </FadeIn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
