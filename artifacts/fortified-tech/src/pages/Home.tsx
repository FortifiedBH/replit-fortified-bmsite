import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Link } from "react-router-dom";
import { Shield, Server, Users, ChevronRight, Star, Building2, GraduationCap, Landmark, Heart, Globe, Briefcase } from "lucide-react";

export default function Home() {
  const clients = [
    "Kensington Properties", "West Direct Express", "Birch Mountain Enterprises",
    "Whitecap Resources", "FMC", "McDaniel", "CoolIt Systems",
    "Denvr Dataworks", "Wolseley", "Partners Development Group", "Melcor",
    "Aspen Properties", "Borger", "University of Calgary", "Foothills County",
    "Town of Canmore", "St. Mary's University", "Spruce Meadows",
    "Rocky View Schools", "Strathcona Tweedsmuir School"
  ];

  const services = [
    { title: "Proactive Security", desc: "The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action.", link: "/services/proactive-security" },
    { title: "Access Control", desc: "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.", link: "/services/access-control" },
    { title: "Intercom Systems", desc: "State of the art communication and remote door control for doors, gates, and garage doors.", link: "/services/intercom-systems" },
    { title: "Live Video Alarm", desc: "Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats.", link: "/services/live-video-alarm" },
    { title: "Connectivity Solutions", desc: "Stay connected with LTE and Wireless network solutions.", link: "/services/connectivity-solutions" },
    { title: "Cabling Services", desc: "Professional structured low-voltage and fiber cabling.", link: "/services/cabling-services" },
    { title: "Security Assessment (CPTED)", desc: "Proactive security audits identifying design strategies to prevent crime and enhance safety.", link: "/services/security-assessment-cpted" },
    { title: "Air Quality Monitoring", desc: "Advanced environmental monitoring systems for healthier indoor spaces.", link: "/services/air-quality-monitoring" },
    { title: "Guest Management", desc: "Streamlined visitor and workplace management solutions.", link: "/services/guest-management-workplace-solutions" }
  ];

  const industries = [
    { icon: Building2, title: "Oil and Gas Sector", desc: "Get support securing critical infrastructure, remote sites, and personnel with solutions designed for demanding environments." },
    { icon: GraduationCap, title: "Education", desc: "Create safer campuses and learning environments with integrated security, access control, and monitoring." },
    { icon: Landmark, title: "Real Estate Development", desc: "Protect properties and manage access across growing developments with scalable systems." },
    { icon: Heart, title: "Non-Profit Organizations", desc: "Operate safely and efficiently while staying within budget, using flexible security solutions." },
    { icon: Globe, title: "Distributed Organizations", desc: "Maintain visibility and control across multiple locations through centralized systems." },
    { icon: Briefcase, title: "Other Industries", desc: "Access security and connectivity solutions tailored to your unique operational needs." }
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Home" }]} />

      <section className="relative py-24 lg:py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary z-10"></div>
          <PlaceholderImage text="Security Camera Dome" className="w-full h-full border-none opacity-30" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 py-20">
          <FadeIn className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-white mb-6 leading-[1.1] uppercase">
              Secure Your Business with{" "}
              <span className="text-accent">Seamless Technology</span>{" "}
              Integration
            </h1>
            <p className="text-lg text-white/70 font-sans mb-10 leading-relaxed max-w-2xl border-l-4 border-accent pl-6">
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
          <FadeIn className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <span className="font-display text-2xl text-primary uppercase tracking-wide">Fortified</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display text-primary uppercase">Your Local Security Partner</h2>
            <p className="text-muted-foreground font-sans mt-3 max-w-xl mx-auto">Bridging advanced technology with your real-world needs.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Tailored Solutions for Complex Challenges", desc: "Access 7+ integrated systems; from surveillance to air quality, all working together for you.", cta: "Learn More", link: "/resources/about-us", img: "Security equipment installation" },
              { icon: Server, title: "Simplified Management Platforms", desc: "Manage everything easily; through a single, intuitive platform.", cta: "Explore Now", link: "/services/proactive-security", img: "Command platform dashboard" },
              { icon: Users, title: "Unmatched Customer Support", desc: "Receive dedicated support with expert guidance focused on your success.", cta: "Contact Us", link: "/contact-us", img: "Support team at work" }
            ].map((prop, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full border-border/50 overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                  <PlaceholderImage text={prop.img} className="h-48 w-full" />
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

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <PlaceholderImage text="Team working on security installation" className="w-full h-[400px] rounded-2xl" />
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

      <section className="py-10 bg-white border-y border-border overflow-hidden">
        <div className="text-center mb-6">
          <h3 className="font-display text-sm text-muted-foreground uppercase tracking-widest">Proudly Trusted By:</h3>
        </div>
        <div className="relative">
          <div className="whitespace-nowrap flex gap-16 animate-[marquee_40s_linear_infinite] px-4">
            {[...clients, ...clients].map((client, i) => (
              <span key={i} className="font-display text-lg text-muted-foreground/40 uppercase tracking-widest">{client}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <FadeIn>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-display leading-snug uppercase">
              <span className="text-accent">Our value is in bridging the gap between powerful technologies and real-world application.</span>{" "}
              We specialize in making leading-edge systems work seamlessly within your organization.
            </blockquote>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-4">
            <h2 className="text-3xl md:text-4xl font-display text-primary uppercase">Serving Industries Across Canada</h2>
            <p className="text-muted-foreground font-sans mt-3 max-w-2xl mx-auto">
              You receive technology solutions designed for your industry, not one size fits all systems.
            </p>
          </FadeIn>
          <FadeIn className="text-center mb-12">
            <p className="text-sm text-muted-foreground font-sans">Discover the industries supported and how these solutions apply to you.</p>
            <Button className="mt-4" asChild>
              <Link to="/services/proactive-security">Explore Our Services</Link>
            </Button>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="bg-muted p-6 rounded-xl border border-border h-full group hover:border-accent/50 transition-colors">
                  <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                    <ind.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-display text-lg text-primary mb-2 uppercase">{ind.title}</h4>
                  <p className="text-sm text-muted-foreground font-sans">{ind.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Office lobby security", "Campus access control",
              "Parking gate system", "Server room cabling",
              "Warehouse monitoring", "Reception intercom",
              "Retail entrance camera", "Building management"
            ].map((img, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <PlaceholderImage text={img} className={`w-full rounded-xl ${i < 2 ? 'h-64' : 'h-48'}`} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <FadeIn className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-display text-primary uppercase">Trusted by Businesses, Proven by Results.</h2>
              <p className="text-lg text-muted-foreground font-sans mt-3">Our value is in bridging the gap between powerful technologies and real-world application.</p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Button asChild><Link to="/contact-us">Request Quote</Link></Button>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 9).map((srv, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Link to={srv.link}>
                  <Card className="group cursor-pointer hover:border-accent/50 transition-colors h-full">
                    <PlaceholderImage text={srv.title} className="h-40 w-full" />
                    <CardContent className="p-6">
                      <h4 className="font-display text-lg text-primary mb-2 group-hover:text-accent transition-colors uppercase">{srv.title}</h4>
                      <p className="text-sm text-muted-foreground font-sans mb-4 line-clamp-2">{srv.desc}</p>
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

      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-primary uppercase mb-4">What Our Clients Say</h2>
            <div className="flex items-center justify-center gap-3">
              <div className="flex">{[1,2,3,4,5].map(n => <Star key={n} className="w-5 h-5 fill-accent text-accent"/>)}</div>
              <span className="font-display text-2xl text-primary">5.0 / 5.0</span>
            </div>
            <p className="text-sm text-muted-foreground font-sans mt-2">Google Reviews</p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Kurtis N", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company." },
              { name: "Greg F", text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects and emergencies. Highly recommended." },
              { name: "Breck C.", text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system." }
            ].map((review, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full border-border/50">
                  <CardContent className="p-8">
                    <div className="flex text-accent mb-4">{[1,2,3,4,5].map(n => <Star key={n} className="w-4 h-4 fill-accent"/>)}</div>
                    <p className="font-sans text-muted-foreground leading-relaxed italic mb-6">"{review.text}"</p>
                    <p className="font-display text-primary uppercase tracking-wider text-sm">— {review.name}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center mt-10">
            <Button variant="outline" asChild><Link to="/customers">Read All Testimonials</Link></Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl font-display text-primary uppercase">Fortified Technologies Gallery</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "Office lobby with security desk",
              "Camera installation exterior",
              "Access control panel closeup",
              "Modern office entrance",
              "Server rack and cabling",
              "Parking structure cameras"
            ].map((img, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <PlaceholderImage text={img} className="w-full h-48 md:h-56 rounded-xl" />
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center mt-8">
            <Button variant="outline" asChild><Link to="/gallery">View All</Link></Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,theme(colors.accent)_0%,transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-display text-white uppercase mb-6">
                Start Today with Fortified Technologies
              </h2>
              <p className="text-white/70 font-sans mb-8 leading-relaxed">
                Have questions about how these solutions support your organization? Let's talk about what you need.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/contact-us">Get In Touch</Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">Book a Virtual Call</a>
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <PlaceholderImage text="Team consultation" className="h-48 rounded-xl opacity-80" />
                <PlaceholderImage text="System installation" className="h-48 rounded-xl opacity-80" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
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
