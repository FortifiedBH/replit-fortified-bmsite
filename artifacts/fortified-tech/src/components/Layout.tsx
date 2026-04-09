import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown, Youtube, Linkedin } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { NewsletterBar } from "./NewsletterBar";

const LOGO_NAVY  = "/images/logo-navy.png";
const LOGO_STEEL = "/images/logo-steel.png";

const NAV_LINKS = [
  {
    name: "Products & Services",
    href: "/services",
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
    href: "/resources",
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
  const [isVisible, setIsVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const el = mobileMenuRef.current;
    if (!el) return;
    if (mobileOpen) {
      el.removeAttribute("inert");
    } else {
      el.setAttribute("inert", "");
    }
  }, [mobileOpen]);

  useEffect(() => {
    let prev = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 60);
      if (y > prev && y > 120) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      prev = y;
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setIsVisible(true);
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
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0,0,0,0.08)",
          transition: "transform 0.3s ease",
          transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        }}
        className="fixed top-0 w-full z-50"
      >
        <div className="max-w-[1300px] mx-auto px-4 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center" aria-label="Fortified Technologies – Home">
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
                {(nav as { href?: string }).href ? (
                  <Link
                    to={(nav as { href?: string }).href!}
                    className="flex items-center gap-1 font-sans font-medium text-xs tracking-widest uppercase px-3 py-6 text-[#001F3E] hover:opacity-70 transition-all"
                  >
                    {nav.name}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    className="flex items-center gap-1 font-sans font-medium text-xs tracking-widest uppercase px-3 py-6 text-[#001F3E] hover:opacity-70 transition-all"
                    aria-expanded="false"
                  >
                    {nav.name}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
                  </button>
                )}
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
              className="font-sans font-medium text-xs tracking-widest uppercase px-3 py-6 text-[#001F3E] hover:opacity-70 transition-all"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:18448524299"
              className="flex items-center gap-2 font-sans font-medium text-xs tracking-widest uppercase text-[#001F3E] hover:opacity-70 transition-all"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> 1 (844) 852-4299
            </a>
            <Button size="sm" asChild>
              <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">
                Book a Virtual Call &rarr;
              </a>
            </Button>
          </div>

          <button
            className="lg:hidden p-3 text-[#001F3E]"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            data-testid="button-mobile-menu-open"
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </header>
      <div
        className={`fixed inset-0 z-[60] overflow-y-auto transition-all duration-300 ${mobileOpen ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 translate-x-full pointer-events-none"}`}
        ref={mobileMenuRef}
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
                  {(nav as { href?: string }).href ? (
                    <Link to={(nav as { href?: string }).href!} className="font-sans font-semibold text-[#E0F479] mb-2 uppercase tracking-widest text-xs block">{nav.name}</Link>
                  ) : (
                    <div className="font-sans font-semibold text-[#E0F479] mb-2 uppercase tracking-widest text-xs">{nav.name}</div>
                  )}
                  <div className="flex flex-col gap-3 pl-4" style={{ borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
                    {nav.items.map(item => (
                      <Link key={item.name} to={item.href} className="text-white/75 hover:text-white font-sans text-sm transition-colors">
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link to="/contact-us" className="font-sans font-medium text-white text-base uppercase tracking-wider mt-2">Contact Us</Link>
              <div className="mt-6 pt-6 flex flex-col gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                <a href="tel:18448524299" className="flex items-center gap-2 text-white font-sans font-medium text-base">
                  <Phone className="w-4 h-4 text-[#E0F479]" aria-hidden="true" /> +1 (844) 852-4299
                </a>
                <Button className="w-full" asChild>
                  <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer">
                    Book a Virtual Call
                  </a>
                </Button>
              </div>
            </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="text-white py-16" style={{ backgroundColor: "#001F3E" }}>
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5" aria-label="Fortified Technologies – Home">
              <img src={LOGO_STEEL} alt="Fortified Technologies" width={208} height={32} className="h-8 w-auto" />
            </Link>
            <p className="font-sans text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.85)" }}>
              Your{" "}
              <span style={{ color: "#E0F479" }}>Trusted</span>
              {" "}Security & Connectivity{" "}
              <span style={{ color: "#E0F479" }}>Integration Partner.</span>
            </p>
            <div className="flex flex-col gap-2 font-sans text-sm mb-6" style={{ color: "rgba(255,255,255,0.85)" }}>
              <a href="mailto:info@fortified-tech.com" className="hover:text-[#E0F479] transition-colors">
                E: info@fortified-tech.com
              </a>
              <a href="tel:18448524299" className="hover:text-[#E0F479] transition-colors">
                P: +1 (844) 852-4299
              </a>
            </div>
            <div className="flex gap-2">
              <a
                href="https://www.youtube.com/@fortifiedtechnologies"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded flex items-center justify-center transition-colors hover:bg-[#E0F479] hover:text-[#001F3E]"
                style={{ background: "rgba(255,255,255,0.18)", color: "#ffffff" }}
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/fortified-technologies/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded flex items-center justify-center transition-colors hover:bg-[#E0F479] hover:text-[#001F3E]"
                style={{ background: "rgba(255,255,255,0.18)", color: "#ffffff" }}
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Products & Services */}
          <div>
            <p className="font-sans text-xs mb-5 font-semibold uppercase tracking-widest" style={{ color: "#E0F479" }}>Products & Services</p>
            <ul className="flex flex-col gap-3 font-sans text-sm" style={{ color: "rgba(255,255,255,0.90)" }}>
              <li><Link to="/services/proactive-security" className="hover:text-[#E0F479] transition-colors">Security as a Platform (SAAP)</Link></li>
              <li><Link to="/services/access-control" className="hover:text-[#E0F479] transition-colors">Access Control</Link></li>
              <li><Link to="/services/intercom-systems" className="hover:text-[#E0F479] transition-colors">Intercom Systems</Link></li>
              <li><Link to="/services/live-video-alarm" className="hover:text-[#E0F479] transition-colors">Live Video Alarm</Link></li>
              <li><Link to="/services/air-quality-monitoring" className="hover:text-[#E0F479] transition-colors">Air Quality Monitoring</Link></li>
              <li><Link to="/services/guest-management-workplace-solutions" className="hover:text-[#E0F479] transition-colors">Guest Management & Workplace Solutions</Link></li>
              <li><Link to="/services/connectivity-solutions" className="hover:text-[#E0F479] transition-colors">Connectivity Solutions</Link></li>
              <li><Link to="/services/cabling-services" className="hover:text-[#E0F479] transition-colors">Cabling Services</Link></li>
              <li><Link to="/services/security-assessment-cpted" className="hover:text-[#E0F479] transition-colors">Security Assessment (CPTED)</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <p className="font-sans text-xs mb-5 font-semibold uppercase tracking-widest" style={{ color: "#E0F479" }}>Solutions</p>
            <ul className="flex flex-col gap-3 font-sans text-sm" style={{ color: "rgba(255,255,255,0.90)" }}>
              <li><Link to="/industries" className="hover:text-[#E0F479] transition-colors">Industries</Link></li>
              <li><Link to="/use-cases" className="hover:text-[#E0F479] transition-colors">Use Cases</Link></li>
              <li><Link to="/customers" className="hover:text-[#E0F479] transition-colors">Customers</Link></li>
              <li><Link to="/our-partners" className="hover:text-[#E0F479] transition-colors">Our Partners</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="font-sans text-xs mb-5 font-semibold uppercase tracking-widest" style={{ color: "#E0F479" }}>Resources</p>
            <ul className="flex flex-col gap-3 font-sans text-sm" style={{ color: "rgba(255,255,255,0.90)" }}>
              <li><Link to="/resources/about-us" className="hover:text-[#E0F479] transition-colors">About Us</Link></li>
              <li><Link to="/resources/faq-glossary" className="hover:text-[#E0F479] transition-colors">FAQ & Glossary</Link></li>
              <li><Link to="/gallery" className="hover:text-[#E0F479] transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-[#E0F479] transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Schedule Consultation */}
          <div>
            <p className="font-sans text-xs mb-5 font-semibold uppercase tracking-widest" style={{ color: "#E0F479" }}>Get In Touch</p>
            <ul className="flex flex-col gap-3 font-sans text-sm" style={{ color: "rgba(255,255,255,0.90)" }}>
              <li><Link to="/contact-us" className="hover:text-[#E0F479] transition-colors">Contact Us</Link></li>
              <li><Link to="/contact-us" className="hover:text-[#E0F479] transition-colors">Request Quote</Link></li>
              <li>
                <a href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/" target="_blank" rel="noreferrer" className="hover:text-[#E0F479] transition-colors">
                  Book a Virtual Call
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.10)" }}>
          <p className="font-sans text-xs" style={{ color: "rgba(255,255,255,0.72)" }}>
            2026 © Fortified Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-sans text-xs" style={{ color: "rgba(255,255,255,0.72)" }}>
            <Link to="/terms-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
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
