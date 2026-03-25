import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";

export default function OurPartners() {
  useSEO({
    title: "Our Partners | Fortified Technologies",
    description: "Fortified Technologies partners with industry-leading technology vendors to deliver best-in-class security and connectivity solutions.",
  });

  const techPartners = ["Schneider Electric", "Eaton", "APC", "Jabra GN", "Yealink", "Microsoft Teams", "Zoom", "Fluke", "Leviton", "Panduit", "Avaya", "Verkada", "Grandstream", "Ubiquiti"];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Our Partners" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Our Partners</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto mb-10">
              Navigating security and connectivity technology can be complex. That's why we don't expect you to do it alone.
            </p>
            <Button variant="accent" size="lg" asChild><Link to="#tech-partners">Discover Now</Link></Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background" id="tech-partners">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary">Technology Partners</h2>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-4">
            {techPartners.map((partner, i) => (
              <FadeIn key={i} delay={i * 0.02}>
                <div className="bg-muted px-8 py-6 rounded-xl border border-border/50 font-display text-primary/80 uppercase tracking-widest text-lg min-w-[200px] text-center hover:border-accent hover:text-primary transition-colors shadow-sm">
                  {partner}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted border-y border-border">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="space-y-24">
            {[
              { name: "Verkada Security Solutions", desc: "You gain access to Verkada's smart security platform, bringing video surveillance, access control, and workplace management together in one unified system." },
              { name: "Ubiquiti Networking", desc: "You gain high-performance networking designed to keep your systems connected, stable, and responsive." },
              { name: "Panduit Infrastructure", desc: "You build a dependable foundation for your security and IT systems with industry-leading cabling and physical infrastructure." }
            ].map((p, i) => (
              <FadeIn key={i} delay={0.1}>
                <div className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                  <div className="flex-1 w-full h-64 bg-background border border-border rounded-2xl flex items-center justify-center">
                    <span className="font-display text-4xl text-primary/20 uppercase">{p.name}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-display text-primary mb-6">{p.name}</h3>
                    <p className="text-lg text-muted-foreground font-sans mb-8 leading-relaxed">{p.desc}</p>
                    <Button variant="outline" asChild><Link to="/contact-us">Contact Us</Link></Button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
