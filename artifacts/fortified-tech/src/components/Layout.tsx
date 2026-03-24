import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Shield, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { NewsletterBar } from "./NewsletterBar";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  {
    name: "Products & Services",
    items: [
      { name: "Security as a Platform (SAAP)", href: "/services/proactive-security" },
      { name: "Access Control", href: "/services/access-control" },
      { name: "Intercom Systems", href: "/services/intercom-systems" },
      { name: "Live Video Alarm", href: "/services/live-video-alarm" },
      { name: "Air Quality Monitoring", href: "/services/air-quality-monitoring" },
      { name: "Guest Management & Workplace Solutions", href: "/services/guest-management-workplace-solutions" },
      { name: "Connectivity Solutions", href: "/services/connectivity-solutions" },
      { name: "Cabling Services", href: "/services/cabling-services" },
      { name: "Security Assessment (CPTED)", href: "/services/security-assessment-cpted" },
    ]
  },
  {
    name: "Solutions",
    items: [
      { name: "Industries", href: "/industries" },
      { name: "Use Cases", href: "/use-cases" },
      { name: "Customers", href: "/customers" },
      { name: "Our Partners", href: "/our-partners" },
    ]
  },
  {
    name: "Resources",
    items: [
      { name: "About", href: "/resources/about-us" },
      { name: "FAQ & Glossary", href: "/resources/faq-glossary" },
      { name: "Gallery", href: "/gallery" },
      { name: "Blog", href: "/blog" },
    ]
  }
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 border-b",
      isScrolled ? "bg-primary/95 backdrop-blur-md border-primary/20 shadow-lg py-2" : "bg-primary border-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-accent p-2 rounded-lg group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl text-white tracking-widest leading-none">FORTIFIED</span>
            <span className="font-sans text-xs text-accent tracking-[0.2em] uppercase font-bold">Technologies</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((nav) => (
            <div key={nav.name} className="relative group">
              <button className="flex items-center gap-1 font-display text-sm tracking-wider text-white/90 uppercase hover:text-accent transition-colors py-4">
                {nav.name} <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 w-64 bg-white shadow-xl opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-200 border-t-4 border-accent">
                {nav.items.map(item => (
                  <Link key={item.name} to={item.href} className="block px-6 py-3 text-sm font-sans text-primary hover:bg-muted hover:text-accent transition-colors border-b border-border/50 last:border-0">
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link to="/contact-us" className="font-display text-sm tracking-wider text-white/90 uppercase hover:text-accent transition-colors">
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href="tel:18448524299" className="flex items-center gap-2 text-white/90 hover:text-accent font-display tracking-wider">
            <Phone className="w-4 h-4" /> +1 (844) 852-4299
          </a>
          <Button variant="accent" size="sm" asChild>
            <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">
              Book a Virtual Call
            </a>
          </Button>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-primary z-50 overflow-y-auto"
          >
            <div className="p-4 flex justify-between items-center border-b border-white/10">
              <span className="font-display text-xl text-white">MENU</span>
              <button onClick={() => setMobileOpen(false)} className="text-white p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-6">
              {NAV_LINKS.map(nav => (
                <div key={nav.name}>
                  <div className="font-display text-accent mb-2 uppercase tracking-widest text-sm">{nav.name}</div>
                  <div className="flex flex-col gap-3 pl-4 border-l border-white/10">
                    {nav.items.map(item => (
                      <Link key={item.name} to={item.href} className="text-white/80 hover:text-white font-sans text-sm">
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link to="/contact-us" className="font-display text-white text-lg uppercase tracking-wider mt-4">Contact Us</Link>
              <div className="mt-8 pt-8 border-t border-white/10 flex flex-col gap-4">
                <a href="tel:18448524299" className="flex items-center gap-2 text-white font-display text-lg">
                  <Phone className="w-5 h-5 text-accent" /> +1 (844) 852-4299
                </a>
                <Button variant="accent" className="w-full" asChild>
                  <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">
                    Book a Virtual Call
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050b14] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-accent" />
              <div className="flex flex-col">
                <span className="font-display text-2xl text-white tracking-widest leading-none">FORTIFIED</span>
                <span className="font-sans text-sm text-accent tracking-[0.2em] uppercase font-bold">Technologies</span>
              </div>
            </Link>
            <p className="text-white/60 font-sans mb-8 max-w-sm">
              Your Trusted Security & Connectivity Integration Partner. We bridge advanced technology with your real-world needs.
            </p>
            <div className="flex flex-col gap-3 font-sans text-white/80">
              <a href="mailto:info@fortified-tech.com" className="hover:text-accent transition-colors">info@fortified-tech.com</a>
              <a href="tel:18448524299" className="hover:text-accent transition-colors">+1 (844) 852-4299</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-lg mb-6 uppercase tracking-wider">Services</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60">
              <li><Link to="/services/proactive-security" className="hover:text-accent transition-colors">Video Security</Link></li>
              <li><Link to="/services/access-control" className="hover:text-accent transition-colors">Access Control</Link></li>
              <li><Link to="/services/intercom-systems" className="hover:text-accent transition-colors">Intercom Systems</Link></li>
              <li><Link to="/services/live-video-alarm" className="hover:text-accent transition-colors">Live Video Alarm</Link></li>
              <li><Link to="/services/air-quality-monitoring" className="hover:text-accent transition-colors">Air Quality</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60">
              <li><Link to="/resources/about-us" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/our-partners" className="hover:text-accent transition-colors">Our Partners</Link></li>
              <li><Link to="/gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link to="/contact-us" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 uppercase tracking-wider">Resources</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60 mb-8">
              <li><Link to="/industries" className="hover:text-accent transition-colors">Industries</Link></li>
              <li><Link to="/use-cases" className="hover:text-accent transition-colors">Use Cases</Link></li>
            </ul>
            <h4 className="font-display text-lg mb-4 uppercase tracking-wider">Consultation</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60">
              <li><Link to="/contact-us" className="text-accent hover:text-white transition-colors">Request Quote</Link></li>
              <li><a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer" className="text-accent hover:text-white transition-colors">Book a Call</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm font-sans">
            2026 © Fortified Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm font-sans text-white/60">
            <span className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="w-px h-4 bg-white/20"></span>
            <a href="https://www.youtube.com/@fortifiedtechnologies" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors uppercase tracking-wider font-display">YouTube</a>
            <a href="https://www.linkedin.com/company/fortified-technologies/" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors uppercase tracking-wider font-display">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-[88px]">
        {children}
      </main>
      <NewsletterBar />
      <Footer />
    </div>
  );
}
