import { Layout } from "@/components/Layout";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronRight, Star, Building2, GraduationCap, Landmark, Heart, Globe, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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

const IMG = {
  hero:              "https://fortified-tech.com/wp-content/uploads/2025/11/CY53-E_BBox_In_Situ_BG.png",
  logo:              "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_horizontal-icon_volt-navy-1024x154.png",
  logoSteel:         "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_horizontal-icon_volt-steel-300x46.png",
  proactiveSecurity: "https://fortified-tech.com/wp-content/uploads/2025/11/250813_Interior_Lobby_Command_Devices_Print_Main0024.png",
  accessControl:     "https://fortified-tech.com/wp-content/uploads/2025/11/240612_AD34-AppleWallet_0045_03472300_R2.jpg",
  intercom:          "https://fortified-tech.com/wp-content/uploads/2025/11/240917_INTERCOM_COMMAND_CALL_UNLOCK0.png",
  liveVideoAlarm:    "https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R53501_R1.jpg",
  connectivity:      "https://fortified-tech.com/wp-content/uploads/2025/11/250130_Alarms_LTE-Install_DM.jpg",
  cabling:           "https://fortified-tech.com/wp-content/uploads/2025/11/250423_WAREHOUSE-ATL_7R54402_R1.jpg",
  cpted:             "https://fortified-tech.com/wp-content/uploads/2025/11/201201_Dome_MentalHealthInSitu03_R1.jpg",
  airQuality:        "https://fortified-tech.com/wp-content/uploads/2025/11/221025_SV23_meeting_DSC04633_R1-scaled.jpg",
  guestManagement:   "https://fortified-tech.com/wp-content/uploads/2025/12/210128_Dome_GolfClub_AdobeStock_145249803_R1-min-scaled.jpg",
  officeLifestyle:   "https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R52463_R1.jpg",
  leadership:        "https://fortified-tech.com/wp-content/uploads/2025/11/230227_Leadership_VKD00119_R1.jpg",
  retail:            "https://fortified-tech.com/wp-content/uploads/2025/11/230831_Sylvie_Retail_Main.png",
  avatar:            "https://fortified-tech.com/wp-content/uploads/2025/12/download-150x150.png",
  gallery: [
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-97-aa86tg.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-154-hcrr92.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-3334-rx85o8.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-18846-n5w2k2.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-62396-2a7qpo-scaled.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-64817-d3q57g.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-26853-ayuqpw-scaled.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-315-z6fcix-scaled.jpg",
    "https://fortified-tech.com/wp-content/uploads/2025/12/down-net_http20251223-17024-twq3v7-scaled.jpg",
  ],
  clientLogos: Array.from({ length: 31 }, (_, i) => `https://fortified-tech.com/wp-content/uploads/2025/12/${i + 1}.png`),
};

const services = [
  { title: "Proactive Security",         desc: "The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action.", link: "/services/proactive-security",               img: IMG.proactiveSecurity },
  { title: "Access Control",             desc: "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.",                                              link: "/services/access-control",                   img: IMG.accessControl },
  { title: "Intercom Systems",           desc: "State of the art communication and remote door control for doors, gates, and garage doors.",                                                                         link: "/services/intercom-systems",                 img: IMG.intercom },
  { title: "Live Video Alarm",           desc: "Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before an incident can occur.", link: "/services/live-video-alarm",                 img: IMG.liveVideoAlarm },
  { title: "Connectivity Solutions",     desc: "Stay connected with LTE and Wireless network solutions.",                                                                                                           link: "/services/connectivity-solutions",            img: IMG.connectivity },
  { title: "Cabling Services",           desc: "Professional structured low-voltage and fiber cabling.",                                                                                                            link: "/services/cabling-services",                 img: IMG.cabling },
  { title: "Security Assessment (CPTED)",desc: "Proactive security audits identifying design strategies to prevent crime and enhance safety.",                                                                       link: "/services/security-assessment-cpted",        img: IMG.cpted },
  { title: "Air Quality Monitoring",     desc: "Advanced environmental monitoring systems for healthier indoor spaces.",                                                                                             link: "/services/air-quality-monitoring",            img: IMG.airQuality },
  { title: "Guest Management",           desc: "Streamlined visitor and workplace management solutions.",                                                                                                            link: "/services/guest-management-workplace-solutions", img: IMG.guestManagement },
];

const industries = [
  { icon: Building2,    title: "Oil and Gas Sector",          desc: "Get support securing critical infrastructure, remote sites, and personnel with solutions designed for demanding environments and continuous operations." },
  { icon: GraduationCap,title: "Education",                   desc: "Create safer campuses and learning environments with guidance on integrated security, access control, and monitoring for students, staff, and visitors." },
  { icon: Landmark,     title: "Real Estate Development",     desc: "Protect properties and manage access across growing developments with scalable systems that adapt as your projects expand." },
  { icon: Heart,        title: "Non-Profit Organizations",    desc: "Operate safely and efficiently while staying within budget, using flexible security solutions that align with your mission." },
  { icon: Globe,        title: "Distributed Organizations",   desc: "Maintain visibility and control across multiple locations through centralized systems that keep every site connected and secure." },
  { icon: Briefcase,    title: "Other Industries",            desc: "Access security and connectivity solutions tailored to your unique operational needs, regardless of industry or environment." },
];

export default function Home() {
  useSEO({
    title: "Fortified Technologies | Integrated Security & Connectivity Solutions",
    description: "Bridging advanced technology with your real-world needs. Security as a Platform, access control, intercom, live video alarm, connectivity and more — across Canada.",
    ogImage: "https://fortified-tech.com/wp-content/uploads/2025/11/CY53-E_BBox_In_Situ_BG.png",
  });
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
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "0",
          position: "relative",
        }}
      >
        {/* Dark overlay — matches live site: 190deg gradient */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(190deg, rgba(0,31,62,0.07) 15%, #001F3E 85%)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
        {/* Content — bottom-left, with blur overlay */}
        <div
          className="relative z-10 max-w-[1300px] mx-auto px-4 w-full"
          style={{ marginBottom: "10vh" }}
        >
          <FadeIn>
            <div
              style={{
                display: "inline-block",
                backdropFilter: "blur(5px)",
                WebkitBackdropFilter: "blur(5px)",
                background: "rgba(0,31,62,0.25)",
                borderRadius: "4px",
                padding: "2.5rem 2.5rem 2.5rem 0",
                maxWidth: "750px",
              }}
            >
              <h1
                className="font-display uppercase leading-[1.1]"
                style={{ color: "#ffffff", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", marginBottom: "1.25rem" }}
              >
                Secure Your Business with{" "}
                <span style={{ color: "#E0F479" }}>Seamless</span>{" "}
                <span style={{ color: "#E0F479" }}>Technology</span>{" "}
                Integration
              </h1>
              <p className="font-sans" style={{ color: "rgba(255,255,255,0.80)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "520px" }}>
                Deliver confidence, security, and reliability where it matters most for you.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link to="/services/proactive-security">Explore Our Services</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact-us">Request A Quote</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">Book a Virtual Call</a>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-14">
            <Img src={IMG.logo} alt="Fortified Technologies logo" className="h-10 mx-auto mb-4" lazy={false} />
            <h2 className="text-3xl md:text-4xl font-display uppercase" style={{ color: "#001F3E" }}>Your Local Security Partner</h2>
            <p className="font-sans mt-3 max-w-xl mx-auto" style={{ color: "rgba(0,0,0,0.55)" }}>Bridging advanced technology with your real-world needs.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Tailored Solutions for Complex Challenges", desc: "Access 7+ integrated systems; from surveillance to air quality, all working together for you.", cta: "Learn More", link: "/resources/about-us",        img: IMG.leadership },
              { title: "Simplified Management Platforms",          desc: "Manage everything easily; through a single, intuitive platform.",                                    cta: "Explore Now", link: "/services/proactive-security", img: IMG.proactiveSecurity },
              { title: "Unmatched Customer Support",               desc: "Receive dedicated support with expert guidance focused on your success.",                             cta: "Contact Us",  link: "/contact-us",              img: IMG.retail },
            ].map((prop, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full overflow-hidden group hover:-translate-y-1 transition-transform duration-300" style={{ borderColor: "rgba(0,0,0,0.10)" }}>
                  <div className="h-52 overflow-hidden">
                    <Img src={prop.img} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="font-display text-lg mb-3 uppercase" style={{ color: "#001F3E" }}>{prop.title}</h4>
                    <p className="font-sans text-sm mb-4" style={{ color: "rgba(0,0,0,0.55)" }}>{prop.desc}</p>
                    <Link to={prop.link} className="font-display text-sm tracking-wider uppercase flex items-center transition-colors text-[#001F3E] hover:text-[#0F3D3A]">
                      {prop.cta} <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 border-y" style={{ backgroundColor: "#F4F5F1", borderColor: "rgba(0,0,0,0.08)" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {["Integrity", "Innovation & Quality", "Customer Focus"].map((val, i) => (
              <span key={i} className="text-sm font-display uppercase tracking-wider" style={{ color: "rgba(0,0,0,0.50)" }}>{val}</span>
            ))}
          </div>
          <div className="mt-3">
            <Link to="/resources/about-us" className="font-display text-xs tracking-wider uppercase transition-colors" style={{ color: "#001F3E" }}>Learn More</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="rounded-2xl overflow-hidden">
                <Img src={IMG.officeLifestyle} alt="Fortified Technologies team performing a security system installation" className="w-full h-[420px] object-cover" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-display mb-6 uppercase" style={{ color: "#001F3E" }}>The Fortified Difference</h2>
              <p className="font-sans leading-relaxed mb-4 text-sm" style={{ color: "rgba(0,0,0,0.60)" }}>
                At Fortified Technologies, we don't invent the platforms, we make them work for you. As your integration partner, you receive end to end support, including consultation, system design, installation, and ongoing technical assistance.
              </p>
              <p className="font-sans leading-relaxed mb-4 text-sm" style={{ color: "rgba(0,0,0,0.60)" }}>
                With decades of field experience dating back to 1995, you gain confidence from solutions built specifically around your organization's challenges.
              </p>
              <p className="font-sans leading-relaxed mb-8 text-sm" style={{ color: "rgba(0,0,0,0.60)" }}>
                What defines the Fortified Difference is how we bring technology to life for you. When you choose us, you get more than just products, you get a partner committed to your long-term security and operational success.
              </p>
              <Button asChild>
                <Link to="/services/proactive-security">Explore Our Services</Link>
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white overflow-hidden" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="text-center mb-6">
          <h3 className="font-display text-xs uppercase tracking-widest" style={{ color: "rgba(0,0,0,0.40)" }}>Proudly Trusted By:</h3>
        </div>
        <div className="relative overflow-hidden flex">
          <div className="whitespace-nowrap flex gap-10 items-center animate-[marquee_60s_linear_infinite] px-4 shrink-0" style={{ willChange: "transform" }}>
            {IMG.clientLogos.map((logo, i) => (
              <Img key={i} src={logo} alt="" width={120} height={40} className="h-10 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all shrink-0" />
            ))}
          </div>
          <div className="whitespace-nowrap flex gap-10 items-center animate-[marquee_60s_linear_infinite] px-4 shrink-0" style={{ willChange: "transform" }} aria-hidden="true">
            {IMG.clientLogos.map((logo, i) => (
              <Img key={i} src={logo} alt="" width={120} height={40} className="h-10 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all shrink-0" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ backgroundColor: "#001F3E" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <p className="text-sm font-display uppercase tracking-widest mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>Why Choose Fortified Technologies?</p>
            <blockquote className="text-xl md:text-2xl lg:text-3xl font-display leading-snug uppercase text-white">
              <span style={{ color: "#E0F479" }}>Our value is in bridging the gap between powerful technologies and real-world application.</span>{" "}
              We specialize in making leading-edge systems work seamlessly within your organization.
            </blockquote>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { title: "Comprehensive Portfolio", desc: "You gain access to a complete suite of integrated security, safety, and connectivity solutions." },
              { title: "Simplified Management",   desc: "You manage all your systems from one intuitive platform." },
              { title: "Dedicated Support",       desc: "You receive ongoing guidance to ensure your solutions continue working the way you need them to." },
            ].map((val, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-left pt-6" style={{ borderTop: "1px solid rgba(224,244,121,0.30)" }}>
                  <h4 className="font-display uppercase tracking-wider text-sm mb-3" style={{ color: "#E0F479" }}>{val.title}</h4>
                  <p className="font-sans text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>{val.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center mb-4">
            <p className="text-sm font-display uppercase tracking-widest mb-2" style={{ color: "rgba(0,0,0,0.45)" }}>Industries Served</p>
            <h2 className="text-3xl md:text-4xl font-display uppercase" style={{ color: "#001F3E" }}>Serving Industries Across Canada</h2>
            <p className="font-sans mt-3 max-w-2xl mx-auto text-sm" style={{ color: "rgba(0,0,0,0.55)" }}>
              You receive technology solutions designed for your industry, not one size fits all systems.
            </p>
          </FadeIn>
          <FadeIn className="text-center mb-12">
            <p className="text-sm font-sans" style={{ color: "rgba(0,0,0,0.50)" }}>Discover the industries supported and how these solutions apply to you.</p>
            <div className="flex justify-center gap-4 mt-4">
              <Button asChild><Link to="/services/proactive-security">Explore Our Services</Link></Button>
              <Button variant="outline" asChild><Link to="/contact-us">Connect With Us Now</Link></Button>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  className="p-6 rounded-xl h-full group transition-all bg-[#F4F5F1] border border-black/10 hover:border-[#001F3E]/25"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "#001F3E" }}>
                    <ind.icon className="w-6 h-6" style={{ color: "#E0F479" }} />
                  </div>
                  <h4 className="font-display text-base mb-2 uppercase" style={{ color: "#001F3E" }}>{ind.title}</h4>
                  <p className="text-sm font-sans leading-relaxed" style={{ color: "rgba(0,0,0,0.55)" }}>{ind.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F4F5F1" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {IMG.gallery.slice(0, 8).map((img, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="overflow-hidden rounded-lg">
                  <Img src={img} alt="" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <FadeIn className="max-w-2xl">
              <p className="text-sm font-display uppercase tracking-widest mb-2" style={{ color: "rgba(0,0,0,0.45)" }}>Our Services</p>
              <h2 className="text-3xl md:text-4xl font-display uppercase" style={{ color: "#001F3E" }}>Trusted by Businesses, Proven by Results.</h2>
              <p className="font-sans mt-3 text-sm" style={{ color: "rgba(0,0,0,0.55)" }}>Our value is in bridging the gap between powerful technologies and real-world application. Discover comprehensive technology integration for modern businesses:</p>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    {/* Gradient overlay */}
                    <div
                      aria-hidden
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(0,31,62,0.88) 0%, rgba(0,31,62,0.40) 55%, rgba(0,31,62,0.05) 100%)",
                        borderRadius: "8px",
                        zIndex: 0,
                      }}
                    />
                    {/* Text content at bottom */}
                    <div
                      className="relative z-10"
                      style={{ padding: "40px 20px 20px 20px" }}
                    >
                      <h4 className="font-display text-base uppercase mb-2 transition-colors" style={{ color: "#ffffff" }}>
                        {srv.title}
                      </h4>
                      <p className="font-sans text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.75)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {srv.desc}
                      </p>
                      <span className="font-display text-xs tracking-wider uppercase flex items-center transition-colors" style={{ color: "#E0F479" }}>
                        Read Details <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#F4F5F1" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Breck C.",  text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system – which I'm very happy to buy from Josh!!! Thanks Guys!" },
                  { name: "Kurtis N", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company to anyone." },
                  { name: "Greg F",   text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
                ].map((review, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <Card className="h-full" style={{ borderColor: "rgba(0,0,0,0.09)", backgroundColor: "#ffffff" }}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Img src={IMG.avatar} alt={`${review.name} profile photo`} className="w-10 h-10 rounded-full" />
                          <div>
                            <p className="font-display text-sm" style={{ color: "#001F3E" }}>{review.name}</p>
                            <p className="text-xs font-sans" style={{ color: "rgba(0,0,0,0.45)" }}>Customer</p>
                          </div>
                        </div>
                        <p className="font-sans text-sm leading-relaxed mb-4" style={{ color: "rgba(0,0,0,0.60)" }}>{review.text}</p>
                        <div className="flex items-center gap-2 pt-3" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                          <span className="font-display text-sm" style={{ color: "#001F3E" }}>5.0/5.0</span>
                          <div className="flex">{[1,2,3,4,5].map(n => <Star key={n} className="w-3 h-3" style={{ fill: "#E0F479", color: "#E0F479" }}/>)}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </FadeIn>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <FadeIn delay={0.3}>
                <div className="sticky top-24">
                  <p className="font-display text-xs uppercase tracking-widest mb-2" style={{ color: "rgba(0,0,0,0.45)" }}>What Our Clients Say</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl font-display" style={{ color: "#001F3E" }}>5.0</span>
                  </div>
                  <div className="flex mb-3">{[1,2,3,4,5].map(n => <Star key={n} className="w-5 h-5" style={{ fill: "#E0F479", color: "#E0F479" }}/>)}</div>
                  <p className="text-sm font-sans mb-1" style={{ color: "rgba(0,0,0,0.55)" }}>Excellent, professional products & service</p>
                  <a href="https://www.google.com/" target="_blank" rel="noreferrer" className="text-sm font-display uppercase tracking-wider transition-colors" style={{ color: "#001F3E" }}>Google Reviews</a>
                  <div className="mt-6">
                    <Button variant="outline" asChild><Link to="/customers">Read All Testimonials</Link></Button>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <p className="text-sm font-display uppercase tracking-widest mb-2" style={{ color: "rgba(0,0,0,0.45)" }}>Get In Touch</p>
              <h2 className="text-3xl md:text-4xl font-display uppercase mb-6" style={{ color: "#001F3E" }}>
                Start Today With Fortified Technologies
              </h2>
              <p className="font-sans mb-3 text-sm" style={{ color: "rgba(0,0,0,0.60)" }}>Have a Question for us?</p>
              <p className="font-sans mb-8 text-sm" style={{ color: "rgba(0,0,0,0.60)" }}>Fill out the form, and let's talk about how we can support your business with tailored solutions.</p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Button size="lg" asChild>
                  <Link to="/contact-us">Get in Touch</Link>
                </Button>
              </div>
              <div className="flex flex-col gap-3 text-sm font-sans">
                <a href="tel:18448524299" className="font-display transition-colors" style={{ color: "#001F3E" }}>
                  Call Us: +1 (844) 852-4299
                </a>
                <a href="mailto:info@fortified-tech.com" className="font-display transition-colors" style={{ color: "#001F3E" }}>
                  Email Us: info@fortified-tech.com
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-3">
                {IMG.gallery.slice(0, 4).map((img, i) => (
                  <div key={i} className="overflow-hidden rounded-lg">
                    <Img src={img} alt="" className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
