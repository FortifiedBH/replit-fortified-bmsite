import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";

export default function FaqGlossary() {
  useSEO({
    title: "FAQ & Glossary | Fortified Technologies",
    description: "Answers to common questions about security systems, connectivity, and smart building technology. Explore our glossary of industry terms.",
  });

  const faqs = [
    { q: "What services does Fortified Technologies offer?", a: "Fortified Technologies specializes in technology optimization with rigorous testing across physical security, communications, and networking. Services include Video Surveillance, Access Control, Intercom Systems, Environmental Monitoring, Workplace/Guest Management, Structured Cabling, Networking, and Wireless Connectivity Solutions." },
    { q: "What industries do you serve?", a: "The company provides cutting-edge security and monitoring solutions for: Oil/Gas, Alternative Energy, Warehousing, Education, Non-Profits, Corporations, Automotive, Manufacturing, Property Management, and Construction sectors." },
    { q: "What areas do you operate in?", a: "Headquarters in Calgary, Alberta. Primary service team operates locally. Through partner integrators, coverage extends from Calgary, through Alberta, Western Canada and throughout all provinces, and finally into the United States." },
    { q: "Can your systems integrate with existing technology?", a: "Yes, systems integrate with a variety of back-end infrastructure for seamless transitions. Fortified advocates consolidating hardware/software into a single platform as the key success strategy." },
    { q: "Do you offer installation and support services?", a: "Yes. Our team handles everything from initial consultation and installation to ongoing maintenance and support." }
  ];

  const glossary = [
    { term: "24/7 Monitoring", desc: "Continuous professional alarm system oversight ensuring incidents receive immediate response rather than being missed after-hours." },
    { term: "Access Control", desc: "System managing entry authorization using keycards, mobile credentials, and biometric scanners." },
    { term: "AI Surveillance", desc: "Security cameras that use artificial intelligence to automatically detect people, vehicles, and unusual activity in real time." },
    { term: "Cloud-Managed Video", desc: "Video systems managed through cloud platforms rather than on-site servers, eliminating NVRs." },
    { term: "CPTED", desc: "Crime Prevention Through Environmental Design: Security strategy that reduces crime through layout, visibility, access control, and design." }
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Resources" }, { label: "FAQ & Glossary" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">FAQ & Glossary</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto">
              Clear answers for technology professionals seeking precise information about security and connectivity solutions.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full mb-24">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>

          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-10">Technology Glossary</h2>
            <div className="space-y-8">
              {glossary.map((item, i) => (
                <div key={i} className="border-l-4 border-accent pl-6 py-2">
                  <h3 className="text-xl font-display text-primary mb-2">{item.term}</h3>
                  <p className="text-muted-foreground font-sans">{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
