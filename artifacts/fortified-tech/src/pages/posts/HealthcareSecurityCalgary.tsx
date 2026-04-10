import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function HealthcareSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Healthcare Facility Security Systems in Calgary: Protecting Patients, Staff, and Data"
      category="Security"
      date="January 17, 2026"
      author="Fortified Technologies"
      imageUrl="/images/corporate-offices-scaled.webp"
      imageText="Security and access control system installed at a Calgary healthcare facility"
      metaDescription="Healthcare facilities in Calgary face unique security requirements — patient safety, medication security, workplace violence prevention, and PIPA compliance. Here's what an effective system covers."
    >
      <p>
        Healthcare facilities occupy a unique position in the security landscape. Unlike commercial offices or retail environments, a Calgary clinic, hospital, or long-term care facility must balance genuine open access — patients and families should never feel like they're entering a secured facility — with stringent protection of medications, medical records, staff safety, and vulnerable populations.
      </p>
      <p>
        Getting this balance right requires a security design that's purpose-built for healthcare, not adapted from a generic commercial template.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Access control at medication rooms, dispensaries, and server rooms is a regulatory requirement in most healthcare settings.",
            "Workplace violence is the most common safety incident in Canadian healthcare — camera coverage and duress systems directly address this risk.",
            "Patient elopement (unauthorized departure) is mitigated through door contact sensors integrated with nurse station alerts.",
            "Video surveillance must comply with Alberta's PIPA and PHIA — patient areas require specific placement and retention policies.",
            "Visitor management systems replace paper logs and provide real-time visibility into who is in the facility.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Access Control in Healthcare: Beyond the Front Desk</h2>
      <p>
        Medication rooms, pharmacy dispensaries, sterile storage areas, and server rooms containing patient data all require controlled access — and that access must be logged, timestamped, and tied to individual credentials. In Alberta, pharmacy regulations and health information legislation mandate that access to controlled substances and health record systems be restricted to authorized personnel, with audit trails maintained.
      </p>
      <p>
        Cloud-managed access control lets Calgary healthcare administrators instantly revoke access when a staff member leaves — without needing to rekey locks or collect physical keys. Role-based access groups ensure that a lab technician's credentials open lab areas but not the pharmacy, and that visiting physicians have access to consultation rooms but not the server room.
      </p>

      <h2>Workplace Violence Prevention</h2>
      <p>
        Statistics Canada data consistently shows healthcare workers experience workplace violence at rates significantly higher than the general workforce. Calgary emergency departments, mental health facilities, and long-term care settings are particularly affected. Security technology can't eliminate this risk, but it can mitigate it and improve response time when incidents occur.
      </p>
      <p>
        Key technologies include: duress buttons at nursing stations and reception desks that silently alert security personnel; camera coverage of waiting areas and triage zones for real-time monitoring; and access control that allows staff to lock down specific areas quickly during an incident without needing to physically secure doors.
      </p>

      <h2>Patient Elopement and Wandering Prevention</h2>
      <p>
        In memory care and geriatric facilities, patient elopement — where a resident leaves the facility without authorization — is a serious safety concern. Door contact sensors and access-controlled exits that require a keypad code or staff credential to open can prevent unescorted departures. Integration with nurse call systems ensures staff receive an immediate alert when a controlled exit door is activated.
      </p>

      <h2>Visitor Management</h2>
      <p>
        Healthcare facilities receive a high volume of visitors — family members, vendors, contractors, and external care providers. A <Link to="/visitor-management-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>digital visitor management system</Link> replaces paper sign-in sheets with a searchable, photographed record that can identify who is in the facility at any time. For facilities with visiting restrictions — active infection control measures, protected patient lists — the system can enforce these policies at check-in.
      </p>

      <h2>Compliance with Alberta Privacy Legislation</h2>
      <p>
        Camera placement in healthcare settings must be carefully planned to comply with PIPA (Personal Information Protection Act) and PHIA (Health Information Act). Patient treatment areas, examination rooms, and washrooms are off-limits for cameras. Public corridors, waiting areas, parking lots, and access-controlled entry points are appropriate. Signage requirements must be met, and footage retention periods documented and enforced.
      </p>
      <p>
        <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact Fortified Technologies</Link> to discuss a healthcare security assessment for your Calgary facility. We design systems that meet regulatory requirements without compromising the patient experience.
      </p>
    </BlogPostLayout>
  );
}
