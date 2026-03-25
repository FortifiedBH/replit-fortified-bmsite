import { Layout } from "@/components/Layout";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function ThankYou() {
  useSEO({
    title: "Thank You | Fortified Technologies",
    description: "Thank you for reaching out. Our team will be in touch shortly.",
    noindex: true,
  });

  return (
    <Layout>
      <section className="min-h-[70vh] bg-background flex items-center justify-center py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-dots z-0"></div>
        <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-primary mb-6">Thank You</h1>
            <p className="text-xl text-muted-foreground font-sans mb-10">
              We've received your request. Secure your future with expert technology solutions tailored to your unique business needs. Our team will be in touch shortly.
            </p>
            <Button size="lg" asChild><Link to="/">Return Home</Link></Button>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
