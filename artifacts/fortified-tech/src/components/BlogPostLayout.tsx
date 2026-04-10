import { ReactNode } from "react";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Link, useLocation } from "react-router-dom";
import { Calendar, User, Tag, ArrowRight, ChevronDown } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useJsonLd } from "@/hooks/useJsonLd";
import { blogData } from "@/data/blogData";
import { useState } from "react";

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

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div
      style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-sans font-semibold text-sm leading-snug" style={{ color: NAVY }}>
          {q}
        </span>
        <ChevronDown
          className="flex-shrink-0 w-4 h-4 transition-transform duration-200"
          style={{ color: NAVY, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <p className="font-sans text-sm leading-relaxed pb-4" style={{ color: "rgba(0,0,0,0.65)" }}>
          {a}
        </p>
      )}
    </div>
  );
}

export function BlogPostLayout({ title, category, date, author, imageUrl, imageText, metaDescription, children }: BlogPostLayoutProps) {
  const { pathname } = useLocation();
  const canonical = `${BASE_URL}${pathname}`;

  const post = blogData[pathname];
  const displayDate = post?.displayDate ?? date;
  const isoDate = post?.isoDate ?? date;
  const faq = post?.faq ?? [];
  const relatedPosts = post?.relatedPosts ?? [];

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
    "datePublished": isoDate,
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

  const faqSchema = faq.length > 0 ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }) : null;

  return (
    <Layout>
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      )}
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
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {displayDate}</div>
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
                style={{ height: "340px", background: STEEL, borderRadius: "4px" }}
              >
                <span className="font-display uppercase text-xs tracking-widest text-center px-4" style={{ color: "rgba(0,31,62,0.35)" }}>
                  {imageText}
                </span>
              </div>
            )}

            {/* Pull quote */}
            <blockquote
              className="font-sans italic text-lg mb-10 pl-6 py-4 pr-6"
              style={{ borderLeft: `3px solid ${VOLT}`, background: STEEL, borderRadius: "0 4px 4px 0", color: NAVY, fontWeight: 500 }}
            >
              "{metaDescription}"
            </blockquote>

            {/* Body */}
            <div className="blog-content">
              {children}
            </div>

            {/* FAQ Section */}
            {faq.length > 0 && (
              <div className="mt-14">
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex-shrink-0 w-1 h-6 rounded-full" style={{ background: VOLT }} />
                  <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1.1rem,1.8vw,1.35rem)", margin: 0 }}>
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                  <div className="px-6">
                    {faq.map((item, i) => (
                      <FAQItem key={i} q={item.q} a={item.a} index={i} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </FadeIn>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-14" style={{ background: STEEL }}>
          <div className="max-w-3xl mx-auto px-4">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <span className="flex-shrink-0 w-1 h-6 rounded-full" style={{ background: VOLT }} />
                <h2 className="font-display uppercase" style={{ color: NAVY, fontSize: "clamp(1rem,1.6vw,1.2rem)", margin: 0 }}>
                  Related Articles
                </h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {relatedPosts.map((rp, i) => (
                  <Link
                    key={i}
                    to={rp.slug}
                    className="group flex flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    style={{ background: "#ffffff", borderRadius: "4px", border: "1px solid rgba(0,0,0,0.09)" }}
                  >
                    <span
                      className="font-sans text-[10px] font-semibold px-2 py-0.5 mb-3 w-fit"
                      style={{ background: VOLT, color: NAVY, borderRadius: "2px" }}
                    >
                      {rp.cat}
                    </span>
                    <p className="font-display uppercase text-xs leading-snug flex-1 mb-3" style={{ color: NAVY, fontWeight: 700 }}>
                      {rp.title}
                    </p>
                    <span className="inline-flex items-center gap-1 font-sans text-xs font-medium group-hover:opacity-70 transition-opacity" style={{ color: NAVY }}>
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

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
