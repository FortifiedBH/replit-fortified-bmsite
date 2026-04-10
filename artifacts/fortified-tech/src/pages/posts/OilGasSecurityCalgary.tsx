import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function OilGasSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Oil and Gas Facility Security in Calgary: Remote Sites, Corporate Offices, and Critical Infrastructure"
      category="Security"
      date="February 23, 2026"
      author="Fortified Technologies"
      imageUrl="/images/engineers-working.webp"
      imageText="Security technology installed at a Calgary oil and gas corporate facility"
      metaDescription="Calgary's energy sector has unique security requirements — from corporate headquarters to remote field sites. Learn how access control, cameras, and LTE connectivity protect oil and gas operations."
    >
      <p>
        Calgary's identity as Canada's energy capital means a significant portion of the city's commercial real estate — from downtown towers to southeast industrial campuses — serves the oil and gas sector. Energy companies face security requirements that span a wide range: corporate offices with sensitive data and executive access, industrial shops with expensive equipment and environmental compliance obligations, and remote field sites with no permanent infrastructure and significant theft risk.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Calgary energy offices require stringent access control for server rooms, executive areas, and data centres.",
            "Industrial shop and yard security must account for heavy equipment, chemical storage, and 24/7 operations.",
            "Remote field sites benefit from solar-powered cameras and LTE connectivity for off-grid monitoring.",
            "Hazardous location (HazLoc) rated cameras are required in certain areas where flammable atmospheres exist.",
            "Security integration with building management and emergency shutdown systems is common in large energy facilities.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Corporate Office Security for Calgary Energy Companies</h2>
      <p>
        Energy sector offices in Calgary handle commercially sensitive data — reserves estimates, acquisition plans, project financials — that require stringent access control to server rooms, executive floors, and boardrooms. Cloud-managed access control with detailed audit logging satisfies both internal governance requirements and, for publicly traded companies, disclosure obligations around data protection.
      </p>
      <p>
        Visitor management is also a particular concern in energy company head offices where corporate intelligence gathering is a realistic threat. A <Link to="/visitor-management-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>digital visitor management system</Link> with photo capture, host notification, and automatic visitor log retention provides a documented record of every individual who accesses the facility.
      </p>

      <h2>Industrial Shop and Yard Security</h2>
      <p>
        Calgary energy companies operating industrial shops and laydown yards face the same theft risks as any industrial operation — equipment, materials, and tools are high-value targets — compounded by around-the-clock operations that create complex access schedules and shift-based access requirements. Camera coverage of yard perimeters, equipment storage areas, and shop access points, combined with remote monitoring for after-hours incidents, provides the baseline protection most operations require.
      </p>

      <h2>Remote and Field Site Security</h2>
      <p>
        Wellsites, pump stations, and remote facilities present unique security challenges. There's no fixed infrastructure, no internet connection, and often no staff on-site during off-hours. Solar-powered camera systems with <Link to="/lte-backup-solutions-calgary" style={{ color: NAVY, fontWeight: 600 }}>LTE cellular connectivity</Link> are the practical solution — they operate independent of grid power and transmit footage via cellular network. Perimeter detection triggers remote monitoring response when someone accesses the site.
      </p>

      <h2>Hazardous Location Equipment</h2>
      <p>
        Certain areas of energy facilities — areas where flammable gas or vapour may be present — require cameras and other electronic equipment rated for hazardous locations (HazLoc/Ex-rated). Specifying standard commercial cameras in these areas creates both safety and insurance compliance risks. Fortified sources and installs HazLoc-rated equipment where required and documents the installation for facility records. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss your energy facility's security requirements.
      </p>
    </BlogPostLayout>
  );
}
