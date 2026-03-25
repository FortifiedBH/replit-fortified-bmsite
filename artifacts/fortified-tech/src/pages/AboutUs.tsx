import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Target, Flag, ShieldCheck, Zap, HeartHandshake, CheckCircle } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function AboutUs() {
  useSEO({
    title: "About Us | Fortified Technologies",
    description: "Fortified Technologies is a leading provider of smart security, connectivity, and building technology solutions. Learn about our mission, values, and expert team.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "About Us" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">About Us</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto">
              Three decades of unwavering commitment to technological excellence. We solve complex challenges with precision and clarity.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-8">
            <div className="flex justify-center gap-8 flex-wrap">
              {["Integrity", "Innovation & Quality", "Customer Focus"].map((value, i) => (
                <span key={i} className="text-lg font-display text-primary bg-muted px-6 py-3 rounded-full border border-border">{value}</span>
              ))}
            </div>
            <div className="mt-8">
              <Button asChild><Link to="/services/proactive-security">Explore Our Services</Link></Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2 className="text-4xl font-display text-primary mb-6">Helping You Navigate Technology Since 1995.</h2>
              <div className="prose prose-lg text-muted-foreground font-sans">
                <p>Fortified Technologies is a next-generation technology partner with a 30-year legacy of helping businesses evolve, innovate, and lead. Founded in Calgary as a small family-run operation, we've grown into a national powerhouse trusted by organizations across Canada to deliver future-ready solutions in security, networking, infrastructure, and communication.</p>
                <p>We specialize in building fully integrated systems that do more than just work. They pay you back every day through increased security, seamless connectivity, scalable growth, and a clear technology roadmap. Our systems are designed to eliminate vendor chaos, poor support, and patchwork upgrades so you can focus on running your business with confidence.</p>
                <p>We offer cutting-edge technology paired with world-class service. Every project is delivered to the highest installation standards and backed by responsive, human support because our success is built on decades of earned trust.</p>
                <p>As a long-term partner, we don't just meet today's needs, we help you future-proof for tomorrow.</p>
              </div>
              <div className="flex gap-4 mt-8">
                <Button asChild><Link to="/services/proactive-security">Products & Services</Link></Button>
                <Button variant="outline" asChild><Link to="/contact-us">Connect With Us</Link></Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">Our Mission Drives Every Solution we Create</h2>
            <p className="text-lg text-muted-foreground font-sans max-w-3xl mx-auto">We transform complex technological challenges into strategic advantages for businesses across Canada. Our approach goes beyond technology — we deliver integrated solutions that unlock potential and drive sustainable growth.</p>
          </FadeIn>
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="bg-background p-8 rounded-2xl border border-border h-full">
                <Target className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-2xl font-display text-primary mb-3">Our Mission</h3>
                <p className="font-sans text-muted-foreground">To provide businesses with reliable, integrated solutions that enhance security, improve operational efficiency, and support long-term growth.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-primary p-8 rounded-2xl h-full">
                <Flag className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-2xl font-display text-white mb-3">Our Vision</h3>
                <p className="font-sans text-white/80">To be recognized as a leader in technology-driven solutions, known for our expertise, exceptional service, and commitment to our clients' success.</p>
              </div>
            </FadeIn>
          </div>
          <FadeIn className="text-center mt-10">
            <Button asChild><Link to="/services/proactive-security">Explore Our Services</Link></Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">Your Local Security Partner</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Integrity in Action", text: "Building trust through honest and transparent communication." },
              { icon: Zap, title: "Innovation Drives Us", text: "Embracing new technologies and approaches to deliver the best solutions." },
              { icon: HeartHandshake, title: "Customer Focus", text: "Putting clients at the center of everything we do." },
              { icon: CheckCircle, title: "Uncompromising Standards", text: "Upholding the highest standards in every project." }
            ].map((v, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full border-border/50 text-center">
                  <CardContent className="p-8">
                    <div className="mx-auto w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6 text-accent">
                      <v.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-display text-xl text-primary mb-3">{v.title}</h4>
                    <p className="text-sm text-muted-foreground font-sans">{v.text}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,theme(colors.accent)_0%,transparent_70%)]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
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
