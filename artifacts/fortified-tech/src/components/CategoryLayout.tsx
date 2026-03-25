import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useState, type SyntheticEvent } from "react";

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
    title: "The Future of Cloud-Based Security Systems",
    cat: "Infrastructure",
    date: "Nov 25, 2025",
    excerpt: "Exploring how modern organizations are transforming their security infrastructure with cloud-based platforms.",
    slug: "/the-future-of-cloud-based-security-systems",
    img: "https://fortified-tech.com/wp-content/uploads/2025/11/230227_Leadership_VKD00119_R1.jpg",
  },
  {
    title: "Network Integration Strategies for Distributed Organizations",
    cat: "Connectivity",
    date: "Nov 25, 2025",
    excerpt: "Practical approaches to building resilient and secure communication networks across multiple locations.",
    slug: "/network-integration-strategies-for-distributed-organizations",
    img: "https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R52463_R1.jpg",
  },
  {
    title: "Smart Technology Solutions for Modern Businesses",
    cat: "Security",
    date: "Nov 25, 2025",
    excerpt: "Innovative approaches to technology integration across multiple industries and business types.",
    slug: "/smart-technology-solutions-for-modern-businesses",
    img: "https://fortified-tech.com/wp-content/uploads/2025/11/230831_Sylvie_Retail_Main.png",
  },
];

const categories = ["All", "Security", "Connectivity", "Infrastructure"];

export function CategoryLayout({ activeCategory }: { activeCategory: string }) {
  useSEO({
    title: activeCategory === "All"
      ? "Articles & Insights | Fortified Technologies"
      : `${activeCategory} Insights | Fortified Technologies`,
    description: "Expert tips, industry news, and practical advice on enhancing security and connectivity for your business.",
  });

  const filtered = activeCategory === "All" ? allPosts : allPosts.filter(p => p.cat === activeCategory);

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Articles and Blog", href: "/blog" }, { label: activeCategory }]} />

      {/* Hero */}
      <section className="py-16" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn>
            <span
              className="inline-block font-sans text-xs mb-5 px-3 py-1"
              style={{ background: VOLT, color: NAVY, borderRadius: "2px", fontWeight: 500 }}
            >
              Insights & Resources
            </span>
            <h1
              className="font-display uppercase mb-4"
              style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,52px)", lineHeight: 1.05 }}
            >
              {activeCategory === "All" ? "Articles & Insights" : `${activeCategory} Insights`}
            </h1>
            <p className="font-sans" style={{ color: "rgba(244,245,241,0.75)", fontSize: "18px", lineHeight: 1.6, maxWidth: "560px" }}>
              Expert tips, industry news, and practical advice on enhancing security and connectivity for your business.
            </p>
          </FadeIn>
        </div>
      </section>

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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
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
                    {/* Thumbnail */}
                    <div className="overflow-hidden" style={{ height: "220px" }}>
                      <PostImg src={post.img} alt={post.title} />
                    </div>
                    {/* Content */}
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
                        className="font-display uppercase text-sm mb-3 flex-1 leading-snug transition-colors group-hover:text-[#001F3E]"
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
                        Read Article <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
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
    </Layout>
  );
}
