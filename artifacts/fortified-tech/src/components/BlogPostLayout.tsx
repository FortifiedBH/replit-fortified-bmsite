import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, User, Tag } from "lucide-react";

interface BlogPostLayoutProps {
  title: string;
  category: string;
  date: string;
  author: string;
  imageText: string;
}

export function BlogPostLayout({ title, category, date, author, imageText }: BlogPostLayoutProps) {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: category, href: `/category/${category.toLowerCase()}` }, { label: title }]} />
      
      <article className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 text-sm font-display uppercase tracking-wider rounded-sm flex items-center gap-1">
                <Tag className="w-3 h-3" /> {category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display text-primary mb-8 leading-tight">
              {title}
            </h1>
            
            <div className="flex items-center gap-6 text-muted-foreground font-sans text-sm mb-12 border-y border-border py-4">
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {date}</div>
              <div className="flex items-center gap-2"><User className="w-4 h-4" /> {author}</div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <PlaceholderImage text={imageText} className="w-full h-80 rounded-xl mb-12" />
            
            <div className="prose prose-lg prose-headings:font-display prose-headings:uppercase prose-headings:tracking-wide prose-a:text-accent hover:prose-a:text-primary max-w-none font-sans text-muted-foreground">
              <blockquote className="border-l-4 border-accent pl-6 italic text-primary font-medium text-xl bg-muted py-4 pr-4 rounded-r-lg">
                "Exploring how modern organizations are transforming their security infrastructure to meet the demands of tomorrow."
              </blockquote>
              
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              
              <h2>The Evolution of Integration</h2>
              <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              
              <ul>
                <li>Scalable architecture for growing environments</li>
                <li>Centralized management systems</li>
                <li>Proactive threat detection algorithms</li>
              </ul>

              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </div>
          </FadeIn>
        </div>
      </article>

      <section className="py-20 bg-muted border-t border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-display text-primary mb-6">Elevate Security. Simplify Management. Start Today.</h2>
            <Button variant="primary" size="lg" asChild><Link to="/contact-us">Get In Touch</Link></Button>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
