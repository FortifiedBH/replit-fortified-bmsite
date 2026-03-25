import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, HelpCircle, Users, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function Resources() {
  useSEO({
    title: "Resources | Fortified Technologies",
    description: "Access guides, FAQs, and expert resources on security, connectivity, and smart building technology from Fortified Technologies.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Resources" }]} />
      
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-display text-white mb-6">Resources</h1>
            <p className="text-xl text-white/80 font-sans max-w-3xl mx-auto">
              Delivering confidence, security, and reliability where it matters most.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <Link to="/resources/about-us">
                <Card className="h-full hover:border-accent group bg-muted cursor-pointer transition-colors">
                  <CardContent className="p-8 text-center">
                    <Users className="w-12 h-12 text-primary mx-auto mb-6 group-hover:text-accent transition-colors" />
                    <h3 className="text-2xl font-display text-primary mb-4">Insights About Us</h3>
                    <p className="text-muted-foreground font-sans mb-8">Learn the story behind Fortified Technologies and our commitment to innovation</p>
                    <span className="text-accent font-display uppercase text-sm tracking-wider flex items-center justify-center">Learn More <ArrowRight className="w-4 h-4 ml-2" /></span>
                  </CardContent>
                </Card>
              </Link>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <Link to="/blog">
                <Card className="h-full hover:border-accent group bg-muted cursor-pointer transition-colors">
                  <CardContent className="p-8 text-center">
                    <BookOpen className="w-12 h-12 text-primary mx-auto mb-6 group-hover:text-accent transition-colors" />
                    <h3 className="text-2xl font-display text-primary mb-4">Blog</h3>
                    <p className="text-muted-foreground font-sans mb-8">Latest insights on security and connectivity trends and industry news</p>
                    <span className="text-accent font-display uppercase text-sm tracking-wider flex items-center justify-center">Read Now <ArrowRight className="w-4 h-4 ml-2" /></span>
                  </CardContent>
                </Card>
              </Link>
            </FadeIn>

            <FadeIn delay={0.3}>
              <Link to="/resources/faq-glossary">
                <Card className="h-full hover:border-accent group bg-muted cursor-pointer transition-colors">
                  <CardContent className="p-8 text-center">
                    <HelpCircle className="w-12 h-12 text-primary mx-auto mb-6 group-hover:text-accent transition-colors" />
                    <h3 className="text-2xl font-display text-primary mb-4">FAQ and Glossary</h3>
                    <p className="text-muted-foreground font-sans mb-8">Quick answers to complex technology questions and industry terms</p>
                    <span className="text-accent font-display uppercase text-sm tracking-wider flex items-center justify-center">Explore Now <ArrowRight className="w-4 h-4 ml-2" /></span>
                  </CardContent>
                </Card>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
