import { Layout } from "@/components/Layout";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star, Check, Layers, Phone, Mail } from "lucide-react";
import { useState, type SyntheticEvent } from "react";
import { useSEO } from "@/hooks/useSEO";

function Img({ src, alt, className, lazy = true, ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { lazy?: boolean }) {
  const [failed, setFailed] = useState(false);
  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!failed) {
      setFailed(true);
      (e.target as HTMLImageElement).style.display = "none";
    }
  };
  return <img src={src} alt={alt} className={className} loading={lazy ? "lazy" : "eager"} onError={handleError} {...rest} />;
}

function VoltBtn({ href, to, children, className = "" }: { href?: string; to?: string; children: React.ReactNode; className?: string }) {
  const base = `inline-flex items-center justify-center px-5 py-3 rounded-[6px] font-[Outfit,sans-serif] font-[500] text-[14px] transition-colors cursor-pointer bg-[#E0F479] text-[#001F3E] hover:bg-[#001F3E] hover:text-[#F2F5F1] ${className}`;
  if (to) return <Link to={to} className={base}>{children}</Link>;
  return <a href={href} target="_blank" rel="noreferrer" className={base}>{children}</a>;
}

function NavyBtn({ to, children, className = "" }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center px-5 py-3 rounded-[6px] font-[Outfit,sans-serif] font-[500] text-[14px] transition-colors hover:bg-[#E0F479] hover:text-[#001F3E] ${className}`}
      style={{ background: "rgb(0,31,62)", color: "rgb(244,245,241)" }}
    >
      {children}
    </Link>
  );
}

function WhiteBtn({ to, children, className = "" }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center px-5 py-3 rounded-[6px] font-[Outfit,sans-serif] font-[500] text-[14px] transition-colors hover:bg-[#F4F5F1] ${className}`}
      style={{ background: "rgb(255,255,255)", color: "rgb(0,31,62)" }}
    >
      {children}
    </Link>
  );
}

const IMG = {
  hero:              "/images/hero.webp",
  logo:              "/images/logo-navy.png",
  logoSteel:         "/images/logo-steel.png",
  proactiveSecurity: "/images/proactive-security.webp",
  accessControl:     "/images/access-control.webp",
  intercom:          "/images/intercom.webp",
  liveVideoAlarm:    "/images/live-video-alarm.webp",
  connectivity:      "/images/connectivity.webp",
  cabling:           "/images/cabling.webp",
  cpted:             "/images/cpted.webp",
  airQuality:        "/images/air-quality.webp",
  guestManagement:   "/images/guest-management.webp",
  officeLifestyle:   "/images/office-lifestyle.webp",
  leadership:        "/images/leadership.webp",
  retail:            "/images/retail.webp",
  avatar:            "/images/avatar.png",
  brandIcon:         "/images/brand-icon.png",
  gallery: [
    "/images/gallery-1.webp",
    "/images/gallery-2.webp",
    "/images/gallery-3.webp",
    "/images/gallery-4.webp",
    "/images/gallery-5.webp",
    "/images/gallery-6.webp",
    "/images/gallery-7.webp",
    "/images/gallery-8.webp",
    "/images/gallery-9.webp",
  ],
  clientLogos: Array.from({ length: 31 }, (_, i) => `/images/logos/${i + 1}.png`),
};

const services = [
  { title: "Proactive Security",          desc: "The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action.", link: "/services/proactive-security",                    img: IMG.proactiveSecurity },
  { title: "Access Control",              desc: "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.",                                                   link: "/services/access-control",                        img: IMG.accessControl },
  { title: "Intercom Systems",            desc: "State of the art communication and remote door control for doors, gates, and garage doors.",                                                                                link: "/services/intercom-systems",                      img: IMG.intercom },
  { title: "Live Video Alarm",            desc: "Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before an incident can occur.",      link: "/services/live-video-alarm",                      img: IMG.liveVideoAlarm },
  { title: "Connectivity Solutions",      desc: "Stay connected with LTE and Wireless network solutions.",                                                                                                                  link: "/services/connectivity-solutions",                 img: IMG.connectivity },
  { title: "Cabling Services",            desc: "Professional structured low-voltage and fiber cabling.",                                                                                                                   link: "/services/cabling-services",                      img: IMG.cabling },
  { title: "Security Assessment (CPTED)", desc: "Proactive security audits identifying design strategies to prevent crime and enhance safety.",                                                                              link: "/services/security-assessment-cpted",             img: IMG.cpted },
  { title: "Air Quality Monitoring",      desc: "Advanced environmental monitoring systems for healthier indoor spaces.",                                                                                                    link: "/services/air-quality-monitoring",                 img: IMG.airQuality },
  { title: "Guest Management",            desc: "Streamlined visitor and workplace management solutions.",                                                                                                                   link: "/services/guest-management-workplace-solutions",  img: IMG.guestManagement },
];

const testimonials = [
  { name: "Kurtis N", role: "Customer", ratingDesc: "Excellent, professional products & service", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company to anyone." },
  { name: "Greg F",   role: "Customer", ratingDesc: "Top notch service and support",              text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
  { name: "Breck C.", role: "Customer", ratingDesc: "Great experience, highly recommended",       text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system – which I'm very happy to buy from Josh!!! Thanks Guys!" },
];

export default function Home() {
  useSEO({
    title: "Fortified Technologies | Integrated Security & Connectivity Solutions",
    description: "Bridging advanced technology with your real-world needs. Security as a Platform, access control, intercom, live video alarm, connectivity and more — across Canada.",
    ogImage: IMG.hero,
    ogImageWidth: 1024,
    ogImageHeight: 768,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const prevTestimonial = () => setActiveIdx(i => (i - 1 + testimonials.length) % testimonials.length);
  const nextTestimonial = () => setActiveIdx(i => (i + 1) % testimonials.length);
  const rev = testimonials[activeIdx];

  return (
    <Layout>
      <section
        style={{
          minHeight: "calc(100vh - 70px)",
          backgroundImage: `url(${IMG.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundColor: "#001F3E",
          display: "flex",
          alignItems: "flex-end",
          position: "relative",
        }}
      >
        <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(190deg, rgba(0,31,62,0.07) 15%, #001F3E 85%)", zIndex: 0, pointerEvents: "none" }} />
        <div className="relative z-10 max-w-[1300px] mx-auto px-4 w-full" style={{ marginBottom: "10vh" }}>
          <FadeIn>
            <div style={{ maxWidth: "66%", minWidth: "340px", padding: "2.5rem 2.5rem 2.5rem 0", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" }}>
              <h1
                className="font-display uppercase leading-tight"
                style={{ fontSize: "clamp(22px,2.8vw,38px)", marginBottom: "1.25rem", lineHeight: 1.05 }}
              >
                <span style={{ color: "#ffffff" }}>Secure Your Business With<br /></span>
                <span style={{ color: "#E0F479" }}>Seamless Technology Integration</span>
              </h1>
              <p className="font-sans font-bold" style={{ color: "rgb(244,245,241)", fontSize: "16px", lineHeight: 1.6, marginBottom: "2rem", maxWidth: "560px" }}>
                Deliver confidence, security, and reliability where it matters most for you.
              </p>
              <div className="flex flex-wrap gap-3">
                <VoltBtn to="/services/proactive-security">Explore Our Services &rarr;</VoltBtn>
                <VoltBtn to="/contact-us">Request A Quote &rarr;</VoltBtn>
                <VoltBtn href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/?ismsaljsauthenabled=true">Book a Virtual Call &rarr;</VoltBtn>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      <section className="pt-12 pb-8" style={{ background: "rgb(255,255,255)" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <Img src={IMG.logo} alt="Fortified Technologies" className="h-10 w-auto mx-auto mb-4" width={266} height={40} lazy={false} />
          <h2 className="font-display uppercase leading-tight mb-3" style={{ color: "rgb(0,31,62)", fontSize: "40px" }}>
            Your Local Security Partner
          </h2>
          <p className="font-sans" style={{ color: "rgba(0,0,0,0.55)", fontSize: "18px", lineHeight: 1.6 }}>
            Bridging advanced technology with your real-world needs.
          </p>
        </div>
      </section>
      <section className="pb-12" style={{ background: "rgb(255,255,255)" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Tailored Solutions for Complex Challenges", body: "Access 7+ integrated systems; from surveillance to air quality, all working together for you.",  cta: "About Us",  to: "/resources/about-us",         img: "/images/engineers-working.webp" },
              { title: "Simplified Management Platforms",           body: "Manage everything easily; through a single, intuitive platform.",                                   cta: "Explore Now", to: "/services/proactive-security", img: IMG.retail },
              { title: "Unmatched Customer Support",                body: "Receive dedicated support with expert guidance focused on your success.",                            cta: "Contact Us",  to: "/contact-us",                 img: "/images/sydney-office.webp" },
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link
                  to={card.to}
                  className="group flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: "rgb(244,245,241)",
                    border: "1px solid rgba(0,0,0,0.10)",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  {/* Image */}
                  <div className="overflow-hidden" style={{ height: "240px" }}>
                    <Img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <p
                      className="font-sans font-bold mb-3"
                      style={{ color: "rgb(0,31,62)", fontSize: "18px", lineHeight: 1.25 }}
                    >
                      {card.title}
                    </p>
                    <p className="font-sans text-sm mb-6 flex-1" style={{ color: "rgba(0,0,0,0.60)", lineHeight: 1.6 }}>
                      {card.body}
                    </p>
                    {/* Arrow button */}
                    <div
                      className="group/btn flex items-center justify-between px-4 py-3 transition-colors duration-200 bg-white hover:bg-[#001F3E] hover:border-[#001F3E]"
                      style={{ border: "1px solid rgba(0,0,0,0.12)", borderRadius: "4px" }}
                    >
                      <span className="font-sans text-sm text-[#001F3E] transition-colors duration-200 group-hover/btn:text-white">
                        {card.cta}
                      </span>
                      <span className="text-base leading-none text-[#001F3E] transition-colors duration-200 group-hover/btn:text-white">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: "rgb(244,245,241)" }}>
        <div className="max-w-[1300px] mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT — photo + overlapping volt core-values card */}
            <FadeIn>
              <div className="relative">
                {/* Main photo */}
                <Img
                  src={IMG.liveVideoAlarm}
                  alt="Fortified Technologies team meeting"
                  className="w-full object-cover"
                  style={{ height: "500px", display: "block" }}
                />
                {/* Volt overlay card — anchored bottom-right, overlapping */}
                <div
                  className="absolute overflow-hidden"
                  style={{
                    bottom: "-24px",
                    right: "-24px",
                    width: "250px",
                    background: "#E0F479",
                    padding: "24px",
                  }}
                >
                  {/* Watermark text */}
                  <div
                    aria-hidden
                    className="absolute inset-0 flex flex-wrap items-start content-start overflow-hidden select-none pointer-events-none"
                    style={{
                      fontSize: "50px",
                      lineHeight: 1.1,
                      letterSpacing: "0.04em",
                      color: "rgba(0,31,62,0.10)",
                      fontWeight: 700,
                      fontFamily: "inherit",
                      padding: "6px",
                      wordBreak: "break-all",
                    }}
                  >
                    {"FORTIFIED ".repeat(20)}
                  </div>
                  {/* Gradient fade — transparent at top, solid volt at bottom */}
                  <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "linear-gradient(to bottom, transparent 30%, #E0F479 100%)",
                    }}
                  />
                  {/* Card content */}
                  <div className="relative z-10">
                    <p className="font-display font-bold mb-3" style={{ color: "rgb(0,31,62)", fontSize: "14px" }}>
                      Our Core Values
                    </p>
                    <ul className="space-y-1 mb-4">
                      {["Integrity", "Innovation & Quality", "Customer Focus"].map((v) => (
                        <li key={v} className="flex items-center gap-2 font-sans" style={{ color: "rgb(0,31,62)", fontSize: "13px" }}>
                          <Check className="w-3.5 h-3.5 shrink-0" style={{ color: "rgb(0,31,62)" }} />
                          {v}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/resources/about-us"
                      className="flex items-center justify-between px-4 py-2 font-sans text-sm transition-opacity hover:opacity-80"
                      style={{ background: "rgb(0,31,62)", color: "#ffffff", borderRadius: "2px" }}
                    >
                      <span>About Fortified Technologies</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* RIGHT — text content */}
            <FadeIn delay={0.2}>
              {/* "About Us" pill badge */}
              <span
                className="inline-block font-sans text-xs mb-4 px-3 py-1"
                style={{ border: "1px solid rgba(0,31,62,0.25)", color: "rgb(0,31,62)", borderRadius: "2px" }}
              >
                About Us
              </span>
              <h2 className="font-display uppercase mb-6" style={{ color: "rgb(0,31,62)", fontSize: "48px", lineHeight: 1.05 }}>
                The Fortified Difference
              </h2>
              <p className="font-sans mb-3" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                At Fortified Technologies, we don't invent the platforms, we make them work for you.
              </p>
              <p className="font-sans mb-3" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                As your integration partner, you receive end to end support, including consultation, system design, installation, and ongoing technical assistance.
              </p>
              <p className="font-sans mb-3" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                With decades of field experience dating back to 1995, you gain confidence from solutions built specifically around your organization's challenges.
              </p>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.70)", fontSize: "15px", lineHeight: 1.75 }}>
                What defines the Fortified Difference is how we bring technology to life for you. When you choose us, you get more than just products, you get a partner committed to your long-term security and operational success.
              </p>
              {/* Volt bordered arrow button */}
              <Link
                to="/services/proactive-security"
                className="inline-flex items-center gap-2 px-5 py-3 font-sans text-sm font-medium rounded-[2px] bg-[#E0F479] text-[#001F3E] hover:bg-[#001F3E] hover:text-white transition-colors duration-200"
              >
                Explore Our Services &rarr;
              </Link>
            </FadeIn>

          </div>
        </div>

        {/* PROUDLY TRUSTED BY — inside Section 4 */}
        <div className="pb-16 pt-4">
          <div className="max-w-[1300px] mx-auto px-4 mb-10 text-center">
            <h2 className="font-display uppercase" style={{ color: "rgb(0,31,62)", fontSize: "46px" }}>Proudly Trusted By:</h2>
          </div>
          <div className="max-w-[1300px] mx-auto px-4">
            {/* Row 1: logos 1–5 */}
            <div className="grid grid-cols-5 gap-10 items-center mb-12">
              {IMG.clientLogos.slice(0, 5).map((logo, i) => (
                <div key={i} className="flex items-center justify-center">
                  <Img src={logo} alt="" className="max-h-[180px] w-auto max-w-full object-contain" />
                </div>
              ))}
            </div>
            {/* Row 2: logos 6–10 */}
            <div className="grid grid-cols-5 gap-10 items-center">
              {IMG.clientLogos.slice(5, 10).map((logo, i) => (
                <div key={i} className="flex items-center justify-center">
                  <Img src={logo} alt="" className="max-h-[180px] w-auto max-w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 relative overflow-hidden" style={{ background: "rgb(0,31,62)" }}>
        {/* Watermark pattern */}
        <div
          aria-hidden
          className="absolute inset-0 select-none pointer-events-none"
          style={{
            backgroundImage: `url(${IMG.brandIcon})`,
            backgroundRepeat: "repeat",
            backgroundSize: "160px 160px",
            opacity: 0.06,
          }}
        />

        <div className="max-w-[1300px] mx-auto px-4 relative z-10">
          <FadeIn>
            {/* Volt pill badge */}
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: "#E0F479", color: "rgb(0,31,62)", borderRadius: "2px", fontWeight: 500 }}
            >
              Why Choose Fortified Technologies?
            </span>
            {/* Full-width divider */}
            <div className="w-full h-px mb-8" style={{ background: "rgba(255,255,255,0.15)" }} aria-hidden />
            <h2 className="font-display uppercase mb-16" style={{ color: "#ffffff", fontSize: "37px", lineHeight: 1.1, maxWidth: "100%" }}>
              Our value is in bridging the gap between powerful technologies and real-world application. We specialize in making leading-edge systems work seamlessly within your organization.
            </h2>
          </FadeIn>
          {/* 3 columns with vertical dividers */}
          <div className="grid md:grid-cols-3 divide-x" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
            {[
              { title: "Comprehensive Portfolio", desc: "You gain access to a complete suite of integrated security, safety, and connectivity solutions." },
              { title: "Simplified Management",   desc: "You manage all your systems from one intuitive platform." },
              { title: "Dedicated Support",       desc: "You receive ongoing guidance to ensure your solutions continue working the way you need them to." },
            ].map((box, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex flex-col gap-4 px-8 first:pl-0 last:pr-0">
                  <Layers className="w-8 h-8" style={{ color: "#E0F479" }} />
                  <p className="font-display uppercase tracking-wide text-sm font-bold" style={{ color: "#E0F479" }}>{box.title}</p>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{box.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "rgb(244,245,241)" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <FadeIn>
              <span
                className="inline-block font-sans text-xs mb-4 px-3 py-1.5 rounded"
                style={{ border: "1px solid rgba(0,31,62,0.25)", color: "rgba(0,0,0,0.65)" }}
              >
                Industries Served
              </span>
              <h2 className="font-display uppercase mb-4" style={{ color: "rgb(0,31,62)", fontSize: "clamp(1.8rem,3vw,46px)", lineHeight: 1.1 }}>
                Serving Industries Across Canada
              </h2>
              <p className="font-sans mb-3" style={{ color: "rgba(0,0,0,0.75)", fontSize: "18px", lineHeight: 1.6 }}>
                You receive technology solutions designed for your industry, not one size fits all systems.
              </p>
              <p className="font-sans mb-8" style={{ color: "rgba(0,0,0,0.60)", fontSize: "14px" }}>
                Discover the industries supported and how these solutions apply to you.
              </p>
              <div className="flex flex-wrap gap-3">
                <VoltBtn to="/services/proactive-security">Explore Our Services &rarr;</VoltBtn>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 font-sans font-medium text-sm px-5 py-3 rounded-[6px] transition-colors hover:bg-[#001F3E] hover:text-white"
                  style={{ border: "1px solid rgba(0,31,62,0.35)", color: "#001F3E", background: "transparent" }}
                >
                  Connect With Us Now &rarr;
                </Link>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Oil and Gas Sector",                          desc: "Get support securing critical infrastructure, remote sites, and personnel with solutions designed for demanding environments and continuous operations." },
                { title: "Education",                                   desc: "Create safer campuses and learning environments with guidance on integrated security, access control, and monitoring for students, staff, and visitors." },
                { title: "Real Estate Development",                     desc: "Protect properties and manage access across growing developments with scalable systems that adapt as your projects expand." },
                { title: "Non-Profit Organizations",                    desc: "Operate safely and efficiently while staying within budget, using flexible security solutions that align with your mission." },
                { title: "Geographically Distributed Organizations",    desc: "Maintain visibility and control across multiple locations through centralized systems that keep every site connected and secure." },
              ].map((ind, i) => (
                <FadeIn key={i} delay={i * 0.07}>
                  <div
                    className="p-5 rounded-lg"
                    style={{
                      background: "rgb(255,255,255)",
                      border: "1px solid rgba(0,0,0,0.07)",
                      borderLeft: "4px solid rgb(0,31,62)",
                    }}
                  >
                    <p className="font-sans font-bold mb-2" style={{ color: "rgb(0,31,62)", fontSize: "14px" }}>{ind.title}</p>
                    <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>{ind.desc}</p>
                  </div>
                </FadeIn>
              ))}
              {/* Last card — volt accent */}
              <FadeIn delay={0.35}>
                <div
                  className="p-5 rounded-lg flex flex-col"
                  style={{ background: "#E0F479", border: "1px solid rgba(0,31,62,0.12)" }}
                >
                  <p className="font-sans font-bold mb-2" style={{ color: "rgb(0,31,62)", fontSize: "14px" }}>
                    Fortified Technologies &amp; Other Industries
                  </p>
                  <p className="font-sans text-sm leading-relaxed mb-4 flex-1" style={{ color: "rgb(0,31,62)" }}>
                    Access security and connectivity solutions tailored to your unique operational needs, regardless of industry or environment.
                  </p>
                  <Link
                    to="/industries"
                    className="group/ind flex items-center justify-between px-4 py-2.5 font-sans text-sm font-medium transition-colors duration-200 hover:bg-[#E0F479] hover:border-[#001F3E]"
                    style={{ background: "rgb(0,31,62)", color: "#ffffff", borderRadius: "4px" }}
                  >
                    <span>Explore Industries We Serve</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
      <section className="pt-20 pb-8" style={{ background: "rgb(255,255,255)" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.75)" }}>Our Services</p>
                <h2 className="font-display uppercase" style={{ color: "rgb(0,31,62)", fontSize: "clamp(1.8rem,3vw,46px)", lineHeight: 1.1 }}>
                  Trusted by Businesses, Proven by Results.
                </h2>
              </div>
              <div className="flex items-center lg:pt-8">
                <p className="font-sans" style={{ color: "rgba(0,0,0,0.75)", fontSize: "18px", lineHeight: 1.6 }}>
                  Our value is in bridging the gap between powerful technologies and real-world application. Discover comprehensive technology integration for modern businesses:
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      <section className="pb-20" style={{ background: "rgb(255,255,255)" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {services.map((srv, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Link to={srv.link} className="block group">
                  <div
                    style={{
                      minHeight: "350px",
                      borderRadius: "8px",
                      backgroundImage: `url(${srv.img})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      position: "relative",
                    }}
                  >
                    <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.28) 0%, transparent 45%)", borderRadius: "8px", zIndex: 0 }} />
                    {/* White pill label */}
                    <div className="relative z-10 px-3 pb-3">
                      <div
                        className="flex items-center justify-between px-4 py-2.5 group-hover:bg-white transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.92)",
                          backdropFilter: "blur(6px)",
                          borderRadius: "6px",
                        }}
                      >
                        <span
                          className="font-display uppercase text-xs tracking-wide leading-tight"
                          style={{ color: "rgb(0,31,62)", fontWeight: 700 }}
                        >
                          {srv.title}
                        </span>
                        <span
                          className="ml-3 shrink-0 w-6 h-6 flex items-center justify-center text-base font-light leading-none"
                          style={{ color: "rgb(0,31,62)" }}
                        >
                          +
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            {/* Card + navy bar share rounded corners via overflow-hidden */}
            <div className="rounded-xl overflow-hidden">

              {/* Card body — steel background */}
              <div className="p-8 md:p-12 flex flex-col md:flex-row gap-10" style={{ background: "#F4F5F1" }}>

                <div className="flex flex-col items-start gap-3 md:w-44 shrink-0">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "#D1D5DB" }}
                  >
                    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="20" cy="14" r="7" fill="#9CA3AF"/>
                      <path d="M4 36c0-8.837 7.163-16 16-16s16 7.163 16 16" fill="#9CA3AF"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-sm" style={{ color: "#001F3E" }}>{rev.name}</p>
                    <p className="font-sans text-xs mt-0.5" style={{ color: "#6B7280" }}>{rev.role}</p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={prevTestimonial}
                      aria-label="Previous testimonial"
                      className="w-9 h-9 flex items-center justify-center rounded cursor-pointer select-none
                        border border-[#D1D5DB] text-[#374151] bg-transparent
                        transition-all duration-200
                        hover:bg-[#001F3E] hover:text-white hover:border-[#001F3E] hover:scale-110 hover:shadow-md
                        active:scale-95"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      aria-label="Next testimonial"
                      className="w-9 h-9 flex items-center justify-center rounded cursor-pointer select-none
                        border border-[#D1D5DB] text-[#374151] bg-transparent
                        transition-all duration-200
                        hover:bg-[#001F3E] hover:text-white hover:border-[#001F3E] hover:scale-110 hover:shadow-md
                        active:scale-95"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 flex flex-col min-w-0">
                  <span
                    className="font-serif leading-none mb-3 select-none"
                    style={{ fontSize: "52px", color: "#001F3E", lineHeight: 1 }}
                  >
                    &ldquo;
                  </span>
                  <p className="font-sans leading-relaxed flex-1" style={{ color: "#001F3E", fontSize: "15px" }}>
                    {rev.text}
                  </p>
                  <div
                    className="flex items-center justify-between mt-8 pt-5"
                    style={{ borderTop: "1px solid #D1D5DB" }}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-sans font-bold" style={{ color: "#001F3E", fontSize: "22px" }}>5.0/5.0</span>
                      <span className="font-sans text-sm" style={{ color: "#6B7280" }}>{rev.ratingDesc}</span>
                    </div>
                    <span
                      className="font-serif leading-none select-none"
                      style={{ fontSize: "52px", color: "#001F3E", lineHeight: 1 }}
                    >
                      &rdquo;
                    </span>
                  </div>
                </div>

              </div>

              {/* Navy bar — inside the rounded card */}
              <div style={{ background: "#001F3E" }}>
                <div className="px-8 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <p
                    className="font-display uppercase"
                    style={{ color: "#ffffff", fontSize: "18px", letterSpacing: "0.04em" }}
                  >
                    What Our Clients Say
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center bg-white shrink-0">
                        <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                      </div>
                      <div className="flex flex-col leading-tight">
                        <span className="font-sans font-bold text-sm" style={{ color: "#E0F479" }}>5.0</span>
                        <span className="font-sans text-xs" style={{ color: "rgba(255,255,255,0.80)" }}>Google Reviews</span>
                      </div>
                    </div>
                    <VoltBtn to="/customers">Read All Testimonials &rarr;</VoltBtn>
                  </div>
                </div>
              </div>

            </div>
          </FadeIn>
        </div>
      </section>
      <section className="py-20" style={{ background: "rgb(255,255,255)" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-6 items-stretch">

            <FadeIn className="flex flex-col gap-5">
              <h2 className="font-display uppercase leading-tight" style={{ color: "rgb(0,31,62)", fontSize: "clamp(1.8rem,3vw,42px)" }}>
                Start Today With<br />Fortified Technologies
              </h2>
              <div
                className="overflow-hidden"
                style={{ borderRadius: "8px", minHeight: "300px" }}
              >
                <Img
                  src={IMG.officeLifestyle}
                  alt="Fortified Technologies team"
                  className="w-full h-full object-cover"
                  style={{ display: "block" }}
                />
              </div>
              {/* CTA card below image */}
              <div
                className="p-5"
                style={{
                  background: "rgba(0,31,62,0.9)",
                  borderRadius: "8px",
                }}
              >
                <p className="font-sans font-bold mb-1" style={{ color: "#ffffff", fontSize: "15px" }}>
                  Have a Question for us?
                </p>
                <p className="font-sans mb-4" style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", lineHeight: 1.6 }}>
                  Fill out the form, and let's talk about how we can support your business with tailored solutions.
                </p>
                <VoltBtn to="/contact-us">Get in Touch &rarr;</VoltBtn>
              </div>

              {/* Contact info cards */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:18448524299"
                  className="relative flex flex-col items-center gap-2 py-5 px-4 rounded-lg transition-colors hover:bg-gray-50 group"
                  style={{ border: "1px solid rgba(0,31,62,0.12)" }}
                >
                  <Phone className="w-5 h-5 mb-1" style={{ color: "#001F3E" }} />
                  <span className="font-sans font-bold text-xs" style={{ color: "#001F3E" }}>Call Us:</span>
                  <span className="font-sans text-sm" style={{ color: "#374151" }}>1 (844) 852-4299</span>
                  <ArrowRight
                    className="absolute top-4 right-4 w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    style={{ color: "#9CA3AF" }}
                  />
                </a>
                <a
                  href="mailto:info@fortified-tech.com"
                  className="relative flex flex-col items-center gap-2 py-5 px-4 rounded-lg transition-colors hover:bg-gray-50 group"
                  style={{ border: "1px solid rgba(0,31,62,0.12)" }}
                >
                  <Mail className="w-5 h-5 mb-1" style={{ color: "#001F3E" }} />
                  <span className="font-sans font-bold text-xs" style={{ color: "#001F3E" }}>Email Us:</span>
                  <span className="font-sans text-sm break-all" style={{ color: "#374151" }}>info@fortified-tech.com</span>
                  <ArrowRight
                    className="absolute top-4 right-4 w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    style={{ color: "#9CA3AF" }}
                  />
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="flex flex-col">
              <div className="flex flex-col overflow-hidden h-full" style={{ borderRadius: "8px", border: "1px solid rgba(0,0,0,0.10)" }}>
                {/* Gallery header */}
                <div className="flex items-center gap-3 px-5 py-4 shrink-0" style={{ background: "rgb(0,31,62)" }}>
                  <Img src={IMG.logoSteel} alt="Fortified Technologies" className="h-6 w-auto" width={156} height={24} />
                  <div style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.30)" }} />
                  <span className="font-sans font-semibold text-sm" style={{ color: "#ffffff" }}>Fortified Technologies Gallery</span>
                </div>
                {/* 3×3 photo grid */}
                <div className="grid grid-cols-3 gap-px flex-1" style={{ background: "rgba(0,0,0,0.08)" }}>
                  {IMG.gallery.slice(0, 9).map((img, i) => (
                    <div key={i} className="overflow-hidden" style={{ aspectRatio: "1" }}>
                      <Img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
                {/* Gallery footer buttons */}
                <div className="flex items-center gap-3 px-5 py-4 shrink-0" style={{ background: "#ffffff", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                  <VoltBtn to="/gallery">View All &rarr;</VoltBtn>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] font-[Outfit,sans-serif] font-[500] text-[14px] transition-colors hover:bg-[#001F3E] hover:text-white"
                    style={{ border: "1px solid #001F3E", color: "#001F3E" }}
                  >
                    Our Resources &rarr;
                  </Link>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>
      <section
        className="relative py-20 overflow-hidden"
        style={{ minHeight: "320px" }}
      >
        {/* Background image */}
        <Img
          src={IMG.retail}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          lazy={false}
        />
        {/* Dark navy overlay */}
        <div className="absolute inset-0" style={{ background: "rgba(0,31,62,0.78)" }} />
        {/* Content */}
        <div className="relative z-10 max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <h3
              className="font-display uppercase mb-6"
              style={{ fontSize: "clamp(1.8rem,4vw,52px)", lineHeight: 1.1 }}
            >
              <span style={{ color: "rgb(255,255,255)" }}>Elevate Security.<br />Simplify Management.<br /></span>
              <span style={{ color: "#E0F479" }}>Get Started Today.</span>
            </h3>
            <p className="font-sans mb-10 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", lineHeight: 1.7 }}>
              Have questions about how these solutions support your organization? Let's talk about what you need.
            </p>
            <VoltBtn to="/contact-us">Get In Touch &rarr;</VoltBtn>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
