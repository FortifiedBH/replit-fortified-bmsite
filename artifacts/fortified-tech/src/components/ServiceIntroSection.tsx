import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./AnimatedSection";

const NAVY = "#001F3E";
const VOLT = "#E0F479";

interface ServiceIntroSectionProps {
  tag?: string;
  heading: string;
  body: string;
  ctaText?: string;
  ctaTo?: string;
  image: string;
  imageAlt?: string;
  background?: string;
}

export function ServiceIntroSection({
  tag = "What We Do",
  heading,
  body,
  ctaText = "Connect Us Now",
  ctaTo = "/contact-us",
  image,
  imageAlt = "",
  background = "#ffffff",
}: ServiceIntroSectionProps) {
  return (
    <section className="pt-20 pb-28" style={{ background }}>
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <FadeIn>
            <img
              src={image}
              alt={imageAlt || heading}
              className="w-full object-cover"
              style={{ borderRadius: "6px", maxHeight: "500px" }}
              loading="lazy"
            />
          </FadeIn>
          <FadeIn delay={0.12}>
            <span
              className="inline-block font-sans text-xs mb-4 px-3 py-1 border"
              style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}
            >
              {tag}
            </span>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
            >
              {heading}
            </h2>
            <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
              {body}
            </p>
            <Link
              to={ctaTo}
              className="inline-flex w-fit items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              {ctaText} <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
