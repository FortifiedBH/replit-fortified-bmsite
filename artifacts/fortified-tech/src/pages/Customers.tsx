import { useState } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";

const partnerLogos = Array.from({ length: 20 }, (_, i) => ({
  src: `/images/partners/partner-${String(i + 1).padStart(2, "0")}.png`,
  alt: `Partner ${i + 1}`,
}));

type Testimonial = { name: string; role: string; comp?: string; text: string };

const testimonials: Testimonial[] = [
  { name: "Kurtis N", role: "Customer", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company to anyone." },
  { name: "Greg F", role: "Customer", text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
  { name: "Breck C.", role: "Customer", text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system – which I'm very happy to buy from Josh!!!" },
  { name: "Dennis C.", role: "Customer", comp: "Aztec Engineering", text: "Very professional and was able to get the done job quickly and correctly." },
  { name: "Turner V.", role: "Executive Director, TCS", text: "Tom, Cameron, and Josh have done a great job helping us revise and refine our communications set-up and strategy to improve access and lower costs around the course!" },
  { name: "Aztec Engineering", role: "Customer", text: "Cameron and Josh were amazing to work with, the work they did was immaculate and very impressive, very clean and concise and they met our very tight deadline." },
  { name: "Andrew K.", role: "Customer", text: "Friendly, knowledgeable and quick to respond. I would highly recommend them to anyone needing this type of service." },
  { name: "J M", role: "Customer", text: "We recently implemented a new phone system at our office and the whole transition was very smooth and professional. Their team took the time to go over all the details with us and made sure we were comfortable with all aspects of our new system." },
  { name: "Trevor H.", role: "Customer", text: "This company was absolutely fantastic to deal with, from the office staff to the the crew that came out to do the install. I would recommend this company to everyone." },
];

function Stars({ size = "w-4 h-4" }: { size?: string }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <Star key={n} className={size} style={{ fill: VOLT, color: VOLT }} />
      ))}
    </div>
  );
}

function PersonAvatar({ size = 56 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center flex-shrink-0 rounded-full"
      style={{ width: size, height: size, background: "#d1d5db" }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="#9ca3af" />
        <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" fill="#9ca3af" />
      </svg>
    </div>
  );
}

function GoogleIcon() {
  return (
    <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center flex-shrink-0" style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.18)" }}>
      <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66 2.84z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    </div>
  );
}

export default function Customers() {
  const [activeIdx, setActiveIdx] = useState(0);

  useSEO({
    title: "Our Customers | Fortified Technologies",
    description: "Discover how Fortified Technologies has helped businesses across multiple industries with smart security, connectivity, and building technology solutions.",
    canonical: "https://fortified-tech.com/customers",
  });

  const featured = testimonials[activeIdx];
  const gridStart = 3;
  const gridTestimonials = [
    testimonials[gridStart % testimonials.length],
    testimonials[(gridStart + 1) % testimonials.length],
    testimonials[(gridStart + 2) % testimonials.length],
  ];

  return (
    <Layout>
      <PageHeader
        title="What Our Customers Are Saying"
        subtitle="Our clients span various industries, all benefiting from the tailored solutions and exceptional support offered by Fortified Technologies. Below are some testimonials and success stories highlighting our impact:"
        breadcrumbs={[{ label: "Customers" }]}
      />

      <section className="py-20" style={{ background: "#ffffff", overflow: "hidden" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-14">
            <h2
              className="font-display uppercase"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              Partners Who Power Our Technology Ecosystem
            </h2>
          </FadeIn>
        </div>

        {/* Infinite scroll carousel */}
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          .logo-track {
            display: flex;
            width: max-content;
            animation: marquee 40s linear infinite;
          }
          .logo-track:hover { animation-play-state: paused; }
        `}</style>
        <div style={{ width: "100%", overflow: "hidden" }}>
          <div className="logo-track">
            {[...partnerLogos, ...partnerLogos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center flex-shrink-0"
                style={{ width: "260px", height: "130px", padding: "0 36px" }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{ maxWidth: "100%", maxHeight: "90px", objectFit: "contain", filter: "grayscale(1)", opacity: 0.7, transition: "filter 0.3s, opacity 0.3s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(0)"; (e.currentTarget as HTMLImageElement).style.opacity = "1"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(1)"; (e.currentTarget as HTMLImageElement).style.opacity = "0.7"; }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-6">
            <div className="flex items-center justify-between px-4 py-3" style={{ background: NAVY, borderRadius: "2px" }}>
              <span className="font-display uppercase text-[11px] font-bold" style={{ color: "#ffffff", letterSpacing: "0.04em" }}>
                What Our Clients Say
              </span>
              <div className="flex items-center gap-2">
                <GoogleIcon />
                <div className="text-right">
                  <p className="font-sans font-bold text-sm leading-none" style={{ color: "#ffffff" }}>5.0</p>
                  <p className="font-sans text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.75)" }}>Google Reviews</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="grid lg:grid-cols-[340px_1fr] gap-0" style={{ background: "#f8f9f6", borderRadius: "2px", overflow: "hidden" }}>
              <div className="flex flex-col justify-between p-8 lg:p-10" style={{ borderRight: "1px solid rgba(0,0,0,0.08)" }}>
                <div>
                  <PersonAvatar size={56} />
                  <p className="font-sans font-bold text-sm mt-3" style={{ color: NAVY }}>{featured.name}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 font-sans text-xs" style={{ border: "1px solid rgba(0,0,0,0.15)", borderRadius: "2px", color: "rgba(0,0,0,0.55)" }}>
                    {featured.comp || featured.role}
                  </span>
                </div>
                <div className="flex gap-2 mt-8">
                  <button
                    onClick={() => setActiveIdx((activeIdx - 1 + testimonials.length) % testimonials.length)}
                    className="w-8 h-8 flex items-center justify-center transition-colors"
                    style={{ border: "1px solid rgba(0,0,0,0.2)", borderRadius: "2px", background: "#ffffff", color: NAVY }}
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveIdx((activeIdx + 1) % testimonials.length)}
                    className="w-8 h-8 flex items-center justify-center transition-colors"
                    style={{ border: "1px solid rgba(0,0,0,0.2)", borderRadius: "2px", background: "#ffffff", color: NAVY }}
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="font-serif leading-none mb-4" style={{ color: NAVY, fontSize: "52px" }}>&ldquo;</div>
                  <p className="font-sans leading-relaxed" style={{ color: "rgba(0,0,0,0.75)", fontSize: "16px", lineHeight: 1.75 }}>
                    {featured.text}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-8 pt-5" style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}>
                  <span className="font-display font-bold" style={{ color: NAVY, fontSize: "22px" }}>5.0/5.0</span>
                  <span className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.55)", maxWidth: "180px", lineHeight: 1.4 }}>
                    Excellent, professional products &amp; service
                  </span>
                  <div className="ml-auto font-serif leading-none" style={{ color: NAVY, fontSize: "36px" }}>&rdquo;</div>
                </div>
              </div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {[
              { text: testimonials[0].text, name: testimonials[0].name, role: testimonials[0].role, comp: testimonials[0].comp },
              { text: testimonials[3].text, name: testimonials[3].name, role: testimonials[3].role, comp: testimonials[3].comp },
              { text: testimonials[5].text, name: testimonials[5].name, role: testimonials[5].role, comp: testimonials[5].comp },
              { text: testimonials[6].text, name: testimonials[6].name, role: testimonials[6].role, comp: testimonials[6].comp },
              { text: testimonials[7].text, name: testimonials[7].name, role: testimonials[7].role, comp: testimonials[7].comp },
              { text: testimonials[8].text, name: testimonials[8].name, role: testimonials[8].role, comp: testimonials[8].comp },
            ].map((t, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="h-full p-6 flex flex-col" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "2px", minHeight: "280px" }}>
                  <div className="font-serif leading-none mb-5" style={{ color: NAVY, fontSize: "40px" }}>&ldquo;</div>
                  <p className="font-sans text-sm leading-relaxed flex-1" style={{ color: "rgba(0,0,0,0.68)", lineHeight: 1.75 }}>
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3 pt-5 mt-5" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                    <PersonAvatar size={40} />
                    <div>
                      <p className="font-sans font-bold text-sm" style={{ color: NAVY }}>{t.name}</p>
                      <p className="font-sans text-xs mt-0.5" style={{ color: "rgba(0,0,0,0.45)" }}>
                        {t.comp ? `Customer, ${t.comp}` : t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(/images/cta-bg.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: STEEL, fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              Elevate Security.<br />Simplify Management.<br />Start Today.
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.75)", fontSize: "17px", lineHeight: 1.6 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-semibold text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "4px" }}
            >
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
