import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function CannabisSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Cannabis Retail Security in Calgary: Meeting AGLC Requirements and Protecting Your Store"
      category="Security"
      date="February 9, 2026"
      author="Fortified Technologies"
      imageUrl="/images/retail.webp"
      imageText="Security camera and access control system at a Calgary cannabis retail store"
      metaDescription="AGLC regulations mandate specific security requirements for Alberta cannabis retailers. Learn what Calgary cannabis stores need for cameras, access control, and alarm monitoring compliance."
    >
      <p>
        Alberta's cannabis retail licensing regime includes some of the most prescriptive security requirements of any commercial sector in the province. The Alberta Gaming, Liquor and Cannabis Commission (AGLC) sets minimum standards for camera coverage, access control, alarm monitoring, and record retention — and failure to meet these standards can result in license suspension or revocation.
      </p>
      <p>
        For Calgary cannabis retailers, meeting the letter of the AGLC requirements isn't enough. The combination of high-value inventory, cash handling, and a regulatory environment that requires detailed documentation makes a well-designed security system one of the most critical operational investments you'll make.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "AGLC requires camera coverage of all points of sale, entry/exit points, cannabis storage areas, and age verification zones.",
            "Video must be retained for a minimum of 30 days and be accessible to AGLC inspectors on request.",
            "Access to cannabis storage must be restricted to licensed staff with individually logged credentials.",
            "Alarm monitoring must be active and connected to a ULC-listed monitoring station.",
            "Camera systems must maintain image quality sufficient for individual identification — resolution standards apply.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>AGLC Camera Requirements</h2>
      <p>
        AGLC requires that camera systems cover all points of sale (capturing both the customer and the transaction), all entry and exit points to the store, cannabis storage and receiving areas, and any area where age verification occurs. Cameras must produce footage of sufficient quality to allow individual identification — a minimum resolution standard that rules out legacy analog systems.
      </p>
      <p>
        The 30-day minimum retention requirement means your storage system must be sized accordingly. For a store with 8–12 cameras recording continuously in high definition, a minimum of 6–8TB of dedicated storage is typically required to meet this retention window — more if cameras are higher resolution.
      </p>

      <h2>Cannabis Storage Access Control</h2>
      <p>
        AGLC requires that cannabis product be stored in a secured area accessible only to licensed retail staff. Electronic access control with individual credentials — not shared PINs or physical keys — creates the audit trail the AGLC expects. Every access event is logged with the credential used and the timestamp, creating a complete chain of custody documentation for inventory purposes.
      </p>
      <p>
        Cloud-managed <Link to="/cloud-access-control-calgary" style={{ color: NAVY, fontWeight: 600 }}>access control systems</Link> allow Calgary cannabis retailers to instantly revoke access when a staff member leaves — without the risk that a departed employee retains a physical key or knows a shared code.
      </p>

      <h2>Alarm Monitoring</h2>
      <p>
        A ULC-listed monitoring station is an AGLC requirement — not optional. The monitoring station must be able to respond to alarm events and contact the licensee and/or police. Remote video monitoring paired with traditional alarm monitoring provides an active response layer: operators verify alarm events via live camera feeds before dispatching, reducing false alarm police calls and improving actual response quality.
      </p>

      <h2>Documentation for AGLC Inspections</h2>
      <p>
        AGLC inspectors may request access to your camera system and access control logs at any time. Cloud-based systems make this straightforward — footage can be exported and access reports generated quickly from any browser. Fortified provides all new cannabis retail clients with a security documentation package that details the system installation, coverage map, and retention policy for AGLC compliance purposes. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss your Calgary cannabis retail security requirements.
      </p>
    </BlogPostLayout>
  );
}
