import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ChevronRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useState, type SyntheticEvent } from "react";

function Img({ src, alt, className, ...rest }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!failed) {
      setFailed(true);
      (e.target as HTMLImageElement).style.display = "none";
    }
  };
  return <img src={src} alt={alt} className={className} loading="lazy" onError={handleError} {...rest} />;
}

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export interface ServiceLayoutProps {
  title: string;
  heading: string;
  tagline: string;
  heroImage?: string;
  introHeading: string;
  introText: string;
  benefits: { title: string; text: string }[];
  solutions: { title: string; text: string }[];
  heroImageText?: string;
}

export function ServiceLayout({
  title,
  heading,
  tagline,
  heroImage,
  introHeading,
  introText,
  benefits,
  solutions,
}: ServiceLayoutProps) {
  useSEO({
    title: `${title} | Fortified Technologies`,
    description: tagline,
    ogImage: heroImage,
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Services" }, { label: title }]} />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: "calc(100vh - 70px)",
          background: NAVY,
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        {heroImage && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.35,
            }}
            aria-hidden
          />
        )}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, rgba(0,31,62,0.2) 0%, rgba(0,31,62,0.92) 80%)`,
            backdropFilter: "blur(5px)",
            WebkitBackdropFilter: "blur(5px)",
          }}
        />
        <div className="relative z-10 max-w-[1300px] mx-auto px-4 w-full" style={{ paddingBottom: "4rem" }}>
          <FadeIn>
            <h1
              className="font-display uppercase leading-tight mb-5"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)" }}
            >
              {heading}
            </h1>
            <p
              className="font-sans mb-8"
              style={{
                color: "rgba(244,245,241,0.85)",
                fontSize: "18px",
                lineHeight: 1.65,
                maxWidth: "640px",
                borderLeft: `3px solid ${VOLT}`,
                paddingLeft: "1.25rem",
              }}
            >
              {tagline}
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Connect Us Now <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── INTRO + BENEFITS ─────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2
                className="font-display uppercase mb-6"
                style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,36px)", lineHeight: 1.1 }}
              >
                {introHeading}
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.70)", fontSize: "16px", lineHeight: 1.75 }}>
                {introText}
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                style={{ background: NAVY, color: STEEL, borderRadius: "6px" }}
              >
                Speak to an Expert <ChevronRight className="w-4 h-4" />
              </Link>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="grid sm:grid-cols-2 gap-5">
                {benefits.map((b, i) => (
                  <div
                    key={i}
                    className="p-6"
                    style={{
                      background: STEEL,
                      border: "1px solid rgba(0,0,0,0.07)",
                      borderRadius: "4px",
                    }}
                  >
                    <div
                      className="w-8 h-8 flex items-center justify-center mb-4"
                      style={{ background: VOLT, borderRadius: "4px" }}
                    >
                      <Check className="w-4 h-4" style={{ color: NAVY }} />
                    </div>
                    <h4
                      className="font-display uppercase text-sm mb-2"
                      style={{ color: NAVY, fontWeight: 700 }}
                    >
                      {b.title}
                    </h4>
                    <p className="font-sans text-xs leading-relaxed" style={{ color: "rgba(0,0,0,0.60)" }}>
                      {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS GRID ───────────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-14 text-center">
            <h2
              className="font-display uppercase"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              Solutions Built For You
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  className="p-7 flex flex-col group h-full"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: "4px",
                  }}
                >
                  <div
                    className="font-display font-bold mb-4"
                    style={{
                      color: VOLT,
                      fontSize: "13px",
                      background: NAVY,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "28px",
                      height: "28px",
                      borderRadius: "2px",
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </div>
                  <h4
                    className="font-display uppercase text-sm mb-3"
                    style={{ color: NAVY, fontWeight: 700 }}
                  >
                    {s.title}
                  </h4>
                  <p className="font-sans text-xs leading-relaxed flex-1" style={{ color: "rgba(0,0,0,0.60)" }}>
                    {s.text}
                  </p>
                  <Link
                    to="/contact-us"
                    className="mt-5 inline-flex items-center gap-1 font-sans text-xs font-medium transition-colors hover:opacity-80"
                    style={{ color: NAVY }}
                  >
                    Discover Now <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────────── */}
      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: STEEL, fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              Elevate Security.<br />Simplify Management.<br />Get Started Today.
            </h2>
            <p
              className="font-sans mb-10 max-w-xl mx-auto"
              style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}
            >
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
              >
                Build A Quote <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-colors"
                style={{
                  background: "transparent",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.35)",
                  borderRadius: "6px",
                }}
              >
                Book a Virtual Call
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
