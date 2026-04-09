import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const VOLT = "#E0F479";

const services = [
  {
    title: "Proactive Security",
    desc: "The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action.",
    link: "/services/proactive-security",
    img: "/images/proactive-security.webp",
  },
  {
    title: "Access Control",
    desc: "Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds.",
    link: "/services/access-control",
    img: "/images/access-control.webp",
  },
  {
    title: "Intercom Systems",
    desc: "State of the art communication and remote door control for doors, gates, and garage doors.",
    link: "/services/intercom-systems",
    img: "/images/intercom.webp",
  },
  {
    title: "Live Video Alarm",
    desc: "Pair AI triggers such as line crossing and loitering with an immediate live agent response and loud speaker talk down to stop threats before an incident can occur.",
    link: "/services/live-video-alarm",
    img: "/images/live-video-alarm.webp",
  },
  {
    title: "Connectivity Solutions",
    desc: "Stay connected with LTE and Wireless network solutions designed for business-critical environments.",
    link: "/services/connectivity-solutions",
    img: "/images/connectivity.webp",
  },
  {
    title: "Cabling Services",
    desc: "Professional structured low-voltage and fiber cabling to support your technology infrastructure.",
    link: "/services/cabling-services",
    img: "/images/cabling.webp",
  },
  {
    title: "Security Assessment (CPTED)",
    desc: "Proactive security audits identifying design strategies to prevent crime and enhance safety across your facilities.",
    link: "/services/security-assessment-cpted",
    img: "/images/cpted.webp",
  },
  {
    title: "Air Quality Monitoring",
    desc: "Advanced environmental monitoring systems that track air quality and create healthier indoor spaces for staff and visitors.",
    link: "/services/air-quality-monitoring",
    img: "/images/air-quality.webp",
  },
  {
    title: "Guest Management & Workplace Solutions",
    desc: "Streamlined visitor and workplace management solutions that improve security, compliance, and the guest experience.",
    link: "/services/guest-management-workplace-solutions",
    img: "/images/guest-management.webp",
  },
];

export default function Services() {
  useSEO({
    title: "Services | Fortified Technologies",
    description: "Explore Fortified Technologies' full range of security and connectivity services — from proactive security and access control to cabling and air quality monitoring.",
    canonical: "https://fortified-tech.com/services",
  });

  return (
    <Layout>
      <PageHeader
        title="Explore Our Services"
        subtitle="Comprehensive technology integration built for modern businesses. Each solution is designed to work together as a seamless platform."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Link to={srv.link} className="group block h-full">
                  <div
                    className="h-full flex flex-col rounded-lg overflow-hidden transition-shadow hover:shadow-lg"
                    style={{ border: "1px solid rgba(0,0,0,0.08)" }}
                  >
                    <div
                      className="w-full"
                      style={{
                        height: "220px",
                        backgroundImage: `url(${srv.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        flexShrink: 0,
                      }}
                    />
                    <div className="flex flex-col flex-grow p-6">
                      <p
                        className="font-display uppercase font-bold mb-3 leading-snug"
                        style={{ color: NAVY, fontSize: "15px" }}
                      >
                        {srv.title}
                      </p>
                      <p
                        className="font-sans text-sm leading-relaxed flex-grow"
                        style={{ color: "rgba(0,0,0,0.65)" }}
                      >
                        {srv.desc}
                      </p>
                      <div
                        className="mt-5 inline-flex items-center gap-2 font-sans font-medium text-sm transition-colors group-hover:gap-3"
                        style={{ color: NAVY }}
                      >
                        Learn More <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: "#F4F5F1" }}>
        <div className="max-w-[1300px] mx-auto px-4 text-center">
          <FadeIn>
            <p className="font-sans uppercase tracking-widest text-xs mb-3" style={{ color: "rgba(0,0,0,0.50)" }}>
              Get Started
            </p>
            <h2
              className="font-display uppercase mb-4"
              style={{ color: NAVY, fontSize: "clamp(1.6rem,3vw,40px)", lineHeight: 1.1 }}
            >
              Ready to Secure Your Business?
            </h2>
            <p className="font-sans mb-8 mx-auto" style={{ color: "rgba(0,0,0,0.65)", fontSize: "17px", lineHeight: 1.7, maxWidth: 560 }}>
              Talk to our team about which solutions are right for your organization. We design integrated systems that grow with your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 font-sans font-medium text-sm px-6 py-3 rounded-[6px] transition-colors"
                style={{ background: VOLT, color: NAVY }}
              >
                Request a Quote &rarr;
              </Link>
              <a
                href="https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-sans font-medium text-sm px-6 py-3 rounded-[6px] transition-colors hover:bg-[#001F3E] hover:text-white"
                style={{ border: "1px solid rgba(0,31,62,0.35)", color: NAVY }}
              >
                Book a Virtual Call &rarr;
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </Layout>
  );
}
