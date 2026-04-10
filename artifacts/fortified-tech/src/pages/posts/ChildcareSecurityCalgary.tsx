import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function ChildcareSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Childcare and Daycare Security Systems in Calgary: Protecting Children and Meeting Licensing Requirements"
      category="Security"
      date="March 18, 2026"
      author="Fortified Technologies"
      imageUrl="/images/bathroom-vape-sensor.webp"
      imageText="Secure entry and access control system at a Calgary childcare and daycare facility"
      metaDescription="Calgary childcare centres face strict licensing security requirements. Learn how controlled entry, camera systems, and access control protect children and satisfy provincial regulations."
    >
      <p>
        Childcare facilities in Calgary occupy a uniquely sensitive position in the security landscape. Parents entrust their children to these facilities for hours each day — and the security of that environment is not a nice-to-have but a licensing requirement, an insurance obligation, and a fundamental professional responsibility. Alberta's childcare licensing regulations set minimum standards for facility security, and meeting those standards while maintaining a warm, welcoming environment for children and families requires thoughtful design.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Controlled entry — where every visitor is visually verified before entering — is the most critical security layer for childcare.",
            "Custody restriction flags can be integrated into visitor management to prevent unauthorized pickup.",
            "Camera coverage of entrances, outdoor play areas, and common spaces satisfies both licensing and parent expectations.",
            "All exterior doors should be access-controlled to prevent children from exiting unsupervised.",
            "Staff-only areas (kitchen, medication storage) should have individual credential access control.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Controlled Entry: The Non-Negotiable First Layer</h2>
      <p>
        The most important security measure for any Calgary childcare facility is a controlled entry system that ensures no one enters the facility without being visually identified and intentionally admitted. A video intercom with a secure vestibule — where staff verify a visitor's identity on a screen before releasing the inner door — is the standard approach. This prevents unauthorized individuals (including non-custodial parents under court restriction) from entering the facility unannounced.
      </p>
      <p>
        <Link to="/commercial-intercom-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>Cloud-managed video intercoms</Link> allow staff to admit authorized parents quickly during pickup rush periods while maintaining complete control over who enters the facility. Every door release event is logged with a timestamp, creating a record of entry events for licensing inspections.
      </p>

      <h2>Custody Restriction Management</h2>
      <p>
        One of the most sensitive security issues in childcare is managing custody restrictions — situations where a court order or parental agreement restricts who is authorized to pick up a specific child. A visitor management system that maintains an authorized pickup list per child, with photo identification on file, allows staff to verify pickup authorization quickly and confidently — and creates a documented record of every pickup transaction.
      </p>

      <h2>Outdoor Play Area Coverage</h2>
      <p>
        Outdoor play areas present a unique challenge: children must be visible to supervisory staff at all times, but the space is often too large for adequate visual supervision alone. Camera coverage of play areas visible on an indoor monitor allows staff inside the facility to maintain visual contact with outdoor spaces during transitions or split group situations.
      </p>

      <h2>Door Control for Child Safety</h2>
      <p>
        Exterior doors that children might attempt to open and exit through unsupervised should be access-controlled from both sides — requiring a credential or staff keypad code to open in either direction. Door contact sensors on all exterior exits, integrated with a nurse station or front desk alert, provide an immediate notification if any exterior door is opened without staff authorization.
      </p>
      <p>
        <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact Fortified Technologies</Link> to discuss a security design for your Calgary childcare or daycare facility that meets licensing requirements and builds parent confidence.
      </p>
    </BlogPostLayout>
  );
}
