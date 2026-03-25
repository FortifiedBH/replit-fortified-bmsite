import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { NewsletterBar } from "./NewsletterBar";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_NAVY  = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_horizontal-icon_volt-navy-1024x154.png";
const LOGO_STEEL = "https://fortified-tech.com/wp-content/uploads/2025/11/fortified-technologies_horizontal-icon_volt-steel-300x46.png";

const NAV_LINKS = [
  {
    name: "Products & Services",
    items: [
      { name: "Security as a Platform (SAAP)", href: "/services/proactive-security" },
      { name: "Access Control",                href: "/services/access-control" },
      { name: "Intercom Systems",              href: "/services/intercom-systems" },
      { name: "Live Video Alarm",              href: "/services/live-video-alarm" },
      { name: "Air Quality Monitoring",        href: "/services/air-quality-monitoring" },
      { name: "Guest Management & Workplace Solutions", href: "/services/guest-management-workplace-solutions" },
      { name: "Connectivity Solutions",        href: "/services/connectivity-solutions" },
      { name: "Cabling Services",              href: "/services/cabling-services" },
      { name: "Security Assessment (CPTED)",   href: "/services/security-assessment-cpted" },
    ]
  },
  {
    name: "Solutions",
    items: [
      { name: "Industries",    href: "/industries" },
      { name: "Use Cases",     href: "/use-cases" },
      { name: "Customers",     href: "/customers" },
      { name: "Our Partners",  href: "/our-partners" },
    ]
  },
  {
    name: "Resources",
    items: [
      { name: "About",          href: "/resources/about-us" },
      { name: "FAQ & Glossary", href: "/resources/faq-glossary" },
      { name: "Gallery",        href: "/gallery" },
      { name: "Blog",           href: "/blog" },
    ]
  }
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        style={{
          height: "70px",
          backgroundColor: isScrolled ? "#001F3ECC" : "transparent",
          backdropFilter: isScrolled ? "blur(40px)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(40px)" : "none",
          borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(0,0,0,0.06)",
          transition: "background-color 0.35s ease, border-color 0.35s ease",
        }}
        className="fixed top-0 w-full z-50"
      >
        <div className="max-w-[1300px] mx-auto px-4 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img
              src={LOGO_NAVY}
              alt="Fortified Technologies"
              width={256}
              height={39}
              className="h-8 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center">
            {NAV_LINKS.map((nav) => (
              <div key={nav.name} className="relative group">
                <button
                  style={{ color: isScrolled ? "rgba(255,255,255,0.90)" : "rgba(0,0,0,0.80)" }}
                  className="flex items-center gap-1 font-display text-xs tracking-widest uppercase px-3 py-6 hover:opacity-100 transition-all"
                  aria-expanded="false"
                >
                  {nav.name}
                  <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
                </button>
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl opacity-0 translate-y-2 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-200 rounded-b-sm z-30">
                  {nav.items.map(item => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-5 py-3 text-sm font-sans text-[#001F3E] border-b border-gray-100 last:border-0 transition-colors hover:bg-[#E0F479] hover:text-[#001F3E]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Link
              to="/contact-us"
              style={{ color: isScrolled ? "rgba(255,255,255,0.90)" : "rgba(0,0,0,0.80)" }}
              className="font-display text-xs tracking-widest uppercase px-3 py-6 hover:opacity-100 transition-all"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:18448524299"
              style={{ color: isScrolled ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.70)" }}
              className="flex items-center gap-2 font-display text-xs tracking-widest uppercase hover:opacity-100 transition-all"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> 1 (844) 852-4299
            </a>
            <Button size="sm" asChild>
              <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">
                Book a Virtual Call
              </a>
            </Button>
          </div>

          <button
            style={{ color: isScrolled ? "white" : "#001F3E" }}
            className="lg:hidden p-3"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            data-testid="button-mobile-menu-open"
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto"
            style={{ backgroundColor: "#001F3E" }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="p-4 flex justify-between items-center" style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
              <img src={LOGO_STEEL} alt="Fortified Technologies" width={150} height={23} className="h-7 w-auto" />
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white p-3"
                aria-label="Close navigation menu"
                data-testid="button-mobile-menu-close"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-6">
              {NAV_LINKS.map(nav => (
                <div key={nav.name}>
                  <div className="font-display text-[#E0F479] mb-2 uppercase tracking-widest text-xs">{nav.name}</div>
                  <div className="flex flex-col gap-3 pl-4" style={{ borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
                    {nav.items.map(item => (
                      <Link key={item.name} to={item.href} className="text-white/75 hover:text-white font-sans text-sm transition-colors">
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link to="/contact-us" className="font-display text-white text-base uppercase tracking-wider mt-2">Contact Us</Link>
              <div className="mt-6 pt-6 flex flex-col gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                <a href="tel:18448524299" className="flex items-center gap-2 text-white font-display text-base">
                  <Phone className="w-4 h-4 text-[#E0F479]" aria-hidden="true" /> +1 (844) 852-4299
                </a>
                <Button className="w-full" asChild>
                  <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">
                    Book a Virtual Call
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer className="text-white pt-20 pb-10" style={{ backgroundColor: "#001F3E" }}>
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img src={LOGO_STEEL} alt="Fortified Technologies" className="h-9 w-auto" />
            </Link>
            <p className="text-white/60 font-sans mb-8 max-w-sm text-sm leading-relaxed">
              Your Trusted Security & Connectivity Integration Partner. We bridge advanced technology with your real-world needs.
            </p>
            <div className="flex flex-col gap-3 font-sans text-white/80 text-sm">
              <a href="mailto:info@fortified-tech.com" className="hover:text-[#E0F479] transition-colors">info@fortified-tech.com</a>
              <a href="tel:18448524299" className="hover:text-[#E0F479] transition-colors">+1 (844) 852-4299</a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm mb-6 uppercase tracking-wider text-white">Services</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60 text-sm">
              <li><Link to="/services/proactive-security" className="hover:text-[#E0F479] transition-colors">Video Security</Link></li>
              <li><Link to="/services/access-control" className="hover:text-[#E0F479] transition-colors">Access Control</Link></li>
              <li><Link to="/services/intercom-systems" className="hover:text-[#E0F479] transition-colors">Intercom Systems</Link></li>
              <li><Link to="/services/live-video-alarm" className="hover:text-[#E0F479] transition-colors">Live Video Alarm</Link></li>
              <li><Link to="/services/air-quality-monitoring" className="hover:text-[#E0F479] transition-colors">Air Quality</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm mb-6 uppercase tracking-wider text-white">Company</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60 text-sm">
              <li><Link to="/resources/about-us" className="hover:text-[#E0F479] transition-colors">About Us</Link></li>
              <li><Link to="/our-partners" className="hover:text-[#E0F479] transition-colors">Our Partners</Link></li>
              <li><Link to="/gallery" className="hover:text-[#E0F479] transition-colors">Gallery</Link></li>
              <li><Link to="/contact-us" className="hover:text-[#E0F479] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm mb-6 uppercase tracking-wider text-white">Resources</h4>
            <ul className="flex flex-col gap-3 font-sans text-white/60 text-sm mb-8">
              <li><Link to="/industries" className="hover:text-[#E0F479] transition-colors">Industries</Link></li>
              <li><Link to="/use-cases" className="hover:text-[#E0F479] transition-colors">Use Cases</Link></li>
            </ul>
            <h4 className="font-display text-sm mb-4 uppercase tracking-wider text-white">Consultation</h4>
            <ul className="flex flex-col gap-3 font-sans text-sm">
              <li><Link to="/contact-us" className="text-[#E0F479] hover:text-white transition-colors">Request Quote</Link></li>
              <li><a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer" className="text-[#E0F479] hover:text-white transition-colors">Book a Call</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <p className="text-white/40 text-sm font-sans">
            2026 © Fortified Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm font-sans text-white/60">
            <span className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="w-px h-4 bg-white/20"></span>
            <a href="https://www.youtube.com/@fortifiedtechnologies" target="_blank" rel="noreferrer" className="hover:text-[#E0F479] transition-colors uppercase tracking-wider font-display text-xs">YouTube</a>
            <a href="https://www.linkedin.com/company/fortified-technologies/" target="_blank" rel="noreferrer" className="hover:text-[#E0F479] transition-colors uppercase tracking-wider font-display text-xs">LinkedIn</a>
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
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow" style={{ paddingTop: "70px" }}>
        {children}
      </main>
      <NewsletterBar />
      <Footer />
    </div>
  );
}
