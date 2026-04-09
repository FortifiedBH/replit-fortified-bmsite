import { ReactNode } from "react";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link, useLocation } from "react-router-dom";
import { Calendar, User, Tag, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useJsonLd } from "@/hooks/useJsonLd";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

const BASE_URL = "https://fortified-tech.com";

interface BlogPostLayoutProps {
  title: string;
  category: string;
  date: string;
  author: string;
  imageUrl?: string;
  imageText: string;
  metaDescription: string;
  children?: ReactNode;
}

export function BlogPostLayout({ title, category, date, author, imageUrl, imageText, metaDescription, children }: BlogPostLayoutProps) {
  const { pathname } = useLocation();
  const canonical = `${BASE_URL}${pathname}`;

  useSEO({
    title: `${title} | Fortified Technologies`,
    description: metaDescription,
    canonical,
  });

  useJsonLd({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": metaDescription,
    "url": canonical,
    "datePublished": date,
    "author": {
      "@type": "Organization",
      "name": author,
      "url": BASE_URL,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Fortified Technologies",
      "url": BASE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${BASE_URL}/images/logo-navy.png`,
      },
    },
    ...(imageUrl ? { "image": `${BASE_URL}${imageUrl}` } : {}),
    "articleSection": category,
    "inLanguage": "en-CA",
    "isPartOf": {
      "@type": "Blog",
      "name": "Fortified Technologies Blog",
      "url": `${BASE_URL}/blog`,
    },
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: category, href: `/category/${category.toLowerCase()}` }, { label: title }]} />

      <article className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            {/* Category badge */}
            <span
              className="inline-flex items-center gap-1 font-sans text-xs px-3 py-1 mb-6"
              style={{ background: NAVY, color: VOLT, borderRadius: "2px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.07em" }}
            >
              <Tag className="w-3 h-3" /> {category}
            </span>

            {/* Title */}
            <h1
              className="font-display uppercase mb-8 leading-tight"
              style={{ color: NAVY, fontSize: "clamp(1.8rem,4vw,40px)" }}
            >
              {title}
            </h1>

            {/* Meta row */}
            <div
              className="flex items-center gap-6 font-sans text-sm py-4 mb-12"
              style={{ borderTop: "1px solid rgba(0,0,0,0.10)", borderBottom: "1px solid rgba(0,0,0,0.10)", color: "rgba(0,0,0,0.50)" }}
            >
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {date}</div>
              <div className="flex items-center gap-2"><User className="w-4 h-4" /> {author}</div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            {/* Featured image */}
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={imageText}
                className="w-full object-cover mb-12"
                style={{ height: "340px", borderRadius: "4px" }}
              />
            ) : (
              <div
                className="w-full mb-12 flex items-center justify-center"
                style={{
                  height: "340px",
                  background: STEEL,
                  borderRadius: "4px",
                }}
              >
                <span
                  className="font-display uppercase text-xs tracking-widest text-center px-4"
                  style={{ color: "rgba(0,31,62,0.35)" }}
                >
                  {imageText}
                </span>
              </div>
            )}

            {/* Pull quote */}
            <blockquote
              className="font-sans italic text-lg mb-10 pl-6 py-4 pr-6"
              style={{
                borderLeft: `3px solid ${VOLT}`,
                background: STEEL,
                borderRadius: "0 4px 4px 0",
                color: NAVY,
                fontWeight: 500,
              }}
            >
              "{metaDescription}"
            </blockquote>

            {/* Body */}
            <div className="prose prose-lg prose-headings:font-display prose-headings:uppercase prose-headings:tracking-wide max-w-none font-sans" style={{ color: "rgba(0,0,0,0.70)" }}>
              {children}
            </div>
          </FadeIn>
        </div>
      </article>

      {/* CTA */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2
              className="font-display uppercase mb-6"
              style={{ color: STEEL, fontSize: "clamp(1.4rem,2.5vw,32px)", lineHeight: 1.15 }}
            >
              Elevate Security. Simplify Management. Start Today.
            </h2>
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
