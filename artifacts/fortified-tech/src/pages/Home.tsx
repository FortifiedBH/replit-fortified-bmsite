import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ChevronRight, Star, Building2, GraduationCap, Landmark, Heart, Globe, Briefcase } from "lucide-react";
import { useState, type SyntheticEvent } from "react";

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
  hero: "https://fortified-tech.com/wp-content/uploads/2025/11/250813_Interior_Lobby_Command_Devices_Print_Main0024.png",
  logo: "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_horizontal-icon_volt-navy-1024x154.png",
  logoSteel: "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_horizontal-icon_volt-steel-300x46.png",
  favicon: "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_favicon_brandicon_volt-1024x1024.png",
  accessControl: "https://fortified-tech.com/wp-content/uploads/2025/11/240612_AD34-AppleWallet_0045_03472300_R2.jpg",
  intercom: "https://fortified-tech.com/wp-content/uploads/2025/11/240917_INTERCOM_COMMAND_CALL_UNLOCK0.png",
  officeLifestyle: "https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R52463_R1.jpg",
  retail: "https://fortified-tech.com/wp-content/uploads/2025/11/230831_Sylvie_Retail_Main.png",
  avatar: "https://fortified-tech.com/wp-content/uploads/2025/12/download-150x150.png",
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

export default function Home() {
  const services = [
    { title: "Proactive Security", desc: "The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action.", link: "/services/proactive-security", img: IMG.hero },
    { title: "Access Control", desc: "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.", link: "/services/access-control", img: IMG.accessControl },
    { title: "Intercom Systems", desc: "State of the art communication and remote door control for doors, gates, and garage doors.", link: "/services/intercom-systems", img: IMG.intercom },
    { title: "Live Video Alarm", desc: "Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before and incident can occur.", link: "/services/live-video-alarm", img: IMG.hero },
    { title: "Connectivity Solutions", desc: "Stay connected with LTE and Wireless network solutions.", link: "/services/connectivity-solutions", img: IMG.officeLifestyle },
    { title: "Cabling Services", desc: "Professional structured low-voltage and fiber cabling.", link: "/services/cabling-services", img: IMG.officeLifestyle },
    { title: "Security Assessment (CPTED)", desc: "Proactive security audits identifying design strategies to prevent crime and enhance safety.", link: "/services/security-assessment-cpted", img: IMG.retail },
    { title: "Air Quality Monitoring", desc: "Advanced environmental monitoring systems for healthier indoor spaces.", link: "/services/air-quality-monitoring", img: IMG.hero },
    { title: "Guest Management", desc: "Streamlined visitor and workplace management solutions.", link: "/services/guest-management-workplace-solutions", img: IMG.accessControl },
  ];

  const industries = [
    { icon: Building2, title: "Oil and Gas Sector", desc: "Get support securing critical infrastructure, remote sites, and personnel with solutions designed for demanding environments and continuous operations." },
    { icon: GraduationCap, title: "Education", desc: "Create safer campuses and learning environments with guidance on integrated security, access control, and monitoring for students, staff, and visitors." },
    { icon: Landmark, title: "Real Estate Development", desc: "Protect properties and manage access across growing developments with scalable systems that adapt as your projects expand." },
    { icon: Heart, title: "Non-Profit Organizations", desc: "Operate safely and efficiently while staying within budget, using flexible security solutions that align with your mission." },
    { icon: Globe, title: "Distributed Organizations", desc: "Maintain visibility and control across multiple locations through centralized systems that keep every site connected and secure." },
    { icon: Briefcase, title: "Other Industries", desc: "Access security and connectivity solutions tailored to your unique operational needs, regardless of industry or environment." },
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Home" }]} />

      <section className="relative py-24 lg:py-36 bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMG.hero} alt="" className="w-full h-full object-cover object-top opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <FadeIn className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-white mb-6 leading-[1.1] uppercase">
              Secure Your Business with{" "}
              <span className="text-accent">Seamless</span>{" "}
              <span className="text-accent">Technology</span>{" "}
              Integration
            </h1>
            <p className="text-lg text-white/70 font-sans mb-10 leading-relaxed max-w-xl">
              Deliver confidence, security, and reliability where it matters most for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="accent" size="lg" asChild>
                <Link to="/services/proactive-security">Explore Our Services</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/contact-us">Request A Quote</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white/50 text-white/80 hover:bg-white hover:text-primary" asChild>
                <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">Book a Virtual Call</a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-14">
            <Img src={IMG.logo} alt="Fortified Technologies logo" className="h-10 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-display text-primary uppercase">Your Local Security Partner</h2>
            <p className="text-muted-foreground font-sans mt-3 max-w-xl mx-auto">Bridging advanced technology with your real-world needs.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Tailored Solutions for Complex Challenges", desc: "Access 7+ integrated systems; from surveillance to air quality, all working together for you.", cta: "Learn More", link: "/resources/about-us", img: IMG.hero },
              { title: "Simplified Management Platforms", desc: "Manage everything easily; through a single, intuitive platform.", cta: "Explore Now", link: "/services/proactive-security", img: IMG.intercom },
              { title: "Unmatched Customer Support", desc: "Receive dedicated support with expert guidance focused on your success.", cta: "Contact Us", link: "/contact-us", img: IMG.officeLifestyle },
            ].map((prop, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full border-border/50 overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                  <div className="h-52 overflow-hidden">
                    <Img src={prop.img} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="font-display text-lg text-primary mb-3 uppercase">{prop.title}</h4>
                    <p className="text-muted-foreground font-sans text-sm mb-4">{prop.desc}</p>
                    <Link to={prop.link} className="text-primary font-display text-sm tracking-wider uppercase flex items-center hover:text-accent transition-colors">
                      {prop.cta} <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 bg-muted/50 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {["Integrity", "Innovation & Quality", "Customer Focus"].map((val, i) => (
              <span key={i} className="text-sm font-display text-muted-foreground uppercase tracking-wider">{val}</span>
            ))}
          </div>
          <div className="mt-3">
            <Link to="/resources/about-us" className="text-primary font-display text-xs tracking-wider uppercase hover:text-accent transition-colors">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="rounded-2xl overflow-hidden">
                <Img src={IMG.officeLifestyle} alt="Fortified Technologies team performing a security system installation" className="w-full h-[420px] object-cover" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-6 uppercase">The Fortified Difference</h2>
              <p className="text-muted-foreground font-sans leading-relaxed mb-4">
                At Fortified Technologies, we don't invent the platforms, we make them work for you. As your integration partner, you receive end to end support, including consultation, system design, installation, and ongoing technical assistance.
              </p>
              <p className="text-muted-foreground font-sans leading-relaxed mb-4">
                With decades of field experience dating back to 1995, you gain confidence from solutions built specifically around your organization's challenges.
              </p>
              <p className="text-muted-foreground font-sans leading-relaxed mb-8">
                What defines the Fortified Difference is how we bring technology to life for you. When you choose us, you get more than just products, you get a partner committed to your long-term security and operational success.
              </p>
              <Button asChild>
                <Link to="/services/proactive-security">Explore Our Services</Link>
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-y border-border/30 overflow-hidden">
        <div className="text-center mb-6">
          <h3 className="font-display text-sm text-muted-foreground uppercase tracking-widest">Proudly Trusted By:</h3>
        </div>
        <div className="relative overflow-hidden">
          <div className="whitespace-nowrap flex gap-10 items-center animate-[marquee_60s_linear_infinite] px-4">
            {[...IMG.clientLogos, ...IMG.clientLogos].map((logo, i) => (
              <Img key={i} src={logo} alt="" className="h-10 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all shrink-0" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <FadeIn>
            <p className="text-sm font-display uppercase tracking-widest text-white/50 mb-6">Why Choose Fortified Technologies?</p>
            <blockquote className="text-xl md:text-2xl lg:text-3xl font-display leading-snug uppercase">
              <span className="text-accent">Our value is in bridging the gap between powerful technologies and real-world application.</span>{" "}
              We specialize in making leading-edge systems work seamlessly within your organization.
            </blockquote>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { title: "Comprehensive Portfolio", desc: "You gain access to a complete suite of integrated security, safety, and connectivity solutions." },
              { title: "Simplified Management", desc: "You manage all your systems from one intuitive platform." },
              { title: "Dedicated Support", desc: "You receive ongoing guidance to ensure your solutions continue working the way you need them to." },
            ].map((val, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-left border-t border-accent/30 pt-6">
                  <h4 className="font-display text-accent uppercase tracking-wider text-sm mb-3">{val.title}</h4>
                  <p className="text-white/70 font-sans text-sm">{val.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-4">
            <p className="text-sm font-display uppercase tracking-widest text-muted-foreground mb-2">Industries Served</p>
            <h2 className="text-3xl md:text-4xl font-display text-primary uppercase">Serving Industries Across Canada</h2>
            <p className="text-muted-foreground font-sans mt-3 max-w-2xl mx-auto">
              You receive technology solutions designed for your industry, not one size fits all systems.
            </p>
          </FadeIn>
          <FadeIn className="text-center mb-12">
            <p className="text-sm text-muted-foreground font-sans">Discover the industries supported and how these solutions apply to you.</p>
            <div className="flex justify-center gap-4 mt-4">
              <Button asChild><Link to="/services/proactive-security">Explore Our Services</Link></Button>
              <Button variant="outline" asChild><Link to="/contact-us">Connect With Us Now</Link></Button>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="bg-muted/50 p-6 rounded-xl border border-border/50 h-full group hover:border-accent/50 hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
                    <ind.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-display text-base text-primary mb-2 uppercase">{ind.title}</h4>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">{ind.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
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
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <FadeIn className="max-w-2xl">
              <p className="text-sm font-display uppercase tracking-widest text-muted-foreground mb-2">Our Services</p>
              <h2 className="text-3xl md:text-4xl font-display text-primary uppercase">Trusted by Businesses, Proven by Results.</h2>
              <p className="text-lg text-muted-foreground font-sans mt-3">Our value is in bridging the gap between powerful technologies and real-world application. Discover comprehensive technology integration for modern businesses:</p>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Link to={srv.link}>
                  <Card className="group cursor-pointer hover:border-accent/50 transition-all hover:shadow-lg h-full overflow-hidden">
                    <div className="h-44 overflow-hidden">
                      <Img src={srv.img} alt={srv.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <CardContent className="p-6">
                      <h4 className="font-display text-base text-primary mb-2 group-hover:text-accent transition-colors uppercase">{srv.title}</h4>
                      <p className="text-sm text-muted-foreground font-sans mb-4 line-clamp-3">{srv.desc}</p>
                      <span className="text-primary text-sm font-display tracking-wider uppercase flex items-center group-hover:text-accent transition-colors">
                        Read Details <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Breck C.", text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system – which I'm very happy to buy from Josh!!! Thanks Guys!" },
                  { name: "Kurtis N", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company to anyone." },
                  { name: "Greg F", text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
                ].map((review, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <Card className="h-full border-border/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Img src={IMG.avatar} alt={`${review.name} profile photo`} className="w-10 h-10 rounded-full" />
                          <div>
                            <p className="font-display text-primary text-sm">{review.name}</p>
                            <p className="text-xs text-muted-foreground font-sans">Customer</p>
                          </div>
                        </div>
                        <p className="font-sans text-muted-foreground text-sm leading-relaxed mb-4">{review.text}</p>
                        <div className="flex items-center gap-2 border-t border-border/50 pt-3">
                          <span className="font-display text-primary text-sm">5.0/5.0</span>
                          <div className="flex">{[1,2,3,4,5].map(n => <Star key={n} className="w-3 h-3 fill-accent text-accent"/>)}</div>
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
                  <p className="font-display text-sm text-muted-foreground uppercase tracking-widest mb-2">What Our Clients Say</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl font-display text-primary">5.0</span>
                  </div>
                  <div className="flex mb-3">{[1,2,3,4,5].map(n => <Star key={n} className="w-5 h-5 fill-accent text-accent"/>)}</div>
                  <p className="text-sm text-muted-foreground font-sans mb-1">Excellent, professional products & service</p>
                  <a href="https://www.google.com/" target="_blank" rel="noreferrer" className="text-sm text-primary font-display uppercase tracking-wider hover:text-accent transition-colors">Google Reviews</a>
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
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <p className="text-sm font-display uppercase tracking-widest text-muted-foreground mb-2">Get In Touch</p>
              <h2 className="text-3xl md:text-4xl font-display text-primary uppercase mb-6">
                Start Today With Fortified Technologies
              </h2>
              <p className="text-muted-foreground font-sans mb-3">Have a Question for us?</p>
              <p className="text-muted-foreground font-sans mb-8">Fill out the form, and let's talk about how we can support your business with tailored solutions.</p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/contact-us">Get in Touch</Link>
                </Button>
              </div>
              <div className="flex flex-col gap-3 text-sm font-sans">
                <a href="tel:18448524299" className="text-primary hover:text-accent transition-colors font-display">
                  Call Us: +1 (844) 852-4299
                </a>
                <a href="mailto:info@fortified-tech.com" className="text-primary hover:text-accent transition-colors font-display">
                  Email Us: info@fortified-tech.com
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-3">
                {IMG.gallery.slice(0, 4).map((img, i) => (
                  <div key={i} className="overflow-hidden rounded-lg">
                    <Img src={img} alt="" className="w-full h-40 object-cover" />
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-8">
            <Img src={IMG.logoSteel} alt="Fortified Technologies logo" className="h-8 mx-auto mb-4" />
            <h3 className="text-xl font-display text-primary uppercase">Fortified Technologies Gallery</h3>
          </FadeIn>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
            {IMG.gallery.map((img, i) => (
              <FadeIn key={i} delay={i * 0.03}>
                <div className="overflow-hidden rounded-md">
                  <Img src={img} alt="" className="w-full h-28 md:h-36 object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center mt-6">
            <Button variant="outline" size="sm" asChild><Link to="/gallery">View All</Link></Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.hero} alt="" className="w-full h-full object-cover opacity-10" loading="lazy" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-display text-white uppercase mb-4">
              Elevate Security. Simplify Management.{" "}
              <span className="text-accent">Get Started Today.</span>
            </h2>
            <p className="text-white/70 font-sans mb-8">
              Have questions about how these solutions support your organization? Let's talk about what you need.
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact-us">Get In Touch</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
