import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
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

export default function Customers() {
  useSEO({
    title: "Our Customers | Fortified Technologies",
    description: "Discover how Fortified Technologies has helped businesses across multiple industries with smart security, connectivity, and building technology solutions.",
  });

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
        <div style={{ width: "min(900px, 100%)", overflow: "hidden", margin: "0 auto" }}>
          <div className="logo-track">
            {[...partnerLogos, ...partnerLogos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center flex-shrink-0"
                style={{ width: "180px", height: "90px", padding: "0 28px" }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{ maxWidth: "100%", maxHeight: "56px", objectFit: "contain", filter: "grayscale(1)", opacity: 0.7, transition: "filter 0.3s, opacity 0.3s" }}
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
          <FadeIn className="text-center mb-12">
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,40px)", lineHeight: 1.1 }}
            >
              What Our Clients Say
            </h2>
            <div className="flex items-center justify-center gap-2">
              <Stars size="w-5 h-5" />
              <span className="font-sans text-sm ml-1" style={{ color: "rgba(0,0,0,0.55)" }}>5.0 Google Reviews</span>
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
                  <Stars size="w-3.5 h-3.5" />
                  <p
                    className="font-sans text-xs font-semibold mt-1 mb-4"
                    style={{ color: "rgba(0,0,0,0.45)" }}
                  >
                    5.0/5.0 Excellent, professional products &amp; service
                  </p>
                  <p className="font-sans text-sm leading-relaxed flex-1 mb-6" style={{ color: "rgba(0,0,0,0.65)" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <p className="font-sans font-semibold text-sm" style={{ color: NAVY }}>{t.name}</p>
                    <p className="font-sans text-xs mt-0.5" style={{ color: "rgba(0,0,0,0.45)" }}>
                      {t.comp ? t.comp : t.role}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(/images/cta-bg.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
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
