import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function HotelSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Hotel and Hospitality Security Systems in Calgary: Guest Safety and Property Protection"
      category="Security"
      date="January 31, 2026"
      author="Fortified Technologies"
      imageUrl="/images/intercom-guest-main.webp"
      imageText="Video intercom and access control system at a Calgary hotel property"
      metaDescription="Calgary hotels balance guest privacy with property protection. Learn how IP cameras, access control, video intercoms, and parking security work together in hospitality environments."
    >
      <p>
        Hotels and hospitality properties in Calgary face a security challenge that most commercial buildings don't: they're intentionally open to the public around the clock. Guests expect to feel welcome and private — not watched. Yet the property must be protected from theft, vandalism, unauthorized access, and the liability that follows an incident involving a guest.
      </p>
      <p>
        Effective hospitality security is invisible when it's working correctly. Here's what a well-designed system looks like.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Camera coverage in public areas (lobby, corridors, parking) should be thorough — never in private areas (rooms, washrooms).",
            "Floor-level elevator access control restricts guests and non-guests to their authorized floors only.",
            "Back-of-house access control prevents unauthorized entry to kitchens, storage, and staff areas.",
            "Parking lot security is a significant guest concern — well-lit, well-covered lots reduce theft and liability.",
            "Incident documentation via camera footage is critical for insurance claims and guest dispute resolution.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Camera Coverage: What's Appropriate and Where</h2>
      <p>
        The lobby, main corridors, elevators, stairwells, fitness centres, pool areas, parking lots, and exterior perimeter are all appropriate locations for camera coverage in a Calgary hotel. These are common areas where both staff and guests have a reasonable expectation of being observed in a public space.
      </p>
      <p>
        Guest rooms, washrooms, and changing areas are never appropriate. Corridors outside guest room doors require careful placement — cameras at the ends of corridors covering door number panels are standard practice, but cameras positioned to view individual door areas directly raise privacy concerns and should be discussed with legal counsel.
      </p>

      <h2>Elevator and Floor Access Control</h2>
      <p>
        For multi-storey Calgary hotel properties, elevator access control restricts non-guests from accessing upper floors. A guest presents their room key to a reader at the elevator panel and can only select floors they're authorized for — their room floor plus common floor levels. This prevents non-guests, including individuals who follow guests into the lobby, from freely moving through guest room floors.
      </p>
      <p>
        This integration with the existing room key system (typically RFID card-based) is standard in most modern hotel property management systems and can often be integrated with a guest's room credential rather than requiring separate hardware.
      </p>

      <h2>Back-of-House Access Control</h2>
      <p>
        Kitchen areas, linen storage, back corridors, and cash handling areas should be restricted to staff only. Electronic access control on back-of-house doors — using individual staff credentials rather than shared codes — creates an accountability trail and prevents unauthorized individuals from accessing areas where theft is most likely to occur. Staff credentials can be configured to expire automatically at the end of their employment or shift.
      </p>

      <h2>Parking Lot Security</h2>
      <p>
        Hotel parking is a significant liability exposure. Guest vehicle theft or break-ins damage the property's reputation and can result in legal action. <Link to="/parking-lot-security-calgary" style={{ color: NAVY, fontWeight: 600 }}>Parking lot security</Link> for Calgary hotels should include LPR cameras at entry and exit points, adequate IR-illuminated coverage throughout the lot, and active monitoring for after-hours incidents. Guests who know the lot is actively monitored feel safer — and that perception directly affects reviews and repeat bookings.
      </p>

      <h2>Incident Documentation</h2>
      <p>
        Hotels deal with a disproportionate number of liability claims — guest injuries, disputes over property damage, accusations against staff. Camera footage that clearly documents what occurred in public areas is the most effective tool for resolving these situations quickly. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact Fortified Technologies</Link> to design a security system for your Calgary hospitality property.
      </p>
    </BlogPostLayout>
  );
}
