import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function ApartmentSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Apartment Building Security in Calgary: Protecting Residents and Reducing Landlord Liability"
      category="Security"
      date="March 9, 2026"
      author="Fortified Technologies"
      imageUrl="/images/intercom-guest-main.webp"
      imageText="Access control and intercom system at a Calgary apartment building"
      metaDescription="Calgary apartment landlords and property managers face growing security expectations from residents. Learn how access control, intercom, and cameras protect multi-residential buildings."
    >
      <p>
        Calgary's rental housing market is increasingly competitive, and security has become one of the top factors prospective tenants evaluate when choosing a building. A well-secured apartment building isn't just a liability protection measure — it's a retention and leasing tool. Residents who feel safe in their building stay longer and are more likely to recommend the property to others.
      </p>
      <p>
        For Calgary landlords and property managers, investing in building security technology addresses both the resident experience and the very real risk exposure that comes with operating a multi-residential property.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Video intercom with smartphone integration is the most impactful single upgrade for Calgary apartment security.",
            "Fob or mobile credential access control on parkades, laundry rooms, and amenity spaces reduces break-ins significantly.",
            "Parcel room access control and cameras address one of the most common resident complaints in urban Calgary buildings.",
            "Exterior lighting combined with cameras creates a deterrent effect that reduces incidents before they occur.",
            "Access logs help landlords respond to resident complaints with factual event records rather than guesswork.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Video Intercom: The Most Common Upgrade Request</h2>
      <p>
        The most frequent security request from Calgary apartment residents is a functional video intercom that allows them to screen visitors before granting access. Many older Calgary apartment buildings still use audio-only intercoms — or worse, fob-only systems that allow anyone to follow a resident in. Upgrading to a cloud-managed video intercom with smartphone app integration is the highest-impact single security improvement for most buildings.
      </p>
      <p>
        <Link to="/commercial-intercom-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>Modern video intercoms</Link> allow residents to see and speak with visitors on their phone from anywhere, unlock the front door remotely for authorized guests, and receive a timestamped photo log of every visitor who was buzzed in — all without any additional hardware in the unit.
      </p>

      <h2>Common Area Access Control</h2>
      <p>
        Parkades, laundry rooms, fitness centres, rooftop patios, and storage areas are all locations where non-resident access leads to theft, vandalism, and safety incidents. Electronic fob or mobile credential access control on these areas means only current residents and authorized personnel can enter — and every access event is logged. When a bicycle is stolen from the parkade, the landlord has a complete access record to provide to police.
      </p>

      <h2>Parcel Room Security</h2>
      <p>
        Package theft from apartment lobbies and mailrooms is one of the fastest-growing property crime categories in Calgary's urban neighbourhoods. A dedicated parcel room with access-controlled entry, camera coverage, and a notification system (alerting residents when their package arrives) solves this problem practically and provides a tangible amenity that prospective residents notice during tours.
      </p>

      <h2>Liability and Insurance Benefits</h2>
      <p>
        Landlords who can demonstrate a documented, maintained security system — camera coverage of common areas, access-controlled entries, and active monitoring — are in a significantly stronger position when dealing with insurance claims and legal disputes. Calgary apartment insurance premiums often reflect the security posture of the building, and documented systems qualify for premium reductions. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact Fortified Technologies</Link> for a building security assessment.
      </p>
    </BlogPostLayout>
  );
}
