import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Link } from "react-router-dom";
import { Shield, Server, Activity, Users, ChevronRight, Star } from "lucide-react";

export default function Home() {
  const clients = ["Kensington Properties", "West Direct Express", "Whitecap Resources", "Wolseley", "Aspen Properties", "Town of Canmore", "St. Mary's University", "Spruce Meadows"];
  const services = [
    { title: "Proactive Security", link: "/services/proactive-security" },
    { title: "Access Control", link: "/services/access-control" },
    { title: "Intercom Systems", link: "/services/intercom-systems" },
    { title: "Live Video Alarm", link: "/services/live-video-alarm" },
    { title: "Connectivity Solutions", link: "/services/connectivity-solutions" },
    { title: "Cabling Services", link: "/services/cabling-services" },
    { title: "Security Assessment", link: "/services/security-assessment-cpted" },
    { title: "Air Quality Monitoring", link: "/services/air-quality-monitoring" },
    { title: "Guest Management", link: "/services/guest-management-workplace-solutions" }
  ];

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Home" }]} />
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={`${import.meta.env.BASE_URL}images/hero-home.png`} alt="Hero" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 py-20">
          <FadeIn className="max-w-3xl">
            <div className="inline-block border border-accent/30 bg-accent/10 px-4 py-1.5 rounded-full mb-6">
              <span className="font-display text-accent text-sm tracking-widest uppercase">Integration Partner Since 1995</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6 leading-[1.1]">
              Secure Your Business with <span className="text-gradient">Seamless Technology</span> Integration
            </h1>
            <p className="text-xl text-white/80 font-sans mb-10 leading-relaxed max-w-2xl border-l-4 border-accent pl-6">
              Deliver confidence, security, and reliability where it matters most for you. We don't invent the platforms, we make them work for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="accent" size="lg" asChild><Link to="/services/proactive-security">Explore Our Services</Link></Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary" asChild><Link to="/contact-us">Request A Quote</Link></Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-background relative -mt-12 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn className="text-center mb-16">
            <h2 className="text-sm font-display text-accent tracking-widest mb-2">YOUR LOCAL SECURITY PARTNER</h2>
            <h3 className="text-3xl md:text-4xl font-display text-primary">Bridging advanced technology with your real-world needs.</h3>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Tailored Solutions for Complex Challenges", desc: "Access 7+ integrated systems; from surveillance to air quality, all working together for you." },
              { icon: Server, title: "Simplified Management Platforms", desc: "Manage everything easily; through a single, intuitive platform reducing operational chaos." },
              { icon: Users, title: "Unmatched Customer Support", desc: "Receive dedicated support with expert guidance focused entirely on your success." }
            ].map((prop, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="h-full border-none shadow-lg shadow-black/5 hover:-translate-y-2 transition-transform duration-300">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-primary text-accent rounded-2xl flex items-center justify-center mb-6">
                      <prop.icon className="w-7 h-7" />
                    </div>
                    <h4 className="font-display text-xl text-primary mb-3">{prop.title}</h4>
                    <p className="text-muted-foreground font-sans mb-6">{prop.desc}</p>
                    <Link to="/resources/about-us" className="text-primary font-display text-sm tracking-wider uppercase flex items-center hover:text-accent transition-colors">
                      Learn More <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker */}
      <section className="py-12 bg-muted border-y border-border overflow-hidden flex items-center">
        <div className="whitespace-nowrap flex gap-12 animate-[marquee_30s_linear_infinite] px-4">
          {[...clients, ...clients].map((client, i) => (
            <span key={i} className="font-display text-xl text-muted-foreground/50 uppercase tracking-widest">{client}</span>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <FadeIn className="max-w-2xl">
              <h2 className="text-sm font-display text-accent tracking-widest mb-2">OUR SERVICES</h2>
              <h3 className="text-3xl md:text-5xl font-display text-primary mb-4">Trusted by Businesses, Proven by Results.</h3>
              <p className="text-lg text-muted-foreground font-sans">Our value is in bridging the gap between powerful technologies and real-world application. Discover comprehensive integration.</p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Button asChild><Link to="/contact-us">Request Quote</Link></Button>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Link to={srv.link}>
                  <Card className="group cursor-pointer hover:border-accent transition-colors h-full bg-muted/30">
                    <CardContent className="p-8">
                      <Activity className="w-8 h-8 text-primary/40 group-hover:text-accent transition-colors mb-6" />
                      <h4 className="font-display text-xl text-primary mb-2 group-hover:text-accent transition-colors">{srv.title}</h4>
                      <p className="text-sm text-muted-foreground font-sans mb-6">Integrated technology solutions designed to modernize your environment.</p>
                      <span className="text-primary text-sm font-display tracking-widest uppercase flex items-center">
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

      {/* Testimonials */}
      <section className="py-24 bg-primary text-white clip-path-slant relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1920')] opacity-5 bg-cover mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 pt-10">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display mb-4">What Our Clients Say</h2>
            <div className="flex items-center justify-center gap-2 text-accent font-display text-xl">
              5.0 / 5.0 <div className="flex"><Star className="fill-accent w-5 h-5"/><Star className="fill-accent w-5 h-5"/><Star className="fill-accent w-5 h-5"/><Star className="fill-accent w-5 h-5"/><Star className="fill-accent w-5 h-5"/></div>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Kurtis N", text: "Working with the Fortified team has been a pleasure. The service was exceptional, friendly and the team was very knowledgeable. I would highly recommend this company." },
              { name: "Greg F", text: "I can't say enough great things about Fortified Technologies. I am remote and they always offer top notch service and support. Always available for projects." },
              { name: "Breck C.", text: "Just had the best experience with Matt and Josh from their team. Matt helped me with our terrible phone system and they will sell me a more efficient system." }
            ].map((review, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm h-full flex flex-col">
                  <div className="flex text-accent mb-4"><Star className="w-4 h-4 fill-accent"/><Star className="w-4 h-4 fill-accent"/><Star className="w-4 h-4 fill-accent"/><Star className="w-4 h-4 fill-accent"/><Star className="w-4 h-4 fill-accent"/></div>
                  <p className="font-sans text-white/80 leading-relaxed italic mb-6 flex-grow">"{review.text}"</p>
                  <p className="font-display text-accent uppercase tracking-wider">— {review.name}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild><Link to="/customers">Read All Testimonials</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
