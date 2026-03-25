import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

export default function UseCases() {
  const cases = [
    { title: "Emergency Response & Management", chal: "Managing emergencies quickly and effectively with clear communication.", sol: "With integrated alarms and intercoms on the Command Platform, you get faster alerts and coordinated response capability that helps protect people and reduce risk." },
    { title: "Enhancing School Safety", chal: "Keeping students and staff safe while improving visibility and communication across campus.", sol: "By deploying video surveillance, access control, and emergency intercoms, you strengthen safety protocols and get reliable tools to respond faster." },
    { title: "Streamlining Guest Management", chal: "Welcoming visitors and managing resources without friction or confusion.", sol: "With modern guest management and workplace tools, you make check-in simple and efficient while getting better use of desks, rooms, and shared space." },
    { title: "Business Continuity During Outages", chal: "Keeping operations running when your network goes down.", sol: "With LTE connectivity solutions, you stay up and running even during internet outages so revenue, service, and productivity don't pause." },
    { title: "Crime Prevention Through Design", chal: "Reducing crime and safety risks through smarter design.", sol: "With a CPTED assessment and strategic changes like improved lighting, surveillance, and access control, you make environments safer." }
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Use Cases" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Real-World Applications</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto">
              Our solutions adapt to a variety of real-world scenarios, providing practical benefits and enhancing operational efficiency across multiple environments.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <FadeIn>
            <Accordion type="single" collapsible className="w-full">
              {cases.map((c, i) => (
                <AccordionItem key={i} value={`case-${i}`}>
                  <AccordionTrigger className="text-xl">{c.title}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      <p><strong className="text-primary font-display uppercase text-xs tracking-widest">Challenge:</strong> <span className="block mt-1">{c.chal}</span></p>
                      <p><strong className="text-accent font-display uppercase text-xs tracking-widest">Solution:</strong> <span className="block mt-1">{c.sol}</span></p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary">Success Stories</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Streamlining Corporate Security", stat: "30% reduction", desc: "in security incidents within 6 months" },
              { title: "Ensuring Safety in Schools", stat: "Faster response", desc: "improving safety protocols and readiness" },
              { title: "Logistics Operations", stat: "Zero downtime", desc: "despite internet outages with LTE backup" }
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full border-none shadow-md">
                  <CardContent className="p-8 text-center flex flex-col items-center justify-center">
                    <h3 className="font-display text-xl text-primary mb-6">{s.title}</h3>
                    <span className="text-4xl font-display text-accent block mb-2">{s.stat}</span>
                    <p className="text-muted-foreground font-sans">{s.desc}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
