import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function CondoSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Condominium Security Systems in Calgary: Protecting Multi-Unit Residential Buildings"
      category="Security"
      date="February 4, 2026"
      author="Fortified Technologies"
      imageUrl="/images/access-control-lock.webp"
      imageText="Access control and intercom system at a Calgary condominium building"
      metaDescription="Calgary condo boards are responsible for building security that protects all residents. Learn how access control, video intercoms, and camera systems work in multi-unit residential buildings."
    >
      <p>
        Condominium security sits at the intersection of private property, shared responsibility, and individual privacy. Calgary condo boards are responsible for deploying and maintaining security systems that protect all residents — not just the common areas — while respecting the privacy rights of those same residents. Getting this balance right requires a system designed specifically for multi-unit residential environments.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Video intercom systems at main entry points allow residents to screen visitors before granting access.",
            "Fob or mobile credential access control creates a log of every common-area door event — useful for incident investigation.",
            "Camera coverage in parkades, amenity rooms, and lobbies is appropriate; individual unit floor corridors require careful legal consideration.",
            "Package room access control addresses the growing problem of parcel theft in Calgary condo buildings.",
            "Condo boards have specific obligations under Alberta's PIPA when deploying surveillance systems.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Video Intercom: The Foundation of Condo Entry Security</h2>
      <p>
        The most impactful security upgrade for most Calgary condo buildings is a modern video intercom system at main and secondary entry points. A cloud-managed HD intercom allows residents to see and speak with visitors on their smartphone from anywhere — and unlock the door remotely for authorized guests. This eliminates the practice of residents buzzing in anyone who calls, which is the most common way unauthorized individuals access residential buildings.
      </p>
      <p>
        <Link to="/commercial-intercom-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>Modern intercom systems</Link> also support package delivery — a delivery driver can ring the unit, the resident can view the live feed and unlock the lobby or parcel room without needing to be home. This reduces both missed deliveries and parcel theft significantly.
      </p>

      <h2>Access Control for Common Areas</h2>
      <p>
        Fob or mobile credential access control on parkade doors, amenity room entries (gym, party room, rooftop), and secondary building exits creates a complete log of common area access events. When a bicycle is stolen from the parkade, the board can pull a report of every credential used at that entrance in the relevant time window — dramatically narrowing the investigation.
      </p>
      <p>
        Access control credentials can be deactivated instantly when a resident sells their unit or a renter's lease ends — without the cost and disruption of rekeying locks across the building. For large Calgary buildings with multiple suite turnovers per month, this administrative efficiency is significant.
      </p>

      <h2>Camera Placement in Residential Buildings</h2>
      <p>
        Lobbies, main entry points, parkades, amenity spaces, and mail/package areas are all appropriate locations for camera coverage in a Calgary condo building. Individual floor corridors require more careful consideration — cameras at stairwell and elevator landings are standard, but cameras that monitor individual unit doorways are generally considered inappropriate under Alberta's PIPA unless specific circumstances justify it.
      </p>
      <p>
        The condo board should document its camera placement rationale, retention period policy, and access policy for footage as part of a written privacy management program — a requirement under PIPA for organizations that collect personal information, which includes video surveillance.
      </p>

      <h2>Working with Condo Boards and Property Managers</h2>
      <p>
        Fortified Technologies works with Calgary condo boards and property management companies to design, install, and maintain building security systems. We provide the documentation boards need for their annual general meetings, insurance renewals, and PIPA compliance obligations. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to schedule a building security review.
      </p>
    </BlogPostLayout>
  );
}
