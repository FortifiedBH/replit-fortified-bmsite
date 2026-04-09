import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function AlbertaSurveillanceLaw() {
  return (
    <BlogPostLayout
      title="Video Surveillance Laws in Alberta: What Calgary Businesses Need to Know"
      category="Security"
      date="April 9, 2026"
      author="Fortified Technologies"
      imageUrl="/images/corporate-offices-scaled.webp"
      imageText="Commercial building exterior in Calgary with video surveillance"
      metaDescription="Installing security cameras in your Calgary business? Alberta's PIPA legislation sets clear rules for where cameras can be placed, what signage is required, and how footage must be stored. Here's what you need to know."
    >
      <p>
        Security cameras are one of the most effective tools for protecting Calgary businesses — but deploying them without understanding Alberta's privacy legislation can expose your organization to complaints, investigations, and fines. The good news is that the rules are clear and reasonably straightforward for most commercial applications.
      </p>
      <p>
        This guide summarizes the key requirements under Alberta's Personal Information Protection Act (PIPA) for businesses operating video surveillance systems. It is general information only — for specific legal advice, consult a qualified lawyer familiar with Alberta privacy law.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Alberta's PIPA requires businesses to have a clear purpose for collecting video footage and to use reasonable methods.",
            "Signage notifying the public that video recording is in operation is generally required for non-obvious camera placements.",
            "Cameras must not be placed in areas where a reasonable expectation of privacy exists — washrooms, change rooms, and private offices.",
            "Footage retention should be limited to what's reasonably necessary — typically 30 to 90 days for most businesses.",
            "Employees must be notified of workplace surveillance, and camera use must be reasonable relative to the business purpose.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Alberta's PIPA and Video Surveillance</h2>
      <p>
        Alberta is one of only two provinces with its own private-sector privacy legislation — the Personal Information Protection Act (PIPA). PIPA governs how private-sector organizations collect, use, and disclose personal information, including images of identifiable individuals captured on video.
      </p>
      <p>
        The Alberta Privacy Commissioner has issued guidance specifically on video surveillance, and has investigated numerous complaints against Calgary businesses over the years. The key principles are:
      </p>
      <ul>
        <li><strong>Purpose:</strong> You must have a clear, legitimate purpose for operating cameras. Loss prevention, employee safety, and facility security are generally accepted purposes.</li>
        <li><strong>Necessity:</strong> You must collect only what's reasonably necessary for that purpose — cameras should cover the minimum area needed, not be placed for general observation of employees or public spaces.</li>
        <li><strong>Notice:</strong> Individuals should generally be aware they're being recorded. In most commercial settings, this is accomplished through signage.</li>
        <li><strong>Safeguards:</strong> Footage must be stored securely and protected against unauthorized access.</li>
        <li><strong>Retention limits:</strong> Footage should be retained only as long as necessary for the stated purpose, then securely deleted.</li>
      </ul>

      <h2>Where Cameras Can and Cannot Be Placed</h2>
      <p>
        Cameras may generally be placed in:
      </p>
      <ul>
        <li>Customer-facing areas of retail, hospitality, and service businesses</li>
        <li>Building entrances, exits, and parking areas</li>
        <li>Cash handling areas and safes</li>
        <li>Stockrooms, warehouses, and high-value inventory areas</li>
        <li>Common areas of multi-tenant buildings (lobbies, elevators, corridors)</li>
      </ul>
      <p>
        Cameras may generally not be placed in:
      </p>
      <ul>
        <li>Washrooms and change rooms — any area where a reasonable expectation of privacy exists</li>
        <li>Areas used exclusively for employee rest or breaks without notice and a legitimate business reason</li>
        <li>Private offices where employees have a reasonable expectation of privacy</li>
      </ul>
      <p>
        For washrooms and other privacy-sensitive spaces, <Link to="/services/air-quality-monitoring" style={{ color: NAVY, fontWeight: 600 }}>air quality and vape detection sensors</Link> offer a privacy-compliant alternative for policy enforcement — detecting chemical signatures without capturing images.
      </p>

      <h2>Signage Requirements</h2>
      <p>
        While PIPA doesn't specify exact signage wording, the standard practice — and the one the Alberta Privacy Commissioner typically expects — is visible signs at building entrances and at camera locations indicating that video recording is in operation. Signs should be legible at the point where a person would decide whether to enter the recorded area.
      </p>
      <p>
        For non-obvious camera locations (covert or hidden cameras), the bar is much higher. The use of hidden cameras is generally only permitted in specific circumstances — such as a targeted investigation of a specific employee with reasonable grounds for suspicion — and even then carries significant legal risk. Standard business security systems should use visible cameras.
      </p>

      <h2>Employee Surveillance in Calgary Workplaces</h2>
      <p>
        Employers have broader latitude to monitor workplace areas than public areas, but employees must be notified that surveillance is in place. This is typically handled through employment contracts, workplace policies, or employee handbooks that disclose the existence and purpose of the surveillance system.
      </p>
      <p>
        The Alberta Privacy Commissioner has found against employers who used cameras to monitor employees in ways disproportionate to a legitimate business purpose — for example, cameras pointed directly at individual workstations with no security rationale, or monitoring break rooms without notice.
      </p>

      <h2>How Long Can Calgary Businesses Keep Footage?</h2>
      <p>
        PIPA requires that personal information be retained only as long as reasonably necessary for the purpose it was collected. For most security applications, this means:
      </p>
      <ul>
        <li><strong>Routine surveillance footage:</strong> 30 to 90 days is the typical range for businesses without specific regulatory requirements. Footage not needed for an investigation should be overwritten on a rolling basis.</li>
        <li><strong>Incident footage:</strong> Footage relating to a specific incident — theft, accident, HR matter — can be retained as long as necessary to resolve that matter, including legal proceedings.</li>
        <li><strong>Regulated industries:</strong> Financial services, healthcare, and other regulated sectors may have specific retention requirements that override the general PIPA standard.</li>
      </ul>

      <h2>Working with a Compliant Installation Partner</h2>
      <p>
        A professional security integrator can help Calgary businesses deploy camera systems that are both effective and privacy-compliant. Camera placement recommendations, signage strategy, and footage retention policies should all be part of the conversation — not afterthoughts.
      </p>
      <p>
        Fortified Technologies designs <Link to="/services/video-surveillance" style={{ color: NAVY, fontWeight: 600 }}>video surveillance systems</Link> with Alberta's regulatory environment in mind. If you're planning a new installation or reviewing an existing system's compliance, <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>contact our team</Link> for a consultation.
      </p>
    </BlogPostLayout>
  );
}
