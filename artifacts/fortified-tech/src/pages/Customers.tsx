import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Star, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const AVATAR = "https://fortified-tech.com/wp-content/uploads/2025/12/download-150x150.png";

const partners = [
  "Kensington Properties", "West Direct Express", "Birch Mountain", "Whitecap Resources",
  "FMC", "McDaniel", "CoolIt Systems", "Denvr Dataworks", "Wolseley", "Partners Development",
  "Melcor", "Aspen Properties", "Borger", "UofC Properties Group", "Foothills County",
  "Town of Canmore", "Ursataur Capital", "St. Mary's University", "Trinity Christian",
  "Glenmore Christian Academy", "Providence", "Calgary Dream Centre", "Spruce Meadows",
  "Diocese of Calgary", "St. Anthony's Church", "Rocky View Schools", "Strathcona Tweedsmuir",
  "Tanbridge Academy", "Master's Academy",
];

const testimonials = [
  { name: "Kurtis N", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company to anyone." },
  { name: "Greg F", text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
  { name: "Breck C.", text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system – which I'm very happy to buy from Josh!!!" },
  { name: "Dennis C.", comp: "Aztec Engineering", text: "Very professional and was able to get the done job quickly and correctly." },
  { name: "Turner V.", comp: "Executive Director, TCS", text: "Tom, Cameron, and Josh have done a great job helping us revise and refine our communications set-up and strategy." },
  { name: "Aztec Engineering", text: "Cameron and Josh were amazing to work with, the work they did was immaculate and very impressive, very clean and concise." },
  { name: "Andrew K.", text: "Friendly, knowledgeable and quick to respond. I would highly recommend them to anyone needing this type of service." },
  { name: "J M", text: "We recently implemented a new phone system at our office and the whole transition was very smooth and professional." },
  { name: "Trevor H.", text: "This company was absolutely fantastic to deal with, from the office staff to the crew that came out to do the install." },
];

export default function Customers() {
  useSEO({
    title: "Our Customers | Fortified Technologies",
    description: "Discover how Fortified Technologies has helped businesses across multiple industries with smart security, connectivity, and building technology solutions.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Customers" }]} />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="py-24 relative" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              Our Clients
            </span>
            <h1
              className="font-display uppercase mb-6"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)", lineHeight: 1.05 }}
            >
              What Our Customers Are Saying
            </h1>
            <p className="font-sans max-w-2xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Our clients span various industries, all benefiting from the tailored solutions and exceptional support offered by Fortified Technologies.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── PARTNERS GRID ────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-14">
            <h2
              className="font-display uppercase"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              Partners Who Power Our Technology Ecosystem
            </h2>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map((partner, i) => (
              <FadeIn key={i} delay={i * 0.02}>
                <div
                  className="font-sans text-sm px-5 py-3 transition-colors"
                  style={{
                    background: STEEL,
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "4px",
                    color: "rgba(0,31,62,0.75)",
                  }}
                >
                  {partner}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-10">
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              What Our Clients Say
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(n => (
                  <Star key={n} className="w-5 h-5" style={{ fill: VOLT, color: VOLT }} />
                ))}
              </div>
              <span className="font-sans text-sm ml-1" style={{ color: "rgba(0,0,0,0.60)" }}>5.0 / 5.0 · Google Reviews</span>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div
                  className="p-7 flex flex-col h-full"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: "4px",
                  }}
                >
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(n => (
                      <Star key={n} className="w-3.5 h-3.5" style={{ fill: VOLT, color: VOLT }} />
                    ))}
                  </div>
                  <p className="font-sans text-sm leading-relaxed flex-1 mb-6" style={{ color: "rgba(0,0,0,0.65)" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img src={AVATAR} alt={t.name} className="w-9 h-9 rounded-full" />
                    <div>
                      <p className="font-display text-xs font-bold" style={{ color: NAVY }}>{t.name}</p>
                      {t.comp && <p className="font-sans text-xs" style={{ color: "rgba(0,0,0,0.45)" }}>{t.comp}</p>}
                      <p className="font-sans text-xs" style={{ color: "rgba(0,0,0,0.45)" }}>Verified Customer</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────── */}
      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: "rgb(244,245,241)", fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              Elevate Security.<br />Simplify Management.<br />Get Started Today.
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Get In Touch <ChevronRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
