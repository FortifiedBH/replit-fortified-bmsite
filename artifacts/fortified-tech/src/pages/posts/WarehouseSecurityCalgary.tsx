import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function WarehouseSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Warehouse and Distribution Centre Security in Calgary: Protecting Inventory and Operations"
      category="Security"
      date="February 13, 2026"
      author="Fortified Technologies"
      imageUrl="/images/lte-install.webp"
      imageText="Security camera and access control system at a Calgary warehouse and distribution facility"
      metaDescription="Calgary warehouses face theft, safety, and liability risks across large, complex spaces. Learn how cameras, access control, and remote monitoring protect warehouse operations."
    >
      <p>
        Calgary's southeast industrial area is home to hundreds of warehouse and distribution facilities serving Western Canada. These operations face a specific set of security challenges: large footprints with multiple access points, high-value inventory concentrated in accessible rack systems, around-the-clock operations with staff working in relative isolation, and receiving docks that represent a significant vulnerability.
      </p>
      <p>
        A security system for a Calgary warehouse needs to address all of these challenges — and do so in an environment that involves forklifts, harsh lighting conditions, and extreme temperature ranges.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Receiving dock cameras with time-stamped recording create an irrefutable record of every shipment arrival.",
            "Access control on dock doors and interior zones restricts staff to their operational areas and logs every event.",
            "Long-range PTZ cameras can cover large open floor areas more cost-effectively than multiple fixed cameras.",
            "After-hours perimeter monitoring catches break-ins at the earliest possible moment — before significant loss occurs.",
            "Camera placement must account for racking obstructions and lighting inconsistencies typical of warehouse environments.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Receiving Dock Security</h2>
      <p>
        The receiving dock is one of the highest-risk areas in any Calgary warehouse. This is where shipments arrive, where inventory discrepancies most commonly occur, and where both external theft and internal shrink most frequently take place. Camera coverage that captures the dock door, the receiving area, and the movement of goods from truck to inventory should be a baseline requirement — not an afterthought.
      </p>
      <p>
        Camera footage synchronized with your warehouse management system's receiving logs creates a complete chain of custody for every shipment. When a client claims a shipment was short or damaged on arrival, you have video evidence of what was actually received and how it was handled.
      </p>

      <h2>Interior Zoning with Access Control</h2>
      <p>
        For warehouses with high-value product categories — electronics, pharmaceuticals, bonded goods — restricting picker and general floor staff from specific storage zones prevents opportunistic theft. Electronic access control on zone entrances, combined with individual staff credentials, creates a log of who accessed each zone and when. Paired with camera coverage of the same areas, this creates a complete investigation dataset when discrepancies occur.
      </p>

      <h2>Camera Coverage for Large Floor Spaces</h2>
      <p>
        Standard fixed cameras struggle to provide useful coverage in a large open warehouse floor — too many cameras are needed, and racking obstructs coverage. Long-range PTZ (pan-tilt-zoom) cameras mounted at height can sweep large floor areas and be positioned to zoom into specific zones on command. AI analytics applied to these cameras can detect unusual activity patterns — someone in a zone outside their work area, vehicles moving in unexpected directions — and trigger alerts.
      </p>

      <h2>After-Hours Perimeter Security</h2>
      <p>
        Most Calgary warehouse break-ins occur between 10 p.m. and 4 a.m., when the facility is empty and response times are slowest. <Link to="/remote-video-monitoring-calgary" style={{ color: NAVY, fontWeight: 600 }}>Remote video monitoring</Link> with perimeter motion detection provides an active response layer during these hours. Motion triggers a live operator review within seconds — if a genuine threat is confirmed, police are dispatched with live video context and a verbal warning is broadcast on-site. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact Fortified Technologies</Link> to discuss warehouse security for your Calgary facility.
      </p>
    </BlogPostLayout>
  );
}
