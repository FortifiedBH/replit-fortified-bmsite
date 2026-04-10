import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function GovernmentSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Government and Municipal Facility Security in Calgary: Public Access, Sensitive Areas, and Compliance"
      category="Security"
      date="March 25, 2026"
      author="Fortified Technologies"
      imageUrl="/images/security-assessment-hero.webp"
      imageText="Security access control and camera system at a Calgary government facility"
      metaDescription="Calgary government and municipal facilities must balance open public access with protection of sensitive areas, staff safety, and regulatory compliance. Here's what a purpose-built system looks like."
    >
      <p>
        Government and municipal facilities in Calgary — city offices, service centres, libraries, recreation facilities, and utility operations — face a security challenge that private sector organizations rarely encounter: they must remain genuinely open and accessible to the public they serve while protecting sensitive areas, staff safety, and the integrity of government operations and data.
      </p>
      <p>
        This isn't just a design challenge — it's a political and public relations one. Overly aggressive security measures in public facilities generate complaints and undermine trust. Under-secured facilities expose staff to safety risks and government data to compromise. The balance point requires both thoughtful policy and appropriate technology.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Public-facing service areas require camera coverage and duress systems to protect front-line staff.",
            "Administrative areas and data rooms require access control separating public and staff spaces.",
            "Visitor management in government facilities creates accountability for public interactions and contractor access.",
            "After-hours security is critical — government facilities are frequent targets for vandalism and break-ins.",
            "Procurement rules for government security projects require documentation, specifications, and competitive processes.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Front-Line Staff Safety</h2>
      <p>
        Staff in public-facing government service roles — licensing offices, social services, bylaw enforcement — deal with agitated or distressed members of the public regularly. Camera coverage of service counters, combined with duress buttons at each workstation, creates both a deterrent and an emergency response capability. The presence of clearly visible cameras changes behaviour — most individuals are less likely to escalate when they know they're being recorded.
      </p>
      <p>
        Duress buttons linked to a monitoring station or internal security desk allow staff to silently request assistance without alerting an agitated person that help is being summoned.
      </p>

      <h2>Access Control: Separating Public and Restricted Areas</h2>
      <p>
        The transition from public-accessible areas to staff-only administrative spaces is the most critical access control point in any government facility. Electronic access control at these boundaries — requiring individual staff credentials — prevents unauthorized public access to areas containing personnel files, financial records, network infrastructure, and other sensitive government information.
      </p>
      <p>
        Individual credentials (versus shared access codes) create an audit trail that satisfies both internal governance requirements and, for facilities subject to provincial or federal information security standards, compliance documentation needs.
      </p>

      <h2>Utility and Infrastructure Security</h2>
      <p>
        Calgary's water treatment facilities, electrical infrastructure, and utility operations require a higher security standard than standard government offices — these are critical infrastructure assets. <Link to="/commercial-security-assessment-calgary" style={{ color: NAVY, fontWeight: 600 }}>Security assessments</Link> for utility infrastructure should address perimeter security, vehicle access control, camera coverage of all critical equipment areas, and redundant communication for security systems in the event of a network disruption.
      </p>

      <h2>Procurement and Documentation</h2>
      <p>
        Government and municipal security projects in Calgary are subject to procurement rules that require documented specifications, competitive proposals, and compliance documentation. Fortified Technologies has experience working through government procurement processes and provides the technical documentation, installation records, and ongoing maintenance agreements that public sector clients require. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss your municipal or government facility's requirements.
      </p>
    </BlogPostLayout>
  );
}
