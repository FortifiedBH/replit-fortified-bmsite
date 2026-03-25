import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle2, ShieldCheck, Zap, Activity, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export interface ServiceLayoutProps {
  title: string;
  heading: string;
  tagline: string;
  introHeading: string;
  introText: string;
  benefits: { title: string; text: string }[];
  solutions: { title: string; text: string }[];
  heroImageText: string;
}

export function ServiceLayout({ title, heading, tagline, introHeading, introText, benefits, solutions, heroImageText }: ServiceLayoutProps) {
  useSEO({
    title: `${title} | Fortified Technologies`,
    description: tagline,
  });

  const icons = [ShieldCheck, Zap, Activity, CheckCircle2];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Services" }, { label: title }]} />
      
      {/* Hero */}
      <section className="relative bg-primary py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <PlaceholderImage text={heroImageText} className="w-full h-full object-cover opacity-20 border-none" />
           <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent"></div>
        </div>
        <div className="max-w-[1300px] mx-auto px-4 relative z-10">
          <FadeIn className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-white mb-6 leading-tight">
              {heading}
            </h1>
            <p className="text-xl text-white/80 font-sans mb-8 leading-relaxed border-l-4 border-accent pl-6">
              {tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="accent" asChild><Link to="/contact-us">Connect Us Now</Link></Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Intro & Benefits */}
      <section className="py-20 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">{introHeading}</h2>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-8">
                {introText}
              </p>
              <Button variant="outline" asChild><Link to="/contact-us">Speak to an Expert</Link></Button>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit, i) => {
                  const Icon = icons[i % icons.length];
                  return (
                    <div key={i} className="bg-muted p-6 rounded-2xl border border-border">
                      <Icon className="w-8 h-8 text-accent mb-4" />
                      <h4 className="font-display text-lg text-primary mb-2">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground font-sans">{benefit.text}</p>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-muted">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">Solutions Built For You</h2>
            <p className="text-lg text-muted-foreground font-sans">Discover comprehensive features designed for operational excellence.</p>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((sol, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full flex flex-col group border-border/50 hover:border-accent/50 bg-background">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <span className="font-display text-primary text-xl">{i + 1}</span>
                    </div>
                    <CardTitle>{sol.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <p className="text-muted-foreground font-sans mb-8">{sol.text}</p>
                    <Link to="/contact-us" className="text-accent hover:text-primary font-display tracking-wider text-sm flex items-center transition-colors uppercase">
                      Discover Now <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-primary relative overflow-hidden clip-path-slant mt-[-4rem] pt-32">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,theme(colors.accent)_0%,transparent_70%)]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl font-display text-white mb-6">Elevate Security. Simplify Management. Start Today.</h2>
            <p className="text-xl text-white/80 font-sans mb-10">Find out how Fortified Technologies can raise your business' security and connectivity.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="accent" size="lg" asChild><Link to="/contact-us">Build A Quote</Link></Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary" size="lg" asChild>
                <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">Book Virtual Call</a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
