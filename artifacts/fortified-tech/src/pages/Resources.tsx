import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { BookOpen, HelpCircle, Users, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const resources = [
  {
    icon: Users,
    title: "Insights About Us",
    desc: "Learn the story behind Fortified Technologies and our commitment to innovation.",
    cta: "Learn More",
    to: "/resources/about-us",
  },
  {
    icon: BookOpen,
    title: "Blog",
    desc: "Latest insights on security and connectivity trends and industry news.",
    cta: "Read Now",
    to: "/blog",
  },
  {
    icon: HelpCircle,
    title: "FAQ and Glossary",
    desc: "Quick answers to complex technology questions and industry terms.",
    cta: "Explore Now",
    to: "/resources/faq-glossary",
  },
];

export default function Resources() {
  useSEO({
    title: "Resources | Fortified Technologies",
    description: "Access guides, FAQs, and expert resources on security, connectivity, and smart building technology from Fortified Technologies.",
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Resources" }]} />

      <PageHeader
        title="Resources"
        subtitle="Delivering confidence, security, and reliability where it matters most."
      />

      {/* Resource cards */}
      <section className="py-20" style={{ background: STEEL }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link
                  to={r.to}
                  className="group flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <div className="p-8 text-center flex flex-col flex-1">
                    <div
                      className="mx-auto w-14 h-14 flex items-center justify-center mb-6 transition-colors group-hover:bg-[#E0F479]"
                      style={{ background: NAVY, borderRadius: "4px" }}
                    >
                      <r.icon className="w-6 h-6 transition-colors group-hover:text-[#001F3E]" style={{ color: VOLT }} />
                    </div>
                    <h3
                      className="font-display uppercase text-base mb-4 transition-colors"
                      style={{ color: NAVY, fontWeight: 700 }}
                    >
                      {r.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed flex-1 mb-8" style={{ color: "rgba(0,0,0,0.60)" }}>
                      {r.desc}
                    </p>
                    <span
                      className="inline-flex items-center justify-center gap-1 font-sans text-xs font-medium"
                      style={{ color: NAVY }}
                    >
                      {r.cta} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
