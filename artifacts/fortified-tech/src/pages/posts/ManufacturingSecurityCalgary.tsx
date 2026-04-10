import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function ManufacturingSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Manufacturing Facility Security in Calgary: Safety, Access Control, and Inventory Protection"
      category="Infrastructure"
      date="March 4, 2026"
      author="Fortified Technologies"
      imageUrl="/images/cabling.webp"
      imageText="Security and access control systems installed at a Calgary manufacturing facility"
      metaDescription="Calgary manufacturing facilities need security that protects inventory, enforces safety zones, and creates audit trails for compliance. Here's what a purpose-built manufacturing security system includes."
    >
      <p>
        Manufacturing facilities in Calgary — from light industrial operations in the northeast to heavy fabrication shops in the southeast — share a common set of security and safety challenges that differ meaningfully from commercial office environments. The stakes are higher: inventory is often high-value and easily portable, machinery creates safety zones that must be enforced, and compliance documentation is frequently a regulatory requirement.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Safety-zone access control prevents unauthorized personnel from entering hazardous machine areas.",
            "Receiving dock cameras with timestamped recording document every material inflow and create chain-of-custody records.",
            "Individual staff credentials (versus shared codes) create accountability for access events during incident investigations.",
            "Contractor and visitor management tracks every non-employee on-site for both security and safety compliance.",
            "Rugged, high-IP-rated cameras are required in areas with dust, moisture, or harsh operating conditions.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Safety Zone Access Control</h2>
      <p>
        In many Calgary manufacturing environments, certain areas of the facility are genuinely dangerous for untrained personnel: CNC machine zones, press areas, chemical storage, and robotic assembly lines. Electronic access control enforces these restrictions physically — a visitor or new hire without the appropriate training credential simply cannot open the door. This creates both a safety layer and a documentation trail that supports WCB compliance and due diligence requirements.
      </p>

      <h2>Inventory and Materials Security</h2>
      <p>
        High-value raw materials, finished goods awaiting shipment, and small tooling are common theft targets in manufacturing environments. Restricted access to inventory storage with individual credentials, combined with camera coverage of storage areas and shipping docks, creates the accountability layer that deters internal theft and documents what occurred when discrepancies arise.
      </p>
      <p>
        For manufacturers shipping to retail or distribution partners with vendor compliance requirements, documented inventory handling procedures — supported by camera footage and access logs — can satisfy supply chain audit requirements.
      </p>

      <h2>Contractor and Visitor Management</h2>
      <p>
        Manufacturing facilities routinely have external contractors on-site for maintenance, calibration, and installation work. A <Link to="/visitor-management-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>visitor management system</Link> that captures contractor identity, issues temporary credentials with defined access periods, and creates a real-time occupancy record satisfies both security and safety obligations. In the event of an on-site incident involving a contractor, documentation of when they were on-site and where they accessed is critical for investigation and liability purposes.
      </p>

      <h2>Hardware Specifications for Industrial Environments</h2>
      <p>
        Standard commercial cameras are not appropriate for Calgary manufacturing environments with metal dust, coolant spray, wood dust, or extreme temperature variations. Cameras and access control hardware for these environments must carry appropriate IP (ingress protection) ratings — IP66 or higher for dusty or washdown environments — and be installed with appropriate housing and cable protection. Fortified specifies and sources industrial-rated hardware for every manufacturing deployment. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss your facility's requirements.
      </p>
    </BlogPostLayout>
  );
}
