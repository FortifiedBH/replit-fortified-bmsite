import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

export interface SolutionItem {
  title: string;
  text: string;
  image?: string;
  discoverHref?: string;
}

export interface SolutionsSectionProps {
  badge?: string;
  heading: string;
  description: string;
  solutions: SolutionItem[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  secondaryCtaOutline?: boolean;
  background?: string;
  cardBg?: string;
  cardLayout?: "stack" | "grid";
}

export function SolutionsSection({
  badge = "Solutions",
  heading,
  description,
  solutions,
  primaryCta = { label: "Build A Quote", href: "/contact-us" },
  secondaryCta,
  secondaryCtaOutline = false,
  background = STEEL,
  cardBg = "#ffffff",
  cardLayout = "stack",
}: SolutionsSectionProps) {
  return (
    <section className="py-20" style={{ background }}>
      <div className="max-w-[1300px] mx-auto px-4">
        <div className={`grid gap-16 items-start ${cardLayout === "stack" ? "lg:grid-cols-[1fr_1.4fr]" : "lg:grid-cols-[1fr_1.5fr]"}`}>

          {/* LEFT — sticky heading + CTAs */}
          <div className="lg:sticky lg:top-[88px]">
            <FadeIn>
              <span
                className="inline-block font-sans text-xs mb-4 px-3 py-1 border"
                style={{ color: "rgba(0,31,62,0.60)", borderColor: "rgba(0,31,62,0.20)", borderRadius: "2px" }}
              >
                {badge}
              </span>
              <h2
                className="font-display uppercase mb-5"
                style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}
              >
                {heading}
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                {description}
              </p>
              <div className="flex flex-wrap gap-4">
                {primaryCta && (
                  <Link
                    to={primaryCta.href}
                    className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                    style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
                  >
                    {primaryCta.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    to={secondaryCta.href}
                    className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
                    style={secondaryCtaOutline
                      ? { background: "transparent", color: NAVY, border: `1.5px solid ${NAVY}`, borderRadius: "6px" }
                      : { background: NAVY, color: "#ffffff", borderRadius: "6px" }
                    }
                  >
                    {secondaryCta.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </FadeIn>
          </div>

          {/* RIGHT — cards */}
          {cardLayout === "stack" ? (
            <div className="flex flex-col gap-4">
              {solutions.map((s, i) => (
                <FadeIn key={i} delay={i * 0.06}>
                  <div
                    className="flex flex-col"
                    style={{
                      background: cardBg,
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderLeft: cardBg !== "#ffffff" ? `3px solid ${NAVY}` : "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div className={s.image ? "flex" : "p-7 flex flex-col"}>
                      {s.image && (
                        <div className="flex-shrink-0 w-[180px] sm:w-[200px]" style={{ minHeight: "140px" }}>
                          <img
                            src={s.image}
                            alt={s.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className={`flex flex-col flex-1 ${s.image ? "p-6" : ""}`}>
                        <h4 className="font-display text-sm mb-3" style={{ color: NAVY, fontWeight: 700 }}>
                          {s.title}
                        </h4>
                        <p className="font-sans text-sm leading-relaxed mb-5" style={{ color: "rgba(0,0,0,0.65)", lineHeight: 1.7 }}>
                          {s.text}
                        </p>
                        <div className="mt-auto" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "16px" }}>
                          <Link
                            to={s.discoverHref ?? "/contact-us"}
                            className="inline-flex items-center justify-between w-full font-sans text-xs font-medium transition-opacity hover:opacity-70"
                            style={{ color: NAVY }}
                          >
                            Discover Now <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {solutions.map((s, i) => (
                <FadeIn key={i} delay={i * 0.07}>
                  <div
                    className="p-6 flex flex-col h-full"
                    style={{
                      background: cardBg,
                      border: "1px solid rgba(0,0,0,0.07)",
                      borderLeft: cardBg !== "#ffffff" ? `3px solid ${NAVY}` : "1px solid rgba(0,0,0,0.07)",
                      borderRadius: "6px",
                    }}
                  >
                    <h4 className="font-display uppercase font-bold text-sm mb-2" style={{ color: NAVY }}>
                      {s.title}
                    </h4>
                    <p className="font-sans text-xs leading-relaxed flex-1" style={{ color: "rgba(0,0,0,0.62)" }}>
                      {s.text}
                    </p>
                    <Link
                      to={s.discoverHref ?? "/contact-us"}
                      className="mt-4 inline-flex items-center gap-1 font-sans text-xs font-medium transition-opacity hover:opacity-70"
                      style={{ color: NAVY }}
                    >
                      Discover Now <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </FadeIn>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
