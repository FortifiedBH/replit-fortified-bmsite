import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useState, type SyntheticEvent, type FormEvent } from "react";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

function PostImg({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!failed) {
      setFailed(true);
      (e.target as HTMLImageElement).style.display = "none";
    }
  };
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
      onError={handleError}
    />
  );
}

const allPosts = [
  {
    title: "Access Control Systems in Calgary: What Every Business Needs to Know",
    cat: "Security",
    date: "Apr 9, 2026",
    excerpt: "Key cards, mobile credentials, and cloud-managed platforms — how to choose the right access control system for your Calgary facility.",
    slug: "/access-control-systems-calgary",
    img: "/images/access-control-lock.webp",
  },
  {
    title: "Commercial Security Camera Installation in Calgary: A Complete Guide",
    cat: "Security",
    date: "Apr 9, 2026",
    excerpt: "Everything Calgary business owners need to know about IP cameras, AI analytics, outdoor-rated hardware, and choosing the right installation partner.",
    slug: "/commercial-security-cameras-calgary",
    img: "/images/cpted.webp",
  },
  {
    title: "Vape Detection Sensors for Calgary Schools and Workplaces",
    cat: "Security",
    date: "Apr 9, 2026",
    excerpt: "How air quality sensors detect vaping in washrooms and enclosed spaces without cameras — and what Calgary organizations need to know before deploying them.",
    slug: "/vape-detection-calgary-schools-workplaces",
    img: "/images/bathroom-vape-sensor.webp",
  },
  {
    title: "Structured Cabling in Calgary: Building the Foundation for Business Connectivity",
    cat: "Infrastructure",
    date: "Apr 9, 2026",
    excerpt: "Cat6A, fibre, and proper cable management — why getting your cabling infrastructure right is the most important technology investment you can make.",
    slug: "/structured-cabling-calgary",
    img: "/images/cabling.webp",
  },
  {
    title: "Video Surveillance Laws in Alberta: What Calgary Businesses Need to Know",
    cat: "Security",
    date: "Apr 9, 2026",
    excerpt: "Alberta's PIPA legislation sets clear rules for where cameras can be placed, what signage is required, and how footage must be stored. Here's what you need to know.",
    slug: "/alberta-video-surveillance-laws-businesses",
    img: "/images/corporate-offices-scaled.webp",
  },
  {
    title: "LTE Backup Solutions for Calgary Businesses: Never Lose Connectivity Again",
    cat: "Connectivity",
    date: "Apr 9, 2026",
    excerpt: "Calgary businesses lose thousands of dollars when their internet connection goes down. LTE backup provides automatic failover in seconds.",
    slug: "/lte-backup-solutions-calgary",
    img: "/images/lte-install.webp",
  },
  {
    title: "Choosing an Intercom System for Your Calgary Commercial Property",
    cat: "Security",
    date: "Apr 9, 2026",
    excerpt: "From audio-only to cloud-managed HD video intercoms — how to choose the right entry communication system for your Calgary building.",
    slug: "/commercial-intercom-systems-calgary",
    img: "/images/intercom-guest-main.webp",
  },
  {
    title: "Commercial Security Assessment in Calgary: Identifying Vulnerabilities Before They Become Incidents",
    cat: "Security",
    date: "Apr 9, 2026",
    excerpt: "A professional security assessment finds the gaps in your facility's defences before an incident exposes them — here's what it covers and what to expect.",
    slug: "/commercial-security-assessment-calgary",
    img: "/images/security-assessment-hero.webp",
  },
  {
    title: "Managed Network Solutions for Calgary's Multi-Location Businesses",
    cat: "Connectivity",
    date: "Apr 9, 2026",
    excerpt: "Managing network infrastructure across multiple Calgary locations is complex. Managed network solutions deliver enterprise-grade connectivity and support as a service.",
    slug: "/managed-network-solutions-calgary",
    img: "/images/connectivity.webp",
  },
  {
    title: "Smart Building Technology in Calgary: Integrating Security, Access, and Environmental Monitoring",
    cat: "Infrastructure",
    date: "Apr 9, 2026",
    excerpt: "When access control, cameras, air quality sensors, and networking share data through a unified platform, the result is something greater than the sum of its parts.",
    slug: "/smart-building-technology-calgary",
    img: "/images/engineers-working.webp",
  },
  {
    title: "The Future of Cloud-Based Security Systems",
    cat: "Infrastructure",
    date: "Nov 25, 2025",
    excerpt: "Exploring how modern organizations are transforming their security infrastructure with cloud-based platforms.",
    slug: "/the-future-of-cloud-based-security-systems",
    img: "/images/leadership.webp",
  },
  {
    title: "Network Integration Strategies for Distributed Organizations",
    cat: "Connectivity",
    date: "Nov 25, 2025",
    excerpt: "Practical approaches to building resilient and secure communication networks across multiple locations.",
    slug: "/network-integration-strategies-for-distributed-organizations",
    img: "/images/office-lifestyle.webp",
  },
  {
    title: "Smart Technology Solutions for Modern Businesses",
    cat: "Security",
    date: "Nov 25, 2025",
    excerpt: "Innovative approaches to technology integration across multiple industries and business types.",
    slug: "/smart-technology-solutions-for-modern-businesses",
    img: "/images/retail.webp",
  },
  {
    title: "IP Cameras vs. Analog: Which Security Camera System Is Right for Your Calgary Business?",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Analog or IP cameras for your Calgary business? Understand the real differences in image quality, scalability, storage, and total cost before you invest.",
    slug: "/ip-cameras-vs-analog-calgary",
    img: "/images/cpted.webp",
  },
  {
    title: "Cloud-Based Access Control in Calgary: Benefits, Costs, and What to Expect",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Cloud access control gives Calgary businesses remote management, instant credential changes, and multi-site scalability. Here's what to expect before you upgrade.",
    slug: "/cloud-access-control-calgary",
    img: "/images/access-control-lock.webp",
  },
  {
    title: "Retail Loss Prevention Technology in Calgary: Cameras, AI, and Smarter Shrink Control",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Retail shrink costs Calgary businesses thousands annually. Here's how cameras, AI analytics, and access control work together to cut losses.",
    slug: "/retail-loss-prevention-calgary",
    img: "/images/retail.webp",
  },
  {
    title: "Parking Lot Security Systems in Calgary: Protecting Vehicles and People After Hours",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Parking lots are high-risk zones for theft and vandalism. Learn how Calgary businesses are securing their lots with cameras, LPR, and remote monitoring.",
    slug: "/parking-lot-security-calgary",
    img: "/images/security-assessment-hero.webp",
  },
  {
    title: "Business Wi-Fi Solutions in Calgary: Why Consumer Routers Aren't Enough",
    cat: "Connectivity",
    date: "Apr 10, 2026",
    excerpt: "Consumer routers fail in commercial environments. Learn what enterprise Wi-Fi means for Calgary businesses — coverage, capacity, security, and management.",
    slug: "/wifi-solutions-calgary-business",
    img: "/images/connectivity.webp",
  },
  {
    title: "Remote Video Monitoring for Calgary Businesses: How Live Alarm Response Works",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Remote video monitoring goes beyond traditional alarms — trained operators watch your Calgary property live and intervene before damage occurs.",
    slug: "/remote-video-monitoring-calgary",
    img: "/images/lte-install.webp",
  },
  {
    title: "Visitor Management Systems for Calgary Offices: Replacing the Paper Sign-In Sheet",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Paper sign-in sheets don't tell you who's actually in your building. Modern visitor management gives Calgary offices a complete, searchable visitor record.",
    slug: "/visitor-management-systems-calgary",
    img: "/images/intercom-guest-main.webp",
  },
  {
    title: "Network Switches and Routing for Calgary Commercial Buildings: A Practical Guide",
    cat: "Infrastructure",
    date: "Apr 10, 2026",
    excerpt: "The network switch is the heart of your building's infrastructure. What Calgary businesses need to know about PoE, managed switches, VLANs, and rack design.",
    slug: "/network-switches-calgary",
    img: "/images/cabling.webp",
  },
  {
    title: "Emergency Communication Systems for Calgary Buildings: Mass Notification and Paging",
    cat: "Infrastructure",
    date: "Apr 10, 2026",
    excerpt: "When a critical incident occurs, your building needs to communicate clearly and instantly. What Calgary businesses need to know about mass notification systems.",
    slug: "/emergency-communication-systems-calgary",
    img: "/images/engineers-working.webp",
  },
  {
    title: "Security Camera Storage in Calgary: On-Site NVR, Cloud, or Hybrid?",
    cat: "Infrastructure",
    date: "Apr 10, 2026",
    excerpt: "How you store security footage matters as much as how you capture it. Compare on-site NVR, cloud, and hybrid storage for Calgary commercial camera systems.",
    slug: "/security-camera-storage-calgary",
    img: "/images/corporate-offices-scaled.webp",
  },
  {
    title: "Calculating the ROI of a Commercial Security System in Calgary",
    cat: "Security",
    date: "Apr 10, 2026",
    excerpt: "Security systems aren't just a cost — they're an investment with measurable returns. How Calgary businesses can calculate the real ROI of commercial security technology.",
    slug: "/security-system-roi-calgary",
    img: "/images/leadership.webp",
  },
];

const categories = ["All", "Security", "Connectivity", "Infrastructure"];

const testimonials = [
  { name: "Kurtis N", role: "Customer", rating: "Excellent, professional products & service", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company to anyone." },
  { name: "Greg F",   role: "Customer", rating: "Top notch service and support",              text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
  { name: "Breck C.", role: "Customer", rating: "Great experience, highly recommended",       text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system – which I'm very happy to buy from Josh!!! Thanks Guys!" },
];

export function CategoryLayout({ activeCategory }: { activeCategory: string }) {
  const canonicalPath = activeCategory === "All"
    ? "https://fortified-tech.com/blog"
    : `https://fortified-tech.com/category/${activeCategory.toLowerCase()}`;

  useSEO({
    title: activeCategory === "All"
      ? "Articles & Insights | Fortified Technologies"
      : `${activeCategory} Insights | Fortified Technologies`,
    description: activeCategory === "All"
      ? "Security insights, industry news, and practical advice on access control, video surveillance, networking, and smart building technology from Fortified Technologies."
      : activeCategory === "Security"
      ? "Expert security insights covering access control, video surveillance, live video alarms, and proactive security strategies for Calgary businesses."
      : activeCategory === "Connectivity"
      ? "Networking and connectivity articles covering LTE backup, enterprise Wi-Fi, structured cabling, and managed network solutions for Calgary businesses."
      : "Infrastructure technology insights covering structured cabling, cloud platforms, and smart building integration for modern Calgary organizations.",
    canonical: canonicalPath,
  });

  const filtered = activeCategory === "All" ? allPosts : allPosts.filter(p => p.cat === activeCategory);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  return (
    <Layout>
      <PageHeader
        title={activeCategory === "All" ? "Stay Informed With Insights From Fortified Technologies." : `${activeCategory} Insights`}
        subtitle="Our Articles and Blog section offers valuable resources, including expert tips, industry news, and practical advice on enhancing security and connectivity for your business."
        breadcrumbs={[{ label: "Articles and Blog", href: "/blog" }, ...(activeCategory !== "All" ? [{ label: activeCategory }] : [])]}
      />

      {/* Category filters */}
      <section style={{ background: STEEL, borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
        <div className="max-w-[1300px] mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const isActive = activeCategory === cat;
              return (
                <Link
                  key={cat}
                  to={cat === "All" ? "/blog" : `/category/${cat.toLowerCase()}`}
                  className="px-5 py-2 font-sans text-xs font-medium transition-colors"
                  style={{
                    borderRadius: "4px",
                    background: isActive ? NAVY : "#ffffff",
                    color: isActive ? "#ffffff" : "rgba(0,31,62,0.70)",
                    border: isActive ? `1px solid ${NAVY}` : "1px solid rgba(0,0,0,0.12)",
                  }}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          {filtered.length > 0 ? (
            <>
              {/* Featured first post */}
              <FadeIn>
                <Link
                  to={filtered[0].slug}
                  className="group flex flex-col lg:flex-row mb-10 overflow-hidden"
                  style={{ borderRadius: "6px", minHeight: "400px" }}
                >
                  {/* Image */}
                  <div className="relative lg:w-[58%] overflow-hidden" style={{ minHeight: "300px" }}>
                    <div
                      className="absolute top-4 left-4 z-10 flex items-center justify-center rounded-full"
                      style={{ width: "44px", height: "44px", backgroundColor: VOLT }}
                    >
                      <img src="/images/brand-icon.png" alt="Fortified" className="w-6 h-6 object-contain" />
                    </div>
                    <PostImg src={filtered[0].img} alt={filtered[0].title} />
                  </div>
                  {/* Panel */}
                  <div className="lg:w-[42%] flex flex-col justify-between p-10" style={{ backgroundColor: NAVY }}>
                    <div>
                      <span
                        className="inline-block font-sans text-xs font-semibold px-3 py-1 mb-6"
                        style={{ background: VOLT, color: NAVY, borderRadius: "3px" }}
                      >
                        {filtered[0].cat}
                      </span>
                      <h2
                        className="font-display uppercase mb-4 leading-tight"
                        style={{ color: "#ffffff", fontSize: "clamp(1.4rem,2.2vw,2rem)" }}
                      >
                        {filtered[0].title}
                      </h2>
                      <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                        {filtered[0].excerpt}
                      </p>
                    </div>
                    <div className="mt-8">
                      <span
                        className="inline-flex items-center gap-2 font-sans font-semibold text-sm px-5 py-3 transition-opacity group-hover:opacity-80"
                        style={{ background: VOLT, color: NAVY, borderRadius: "4px" }}
                      >
                        Read Now <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>

              {/* Remaining posts grid */}
              {filtered.length > 1 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.slice(1).map((post, i) => (
                    <FadeIn key={i} delay={i * 0.1}>
                      <Link
                        to={post.slug}
                        className="group flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        style={{
                          background: "#ffffff",
                          border: "1px solid rgba(0,0,0,0.09)",
                          borderRadius: "4px",
                          overflow: "hidden",
                        }}
                      >
                        <div className="overflow-hidden" style={{ height: "220px" }}>
                          <PostImg src={post.img} alt={post.title} />
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                          <div className="flex items-center justify-between mb-4">
                            <span
                              className="font-sans text-xs font-medium px-2 py-1"
                              style={{ background: VOLT, color: NAVY, borderRadius: "2px" }}
                            >
                              {post.cat}
                            </span>
                            <span className="font-sans text-xs" style={{ color: "rgba(0,0,0,0.45)" }}>{post.date}</span>
                          </div>
                          <h3
                            className="font-display uppercase text-sm mb-3 flex-1 leading-snug"
                            style={{ color: NAVY, fontWeight: 700 }}
                          >
                            {post.title}
                          </h3>
                          <p className="font-sans text-xs leading-relaxed mb-5" style={{ color: "rgba(0,0,0,0.55)" }}>
                            {post.excerpt}
                          </p>
                          <span
                            className="inline-flex items-center gap-1 font-sans text-xs font-medium transition-colors group-hover:text-[#E0F479]"
                            style={{ color: NAVY }}
                          >
                            Read Article <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    </FadeIn>
                  ))}
                </div>
              )}
            </>
          ) : (
            <FadeIn>
              <div
                className="text-center py-20"
                style={{ background: STEEL, borderRadius: "4px", border: "1px dashed rgba(0,0,0,0.15)" }}
              >
                <p className="font-sans text-sm" style={{ color: "rgba(0,0,0,0.45)" }}>No articles found in this category yet.</p>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Newsletter sign-up */}
      <section
        className="py-20"
        style={{
          backgroundColor: NAVY,
          backgroundImage: "url(/images/pattern-bg.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-3 leading-tight"
              style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)" }}
            >
              <span style={{ color: "#ffffff" }}>Stay Informed With</span>
              <br />
              <span style={{ color: VOLT }}>Our Newsletter</span>
            </h2>
            <p className="font-sans text-sm mb-8" style={{ color: "rgba(255,255,255,0.60)" }}>
              Get the latest technology integration and security insights delivered directly to your inbox
            </p>
            {subscribed ? (
              <p className="font-sans font-semibold text-sm" style={{ color: VOLT }}>
                Thanks for subscribing! We'll be in touch soon.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-0 max-w-[500px] mx-auto" style={{ borderRadius: "4px", overflow: "hidden" }}>
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 font-sans text-sm px-5 py-3.5 outline-none"
                  style={{ background: "#ffffff", color: NAVY, border: "none" }}
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm px-6 py-3.5 transition-opacity hover:opacity-85 whitespace-nowrap"
                  style={{ background: VOLT, color: NAVY, border: "none", cursor: "pointer" }}
                >
                  Subscribe <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            <p className="font-sans text-xs mt-4" style={{ color: "rgba(255,255,255,0.35)" }}>
              By subscribing, you agree to our privacy policy
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <span
                className="inline-flex w-fit self-start font-sans text-[11px] px-2.5 py-1 mb-4"
                style={{ background: "#F1F1F1", color: "rgba(0,31,62,0.68)", borderRadius: "3px" }}
              >
                Client Feedback
              </span>
              <h2
                className="font-display uppercase"
                style={{ color: NAVY, fontSize: "clamp(1.4rem,2.6vw,2.2rem)" }}
              >
                What Our Clients Are Saying
              </h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div
                  className="flex flex-col h-full p-8"
                  style={{
                    background: "#ffffff",
                    borderRadius: "4px",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderLeft: `3px solid ${VOLT}`,
                  }}
                >
                  <Quote className="w-6 h-6 mb-4" style={{ color: VOLT }} />
                  <p className="font-sans text-sm leading-relaxed flex-1 mb-6" style={{ color: "rgba(0,0,0,0.65)" }}>
                    "{t.text}"
                  </p>
                  <div>
                    <p className="font-sans font-bold text-sm" style={{ color: NAVY }}>{t.name}</p>
                    <p className="font-sans text-xs mt-0.5" style={{ color: "rgba(0,0,0,0.45)" }}>{t.rating}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
