import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";

export default function Industries() {
  useSEO({
    title: "Industries We Serve | Fortified Technologies",
    description: "Fortified Technologies delivers expert security and connectivity solutions across oil & gas, education, healthcare, property management, construction, and more.",
  });

  const industries = [
    { title: "Corporate Offices", desc: "Improve workplace safety, simplify visitor flow, and strengthen connectivity so your teams stay productive and your standards stay consistent." },
    { title: "Healthcare Facilities", desc: "Maintain a secure, compliant environment using connected video, access control, and air quality monitoring that supports patient care." },
    { title: "Educational Institutions", desc: "Create a safer, more connected campus with smart security tools like site-wide surveillance, emergency communication, and reliable network infrastructure." },
    { title: "Retail & Commercial Spaces", desc: "Protect your spaces, understand traffic patterns, and improve operations with integrated security and workplace management." },
    { title: "Nonprofits & Community", desc: "Protect your people and spaces while using resources wisely. Affordable, scalable solutions help you stay secure without losing focus on your mission." }
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Solutions" }, { label: "Industries" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Industries</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto">
              Fortified Technologies provides tailored security and connectivity solutions for a wide range of industries.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="space-y-6">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-muted p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center border border-border/50 hover:border-accent transition-colors group">
                  <div className="flex-grow">
                    <h3 className="text-2xl font-display text-primary mb-4">{ind.title}</h3>
                    <p className="text-muted-foreground font-sans text-lg">{ind.desc}</p>
                  </div>
                  <Button variant="outline" className="group-hover:bg-primary group-hover:text-white shrink-0" asChild>
                    <Link to="/contact-us">Learn More</Link>
                  </Button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
