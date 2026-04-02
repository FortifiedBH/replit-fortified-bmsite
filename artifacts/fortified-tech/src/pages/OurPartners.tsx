import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";
const STEEL = "#F4F5F1";
const BRAND_ICON = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png";

const PARTNER_LOGOS = [
  "https://fortified-tech.com/wp-content/uploads/2025/12/12.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/8.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/7.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/6.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/14-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/13-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/12-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/11-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/10-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/9-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/8-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/7-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/6-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/5-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/4-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/3-2.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/2-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/1-1.png",
  "https://fortified-tech.com/wp-content/uploads/2025/12/20.png",
];

const BENEFITS = [
  { title: "Cutting-Edge Technology", text: "We connect you with trusted security and connectivity solutions that are tested, reliable, and ready for today's challenges." },
  { title: "Enhanced Support", text: "You are backed by Fortified's experienced team and our technology partners, ensuring dependable support from design through deployment and beyond." },
  { title: "Integrated Solutions", text: "We integrate systems seamlessly, giving you greater visibility, easier management, and fewer headaches." },
  { title: "Future-Ready Systems", text: "Your technology is designed to scale, so as your organization evolves, your systems keep pace." },
];

const FEATURED_PARTNERS = [
  {
    logo: "https://fortified-tech.com/wp-content/uploads/2025/12/Verkada-Logo-Horiz-Black-RGB-1-1024x309.png",
    logoAlt: "Verkada",
    name: "Verkada Security Solutions",
    desc: "You gain access to Verkada's smart security platform, bringing video surveillance, access control, and workplace management together in one unified system. With everything connected, you get clearer visibility, faster response times, and simpler control across your entire environment. Fortified guides you through design, deployment, and ongoing support so the technology works the way you need it to.",
    bullets: [
      { title: "Cutting-Edge Technology", text: "You manage security through a cloud-based platform that delivers real-time insights, remote access, and automatic updates without added complexity." },
      { title: "Integrated Solutions", text: "Your video, access control, alarms, and workplace tools work together as one system instead of operating in silos." },
    ],
  },
  {
    logo: "https://fortified-tech.com/wp-content/uploads/2025/12/d5b70f8b-41b3-4ae2-ae7e-fe6a72de8a55-1024x576.png",
    logoAlt: "Ubiquiti",
    name: "Ubiquiti Networking",
    desc: "You gain high-performance networking designed to keep your systems connected, stable, and responsive. With Ubiquiti solutions, your network supports the performance demands of your security and business operations. Fortified designs and implements a network you can rely on, so downtime is minimized and connectivity is never an afterthought.",
    bullets: [
      { title: "High Performance Networking", text: "You rely on enterprise-grade networking equipment built to deliver fast, stable connectivity across your entire environment." },
      { title: "Seamless System Integration", text: "Your network supports video, access control, and connected devices so all systems work together without bottlenecks or disruption." },
    ],
  },
  {
    logo: "https://fortified-tech.com/wp-content/uploads/2025/12/Panduit.png",
    logoAlt: "Panduit",
    name: "Panduit Infrastructure",
    desc: "You build a dependable foundation for your security and IT systems with industry-leading cabling and physical infrastructure. Panduit solutions give your environment the stability it needs today while preparing you for what comes next.",
    bullets: [
      { title: "Reliable Infrastructure Design", text: "You rely on high-quality cabling and infrastructure that delivers consistent performance and reduces issues caused by poor physical connectivity." },
      { title: "Built to Support Growth", text: "Your infrastructure supports current needs while making it easier to expand systems, locations, and technologies over time." },
    ],
  },
];

export default function OurPartners() {
  useSEO({
    title: "Our Partners | Fortified Technologies",
    description: "Fortified Technologies partners with industry-leading technology vendors to deliver best-in-class security and connectivity solutions.",
  });

  return (
    <Layout>
      <PageHeader
        title="Our Partners"
        subtitle="Navigating security and connectivity technology can be complex. That's why we don't expect you to do it alone. Fortified Technologies partners with leading technology providers to bring you proven, reliable solutions that work together—so you can protect your people, property, and operations with confidence."
        breadcrumbs={[{ label: "Solutions" }, { label: "Our Partners" }]}
      />

      {/* Why partner with us */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="inline-block font-sans text-xs mb-4 px-3 py-1 border" style={{ color: "rgba(0,31,62,0.55)", borderColor: "rgba(0,31,62,0.18)", borderRadius: "2px" }}>
                Discover Now
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: NAVY, fontSize: "clamp(1.6rem,2.8vw,38px)", lineHeight: 1.1 }}>
                Because the Right Technology Should Make Your Job Easier, Not Harder
              </h2>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>
                We've done the vetting, testing, and integration work, so you don't have to.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/services" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
                  Explore Our Products and Services <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="grid sm:grid-cols-2 gap-4">
                {BENEFITS.map((b, i) => (
                  <div key={i} className="p-5" style={{ background: STEEL, border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
                    <div className="w-8 h-8 flex items-center justify-center mb-3" style={{ background: VOLT, borderRadius: "4px" }}>
                      <Check className="w-4 h-4" style={{ color: NAVY }} />
                    </div>
                    <h4 className="font-display uppercase font-bold text-sm mb-1.5" style={{ color: NAVY }}>{b.title}</h4>
                    <p className="font-sans text-xs leading-relaxed" style={{ color: "rgba(0,0,0,0.60)" }}>{b.text}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Partner logo grid */}
      <section className="py-16" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="mb-10">
            <h2 className="font-display uppercase text-center" style={{ color: NAVY, fontSize: "clamp(1.4rem,2.2vw,30px)", lineHeight: 1.1 }}>
              Some Of Our Partners
            </h2>
          </FadeIn>
          <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-4">
            {PARTNER_LOGOS.map((src, i) => (
              <FadeIn key={i} delay={i * 0.02}>
                <div className="flex items-center justify-center p-3 aspect-square" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "6px" }}>
                  <img src={src} alt={`Partner ${i + 1}`} className="w-full h-full object-contain" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4 space-y-20">
          {FEATURED_PARTNERS.map((p, i) => (
            <FadeIn key={i}>
              <div className={`grid lg:grid-cols-2 gap-16 items-center${i % 2 !== 0 ? " lg:[direction:rtl]" : ""}`}>
                <div className={`flex items-center justify-center p-10 lg:[direction:ltr]`} style={{ background: STEEL, borderRadius: "8px", minHeight: "240px" }}>
                  <img src={p.logo} alt={p.logoAlt} className="max-h-[120px] max-w-full object-contain" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                </div>
                <div className="lg:[direction:ltr]">
                  <h3 className="font-display uppercase mb-4" style={{ color: NAVY, fontSize: "clamp(1.3rem,2.2vw,28px)", lineHeight: 1.1 }}>
                    {p.name}
                  </h3>
                  <p className="font-sans mb-6" style={{ color: "rgba(0,0,0,0.68)", fontSize: "15px", lineHeight: 1.75 }}>{p.desc}</p>
                  <div className="flex flex-col gap-4 mb-6">
                    {p.bullets.map((b, bi) => (
                      <div key={bi} className="flex gap-3 items-start">
                        <span className="mt-1 flex-shrink-0 w-4 h-4 flex items-center justify-center rounded-sm" style={{ background: VOLT }}>
                          <Check className="w-2.5 h-2.5" style={{ color: NAVY }} />
                        </span>
                        <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)", lineHeight: 1.65 }}>
                          <strong style={{ color: NAVY }}>{b.title} –</strong> {b.text}
                        </p>
                      </div>
                    ))}
                  </div>
                  <img src={BRAND_ICON} alt="Fortified Technologies" className="w-10 h-10 object-contain mb-4" loading="lazy" />
                  <div>
                    <Link to="/contact-us" className="inline-flex items-center gap-2 px-5 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: NAVY, color: "#ffffff", borderRadius: "6px" }}>
                      Contact Us <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Navy CTA */}
      <section className="py-24" style={{ backgroundImage: "linear-gradient(rgba(0,31,62,0.88), rgba(0,31,62,0.88)), url(https://fortified-tech.com/wp-content/uploads/2025/11/250813_Interior_Lobby_Command_Devices_Print_Main0024.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-display uppercase mb-5" style={{ color: STEEL, fontSize: "clamp(1.6rem,3.2vw,44px)", lineHeight: 1.15 }}>
              Elevate Security. Simplify Management. Start Today.
            </h2>
            <p className="font-sans mb-10 max-w-xl mx-auto" style={{ color: "rgba(244,245,241,0.75)", fontSize: "17px", lineHeight: 1.6 }}>
              Find out how Fortified Technologies can raise your business' security and connectivity.
            </p>
            <Link to="/contact-us" className="inline-flex items-center gap-2 px-6 py-3 font-sans font-medium text-sm transition-opacity hover:opacity-80" style={{ background: VOLT, color: NAVY, borderRadius: "6px" }}>
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
