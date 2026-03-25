import { Layout } from "@/components/Layout";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function ThankYou() {
  useSEO({
    title: "Thank You | Fortified Technologies",
    description: "Thank you for reaching out. Our team will be in touch shortly.",
    noindex: true,
  });

  return (
    <Layout>
      <section
        className="min-h-[70vh] flex items-center justify-center py-20"
        style={{ background: STEEL }}
      >
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeIn>
            <div
              className="w-20 h-20 mx-auto mb-8 flex items-center justify-center"
              style={{ background: VOLT, borderRadius: "50%" }}
            >
              <CheckCircle2 className="w-10 h-10" style={{ color: NAVY }} />
            </div>
            <h1
              className="font-display uppercase mb-6"
              style={{ color: NAVY, fontSize: "clamp(2rem,4vw,48px)", lineHeight: 1.05 }}
            >
              Thank You
            </h1>
            <p
              className="font-sans mb-10 max-w-xl mx-auto"
              style={{ color: "rgba(0,0,0,0.65)", fontSize: "18px", lineHeight: 1.6 }}
            >
              We've received your request. Our team will be in touch shortly to discuss how we can support your business.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: NAVY, color: STEEL, borderRadius: "6px" }}
            >
              Return Home
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
