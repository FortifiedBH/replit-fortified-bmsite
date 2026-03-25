import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Star, Quote } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function Customers() {
  useSEO({
    title: "Our Customers | Fortified Technologies",
    description: "Discover how Fortified Technologies has helped businesses across multiple industries with smart security, connectivity, and building technology solutions.",
  });

  const partners = [
    "Kensington Properties", "West Direct Express", "Birch Mountain", "Whitecap Resources", 
    "FMC", "McDaniel", "CoolIt Systems", "Denvr Dataworks", "Wolseley", "Partners Development",
    "Melcor", "Aspen Properties", "Borger", "UofC Properties Group", "Foothills County",
    "Town of Canmore", "Ursataur Capital", "St. Mary's University", "Trinity Christian",
    "Glenmore Christian Academy", "Providence", "Calgary Dream Centre", "Spruce Meadows",
    "Diocese of Calgary", "St. Anthony's Church", "Rocky View Schools", "Strathcona Tweedsmuir",
    "Tanbridge Academy", "Master's Academy"
  ];

  const testimonials = [
    { name: "Kurtis N", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable." },
    { name: "Greg F", text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support." },
    { name: "Breck C.", text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system..." },
    { name: "Dennis C.", comp: "Aztec Engineering", text: "Very professional and was able to get the done job quickly and correctly." },
    { name: "Turner V.", comp: "Executive Director, TCS", text: "Tom, Cameron, and Josh have done a great job helping us revise and refine our communications set-up and strategy." },
    { name: "Aztec Engineering", text: "Cameron and Josh were amazing to work with, the work they did was immaculate and very impressive, very clean and concise." },
    { name: "Andrew K.", text: "Friendly, knowledgeable and quick to respond. I would highly recommend them to anyone needing this type of service." },
    { name: "J M", text: "We recently implemented a new phone system at our office and the whole transition was very smooth and professional." },
    { name: "Trevor H.", text: "This company was absolutely fantastic to deal with, from the office staff to the crew that came out to do the install." }
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Customers" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">What Our Customers Are Saying</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto">
              Our clients span various industries, all benefiting from the tailored solutions and exceptional support offered by Fortified Technologies.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary">Partners Who Power Our Technology Ecosystem</h2>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-4">
            {partners.map((partner, i) => (
              <FadeIn key={i} delay={i * 0.02}>
                <div className="bg-muted px-6 py-4 rounded-xl border border-border/50 font-display text-primary/70 uppercase tracking-widest text-sm hover:border-accent hover:text-primary hover:bg-accent/10 transition-colors">
                  {partner}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted border-t border-border">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">What Our Clients Say</h2>
            <div className="flex items-center justify-center gap-2 text-accent font-display text-2xl">
              5.0 STARS <div className="flex"><Star className="fill-accent w-6 h-6"/><Star className="fill-accent w-6 h-6"/><Star className="fill-accent w-6 h-6"/><Star className="fill-accent w-6 h-6"/><Star className="fill-accent w-6 h-6"/></div>
            </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Card className="h-full bg-background border-none shadow-md">
                  <CardContent className="p-8 flex flex-col h-full">
                    <Quote className="w-10 h-10 text-accent/30 mb-4" />
                    <p className="font-sans text-muted-foreground leading-relaxed italic mb-8 flex-grow">"{t.text}"</p>
                    <div>
                      <div className="flex mb-2"><Star className="w-4 h-4 fill-accent text-accent"/><Star className="w-4 h-4 fill-accent text-accent"/><Star className="w-4 h-4 fill-accent text-accent"/><Star className="w-4 h-4 fill-accent text-accent"/><Star className="w-4 h-4 fill-accent text-accent"/></div>
                      <p className="font-display text-primary uppercase tracking-wider">{t.name}</p>
                      {t.comp && <p className="text-xs font-sans text-muted-foreground">{t.comp}</p>}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-center clip-path-slant relative -mt-12 pt-32">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <FadeIn>
            <h2 className="text-4xl font-display text-white mb-6">Elevate Security. Simplify Management. Start Today.</h2>
            <p className="text-xl text-white/80 font-sans mb-10">Find out how Fortified Technologies can raise your business' security and connectivity.</p>
            <Button variant="accent" size="lg" asChild><Link to="/contact-us">Get In Touch</Link></Button>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
