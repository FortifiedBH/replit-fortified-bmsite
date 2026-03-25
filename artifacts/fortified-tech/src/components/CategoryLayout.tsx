import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export function CategoryLayout({ activeCategory }: { activeCategory: string }) {
  useSEO({
    title: activeCategory === "All"
      ? "Articles & Insights | Fortified Technologies"
      : `${activeCategory} Insights | Fortified Technologies`,
    description: "Expert tips, industry news, and practical advice on enhancing security and connectivity for your business.",
  });

  const allPosts = [
    { title: "The future of cloud-based security systems", cat: "Infrastructure", date: "Nov 25, 2025", excerpt: "Exploring how modern organizations are transforming their security...", slug: "/the-future-of-cloud-based-security-systems" },
    { title: "Network integration strategies for distributed organizations", cat: "Connectivity", date: "Nov 25, 2025", excerpt: "Practical approaches to building resilient and secure communication networks", slug: "/network-integration-strategies-for-distributed-organizations" },
    { title: "Smart technology solutions for modern businesses", cat: "Security", date: "Nov 25, 2025", excerpt: "Innovative approaches to technology integration across multiple industries", slug: "/smart-technology-solutions-for-modern-businesses" },
  ];

  const categories = ["All", "Security", "Connectivity", "Infrastructure"];
  const filtered = activeCategory === "All" ? allPosts : allPosts.filter(p => p.cat === activeCategory);

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Articles and Blog", href: "/blog" }, { label: activeCategory }]} />
      
      <section className="py-20 bg-background">
        <div className="max-w-[1300px] mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-display text-primary mb-6">
              {activeCategory === "All" ? "Articles & Insights" : `${activeCategory} Insights`}
            </h1>
            <p className="text-lg text-muted-foreground font-sans">
              Expert tips, industry news, and practical advice on enhancing security and connectivity for your business.
            </p>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map(cat => (
              <Link key={cat} to={cat === "All" ? "/blog" : `/category/${cat.toLowerCase()}`} className={`px-6 py-2 font-display text-sm uppercase tracking-wider rounded-full transition-all ${activeCategory === cat ? 'bg-primary text-white shadow-md' : 'bg-muted text-muted-foreground hover:bg-border'}`}>
                {cat}
              </Link>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((post, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <Card className="h-full flex flex-col group hover:-translate-y-1 transition-all duration-300">
                    <div className="h-48 bg-muted border-b border-border/50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10" />
                    </div>
                    <CardContent className="flex-grow flex flex-col p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-display text-accent bg-accent/10 px-2 py-1 uppercase">{post.cat}</span>
                        <span className="text-xs text-muted-foreground font-sans">{post.date}</span>
                      </div>
                      <h3 className="text-xl font-display text-primary mb-3 group-hover:text-accent transition-colors">{post.title}</h3>
                      <p className="text-muted-foreground font-sans text-sm mb-6 flex-grow">{post.excerpt}</p>
                      <Link to={post.slug} className="inline-flex items-center text-primary font-display uppercase tracking-wider text-sm group-hover:text-accent transition-colors">
                        Read Article <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted rounded-xl border border-border border-dashed">
              <p className="text-muted-foreground font-sans text-lg">No articles found in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
