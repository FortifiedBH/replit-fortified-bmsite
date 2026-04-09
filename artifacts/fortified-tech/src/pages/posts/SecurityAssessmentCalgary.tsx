import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function SecurityAssessmentCalgary() {
  return (
    <BlogPostLayout
      title="Commercial Security Assessment in Calgary: Identifying Vulnerabilities Before They Become Incidents"
      category="Security"
      date="April 9, 2026"
      author="Fortified Technologies"
      imageUrl="/images/security-assessment-hero.webp"
      imageText="Security assessment being conducted at a Calgary commercial facility"
      metaDescription="A professional security assessment identifies the gaps in your Calgary facility's defences before an incident exposes them. Learn what's involved, what to expect, and how to act on the findings."
    >
      <p>
        Most Calgary businesses don't discover the weaknesses in their security until something goes wrong — a break-in, a tailgating incident, an unauthorized access, or a compliance audit that finds documentation gaps. By then, the cost — financial, operational, and reputational — is already real.
      </p>
      <p>
        A professional security assessment is a structured process for identifying vulnerabilities before they're exploited. It looks at your physical environment, your technology systems, your policies and procedures, and the human factors that all interact to determine how secure your facility actually is — not just how secure it looks on paper.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Security assessments examine physical vulnerabilities, technology gaps, policy weaknesses, and human factors together.",
            "Many of the most significant vulnerabilities in Calgary facilities have nothing to do with technology — they're procedural.",
            "A formal assessment provides documentation useful for insurance, regulatory compliance, and board reporting.",
            "Assessments should result in a prioritized remediation roadmap, not just a list of problems.",
            "Reassessing annually or after significant changes ensures your security posture keeps pace with your business.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>What a Security Assessment Actually Covers</h2>
      <p>
        A comprehensive commercial security assessment examines four interconnected dimensions:
      </p>
      <ul>
        <li><strong>Physical security:</strong> Building perimeter, entry points, lighting, landscaping, parking structure access, fencing, and the physical security of server rooms, communications closets, and high-value asset areas.</li>
        <li><strong>Technology systems:</strong> The coverage, configuration, and condition of existing cameras, access control readers, alarms, intercoms, and network infrastructure. Are systems recording properly? Are cameras positioned to cover all critical areas? Are access logs being retained?</li>
        <li><strong>Policies and procedures:</strong> How is access provisioned and deprovisioned? What happens when an employee is terminated? Who has authority to add credentials? Are there documented incident response procedures?</li>
        <li><strong>Human factors:</strong> How do employees actually behave — do they hold doors for unknown individuals? Do they follow visitor management procedures? Are security policies communicated and reinforced?</li>
      </ul>

      <h2>Common Vulnerabilities Found in Calgary Commercial Facilities</h2>
      <p>
        After conducting assessments across Calgary businesses in multiple sectors, Fortified's team consistently encounters the same categories of vulnerability:
      </p>
      <ul>
        <li><strong>Legacy credentials never deprovisioned:</strong> Access systems with hundreds of active credentials for former employees, contractors, and vendors who left years ago. In cloud-managed systems, this is easy to prevent; in legacy systems, it requires regular manual audits that rarely happen.</li>
        <li><strong>Camera coverage gaps:</strong> Rear and side entrances, loading docks, stairwells, and parking structures with no camera coverage — often because the original system was designed around the main entrance only.</li>
        <li><strong>Propped doors and tailgating:</strong> Even sophisticated access control systems fail when employees routinely prop fire doors for convenience or hold doors open for unknown individuals out of courtesy.</li>
        <li><strong>No visitor management process:</strong> Visitors signing a paper log — or no log at all — with no photo capture, no ID verification, and no escort policy.</li>
        <li><strong>Unsecured network infrastructure:</strong> Network switches, patch panels, and communications equipment in unlocked rooms or shared spaces accessible to visitors, cleaning crews, and contractors.</li>
      </ul>

      <h2>The CPTED Framework for Calgary Environments</h2>
      <p>
        Crime Prevention Through Environmental Design (CPTED) is a methodology that uses the design and layout of physical environments to reduce criminal opportunity. Applied to commercial properties, it considers factors like:
      </p>
      <ul>
        <li><strong>Natural surveillance:</strong> Sightlines, lighting, and landscaping that maximizes visibility and eliminates hiding spots.</li>
        <li><strong>Territorial reinforcement:</strong> Clear delineation between public, semi-public, and private areas — fencing, signage, landscaping, and lighting that signal who belongs where.</li>
        <li><strong>Access control:</strong> Using environmental design to guide legitimate users through defined entry points and discourage unauthorized access to restricted areas.</li>
        <li><strong>Maintenance:</strong> A well-maintained environment signals active occupancy and management — deterring opportunistic crime.</li>
      </ul>
      <p>
        Calgary's cold climate creates specific CPTED considerations: lighting must account for the limited daylight hours of winter, landscaping choices affect both summer and winter visibility, and the design of outdoor waiting areas affects the security of entry points.
      </p>

      <h2>What to Expect from an Assessment Report</h2>
      <p>
        A professional security assessment should deliver more than a list of problems. The report should:
      </p>
      <ul>
        <li>Prioritize findings by risk level — distinguishing between critical vulnerabilities requiring immediate action and lower-priority improvements to address over time</li>
        <li>Provide specific, actionable recommendations for each finding — not just "improve camera coverage" but "install one wide-angle camera at the northeast corner of the loading dock to cover the blind spot between the current cameras"</li>
        <li>Include a remediation roadmap with cost estimates that allows budget planning</li>
        <li>Document the current state thoroughly enough to serve as a baseline for future assessments</li>
      </ul>

      <h2>Using Assessment Findings for Insurance and Compliance</h2>
      <p>
        Security assessment documentation has value beyond the physical improvements it drives. Insurance underwriters increasingly ask about formal security assessments as part of commercial property and cyber liability underwriting. A documented assessment demonstrating active risk management can support both coverage decisions and premium negotiations.
      </p>
      <p>
        For regulated Calgary businesses — healthcare, financial services, energy sector — security assessments also support compliance documentation requirements under applicable regulations.
      </p>
      <p>
        Fortified Technologies conducts <Link to="/services/proactive-security" style={{ color: NAVY, fontWeight: 600 }}>comprehensive security assessments</Link> for Calgary commercial and industrial facilities. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact our team</Link> to discuss what an assessment would involve for your facility.
      </p>
    </BlogPostLayout>
  );
}
