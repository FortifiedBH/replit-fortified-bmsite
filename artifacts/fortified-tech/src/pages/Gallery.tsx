import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";

export default function Gallery() {
  useSEO({
    title: "Project Gallery | Fortified Technologies",
    description: "Browse our gallery of completed security, connectivity, and smart building technology installations across a range of industries.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Gallery" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Elevate Security. Simplify Management. Start Today.</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto mb-10">
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Button variant="accent" size="lg" asChild><Link to="/contact-us">Get In Touch</Link></Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="aspect-square rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all">
                  <PlaceholderImage text={`Gallery Image ${i + 1}`} className="w-full h-full" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
