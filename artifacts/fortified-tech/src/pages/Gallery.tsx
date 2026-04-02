import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { useState, type SyntheticEvent } from "react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!failed) {
      setFailed(true);
      (e.target as HTMLImageElement).style.display = "none";
    }
  };
  return <img src={src} alt={alt} className={className} loading="lazy" onError={handleError} />;
}

const galleryImages = [
  "/images/gallery-1.jpg",
  "/images/gallery-2.jpg",
  "/images/gallery-3.jpg",
  "/images/gallery-4.jpg",
  "/images/gallery-5.jpg",
  "/images/gallery-6.jpg",
  "/images/gallery-7.jpg",
  "/images/gallery-8.jpg",
  "/images/gallery-9.jpg",
  "/images/gallery-10.jpg",
  "/images/proactive-security.png",
  "/images/live-video-alarm.jpg",
  "/images/cabling.jpg",
  "/images/access-control.jpg",
  "/images/intercom.png",
  "/images/connectivity.jpg",
  "/images/cpted.jpg",
  "/images/retail.png",
  "/images/leadership.jpg",
];

export default function Gallery() {
  useSEO({
    title: "Project Gallery | Fortified Technologies",
    description: "Browse our gallery of completed security, connectivity, and smart building technology installations across a range of industries.",
    noindex: false,
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Gallery" }]} />

      {/* Hero */}
      <section className="py-20 relative" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              Our Work
            </span>
            <h1
              className="font-display uppercase mb-6"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)", lineHeight: 1.1 }}
            >
              Project Gallery
            </h1>
            <p className="font-sans max-w-2xl mx-auto mb-10" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              A look at installations across industries — from corporate offices and industrial facilities to schools and non-profits.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Start a Project
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {galleryImages.map((src, i) => (
              <FadeIn key={i} delay={i * 0.04}>
                <div
                  className="overflow-hidden group cursor-pointer"
                  style={{ aspectRatio: "1", borderRadius: "4px" }}
                >
                  <Img
                    src={src}
                    alt={`Fortified Technologies installation ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: "rgb(244,245,241)", fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              Ready to Start Your Project?
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.80)", fontSize: "18px", lineHeight: 1.6 }}>
              Get in touch with our team to discuss your security and connectivity needs.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Get In Touch
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
