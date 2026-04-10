import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function ConstructionSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Construction Site Security in Calgary: Protecting Equipment, Materials, and Liability"
      category="Security"
      date="January 27, 2026"
      author="Fortified Technologies"
      imageUrl="/images/security-assessment-hero.webp"
      imageText="Security camera and remote monitoring system at a Calgary construction site"
      metaDescription="Construction equipment theft and material theft cost Calgary contractors millions annually. Learn how temporary camera systems, perimeter detection, and remote monitoring protect active job sites."
    >
      <p>
        Construction site theft is one of the most significant and underreported property crime categories in Calgary. Equipment theft — excavators, skid steers, trailers, generators — can cost hundreds of thousands of dollars per incident. Material theft — copper wire, lumber, fixtures — compounds daily carrying costs. And when an unauthorized person is injured on an unsecured site, the liability exposure can exceed the value of anything stolen.
      </p>
      <p>
        Construction site security requires a different approach than a permanent commercial installation. Sites are temporary, infrastructure is limited, and the perimeter changes as construction progresses. Here's what effective temporary security looks like.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Temporary solar-powered camera towers eliminate the need for site power and provide rapid deployment.",
            "Cellular LTE connectivity means cameras can transmit footage without relying on a site internet connection.",
            "Remote video monitoring provides an active response to after-hours intrusions — without on-site guard costs.",
            "Equipment tracking (GPS) complements camera systems for machinery that moves between sites.",
            "Proper site lighting and clearly visible cameras are significant deterrents before any incident occurs.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>The Scale of the Problem in Calgary</h2>
      <p>
        Calgary's active construction industry — residential towers, commercial developments, infrastructure projects — makes it a significant target for organized equipment theft. Professional theft crews operate across Western Canada, targeting specific equipment models and moving stolen assets quickly across provincial lines. A single stolen excavator can represent a $150,000+ loss plus weeks of project delay while a replacement is sourced.
      </p>
      <p>
        Insurance covers some of this — but deductibles are high, premiums increase after claims, and project delays cost money that insurance doesn't cover. Prevention is significantly more cost-effective than recovery.
      </p>

      <h2>Temporary Camera Towers for Calgary Sites</h2>
      <p>
        Self-contained solar-powered camera towers are the most practical solution for Calgary construction sites. Each tower includes a mast-mounted camera (typically pan-tilt-zoom or wide-angle fixed), solar panels with battery backup for overnight operation, and cellular LTE connectivity for footage transmission — no site power or internet required. Towers can be deployed within hours of site mobilization and relocated as the site evolves.
      </p>
      <p>
        LTE connectivity means footage is transmitted to a cloud platform continuously. Even if a tower is vandalized or stolen, footage captured before the incident is already secured off-site. This is a critical difference from a DVR-based system where destroying the recorder destroys the evidence.
      </p>

      <h2>Remote Video Monitoring for Active Response</h2>
      <p>
        Camera coverage without active monitoring is passive evidence collection. <Link to="/remote-video-monitoring-calgary" style={{ color: NAVY, fontWeight: 600 }}>Remote video monitoring</Link> adds an active response layer: when perimeter detection triggers after hours, a trained operator reviews the live feed within seconds and can issue a verbal challenge through on-site speakers, contact Calgary Police Service with live video evidence, or dispatch a mobile response unit. Most theft crews abandon a site within seconds of being challenged — before any equipment is moved.
      </p>

      <h2>Access Control for Active Sites</h2>
      <p>
        During working hours, controlling who accesses the site is a safety and liability requirement as well as a security concern. Electronic access control at site gates — using PIN codes, key fobs, or mobile credentials — creates a log of everyone who enters and exits. When a subcontractor's access needs to end, their credential is deactivated remotely without replacing a physical lock.
      </p>

      <h2>Coordinating with Site Insurance</h2>
      <p>
        Many Calgary construction insurers offer premium credits for documented active security measures — including monitored camera systems and access control. The documentation Fortified provides at installation can be submitted directly to your broker. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss temporary security solutions for your Calgary job site.
      </p>
    </BlogPostLayout>
  );
}
