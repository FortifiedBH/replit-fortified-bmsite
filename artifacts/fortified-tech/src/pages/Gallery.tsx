import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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
  "/images/gallery-1.webp",
  "/images/gallery-2.webp",
  "/images/gallery-3.webp",
  "/images/gallery-4.webp",
  "/images/gallery-5.webp",
  "/images/gallery-6.webp",
  "/images/gallery-7.webp",
  "/images/gallery-8.webp",
  "/images/gallery-9.webp",
  "/images/gallery-10.webp",
  "/images/proactive-security.webp",
  "/images/live-video-alarm.webp",
  "/images/cabling.webp",
  "/images/access-control.webp",
  "/images/intercom.webp",
  "/images/connectivity.webp",
  "/images/cpted.webp",
  "/images/retail.webp",
  "/images/leadership.webp",
  "/images/engineers-working.webp",
  "/images/corporate-offices.webp",
  "/images/lte-install.webp",
  "/images/office-lifestyle.webp",
  "/images/warehouse.webp",
];

export default function Gallery() {
  useSEO({
    title: "Project Gallery | Fortified Technologies",
    canonical: "https://fortified-tech.com/gallery",
    description: "Browse our gallery of completed security, connectivity, and smart building technology installations across a range of industries.",
    noindex: false,
  });

  return (
    <Layout>
      <PageHeader
        title="Project Gallery"
        subtitle="A look at installations across industries — from corporate offices and industrial facilities to schools and non-profits."
        breadcrumbs={[{ label: "Gallery" }]}
      />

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
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.82), rgba(0,31,62,0.82)), url(/images/retail-commercial.webp)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ fontSize: "clamp(1.6rem,3.5vw,46px)", lineHeight: 1.15 }}
            >
              <span style={{ color: "#ffffff" }}>Elevate Security.<br />Simplify Management.<br /></span>
              <span style={{ color: VOLT }}>Start Today.</span>
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.80)", fontSize: "17px", lineHeight: 1.6 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80"
              style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}
            >
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
