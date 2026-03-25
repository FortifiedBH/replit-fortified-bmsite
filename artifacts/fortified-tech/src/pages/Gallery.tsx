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
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-aa86tg.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-154-hcrr92.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-3334-rx85o8.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-18846-n5w2k2.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-62396-2a7qpo-scaled.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-64817-d3q57g.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-26853-ayuqpw-scaled.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-315-z6fcix-scaled.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-17024-twq3v7-scaled.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/11/250813_Interior_Lobby_Command_Devices_Print_Main0024.png",
  "https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R53501_R1.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/11/250423_WAREHOUSE-ATL_7R54402_R1.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/11/240612_AD34-AppleWallet_0045_03472300_R2.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/11/240917_INTERCOM_COMMAND_CALL_UNLOCK0.png",
  "https://fortified-tech.com/wp-content/uploads/2025/11/250130_Alarms_LTE-Install_DM.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/11/201201_Dome_MentalHealthInSitu03_R1.jpg",
  "https://fortified-tech.com/wp-content/uploads/2025/11/230831_Sylvie_Retail_Main.png",
  "https://fortified-tech.com/wp-content/uploads/2025/11/230227_Leadership_VKD00119_R1.jpg",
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
