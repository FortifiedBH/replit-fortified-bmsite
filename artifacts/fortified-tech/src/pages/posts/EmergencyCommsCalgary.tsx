import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function EmergencyCommsCalgary() {
  return (
    <BlogPostLayout
      title="Emergency Communication Systems for Calgary Buildings: Mass Notification and Paging"
      category="Infrastructure"
      date="April 10, 2026"
      author="Fortified Technologies"
      imageUrl="/images/intercom-command-call.webp"
      imageText="Emergency paging and mass notification system installed in a Calgary commercial building"
      metaDescription="When a critical incident occurs, your building needs to communicate clearly and instantly. Here's what Calgary businesses need to know about mass notification and paging systems."
    >
      <p>
        A fire alarm tells people to evacuate. A mass notification system tells them where to go, which exit to use, and what the threat is. In a multi-tenant Calgary office building, a high school, or a large industrial facility, the difference between those two capabilities can be measured in lives.
      </p>
      <p>
        Modern emergency communication systems go far beyond a speaker that sounds an alarm tone. They deliver intelligible, targeted voice messages to specific zones, integrate with fire panels and access control, and can initiate notifications to occupants' phones simultaneously.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Intelligible voice messaging is more effective than alarm tones alone — occupants understand what to do.",
            "Zone-based paging allows targeted messaging to specific building areas without alerting the entire facility.",
            "Integration with fire alarm panels, access control, and lockdown systems creates a unified emergency response.",
            "Alberta building code requires voice evacuation systems in buildings over a certain height and occupancy.",
            "Regular system testing and staff training are as important as the hardware itself.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Voice Evacuation vs. Alarm Tones</h2>
      <p>
        Research consistently shows that occupants respond faster and more appropriately to intelligible voice messages than to alarm tones. A tone tells people something is wrong. A voice message tells people what is wrong and what to do: "Attention. A fire has been reported on the third floor. Please use the stairwells at the north and south ends of the building to evacuate. Do not use the elevators."
      </p>
      <p>
        For buildings with diverse occupant populations — multiple languages, visitors unfamiliar with the facility, or individuals with cognitive or hearing differences — clear voice messaging significantly improves evacuation outcomes. Modern systems support pre-recorded multilingual messages and live microphone overrides for real-time instructions from building staff.
      </p>

      <h2>Zone-Based Paging Architecture</h2>
      <p>
        Not every emergency requires a building-wide alarm. A security incident in one wing, a medical emergency in a specific suite, or a lockdown affecting only the ground floor are better managed through targeted zone messaging. Evacuating an entire 20-storey building because of a localized incident creates its own risks — stairwell congestion, panic, and confusion.
      </p>
      <p>
        A zone-based paging system divides the building into logical communication zones — individual floors, building wings, outdoor areas, parking structures — and allows specific zones to be addressed independently. Security or facilities staff at a central console can select zones and broadcast live or pre-recorded messages without interrupting unaffected areas.
      </p>

      <h2>System Integration</h2>
      <p>
        Emergency communication systems are most effective when they're integrated with other building systems. Integration with a fire alarm panel allows the panel to automatically trigger zone-specific voice evacuation when a detector activates, without requiring manual intervention. Integration with <Link to="/services/access-control" style={{ color: NAVY, fontWeight: 600 }}>access control</Link> allows the system to initiate a lockdown — securing all interior doors — simultaneously with an emergency announcement.
      </p>
      <p>
        Mobile notification integration sends simultaneous push notifications to occupant smartphones, ensuring people who are away from a speaker (in a noisy warehouse, a parking structure, or an outdoor area) receive the alert through a secondary channel.
      </p>

      <h2>Alberta Building Code Requirements</h2>
      <p>
        Alberta's building code requires voice evacuation systems in buildings exceeding certain height and occupancy thresholds — including high-rise office buildings, large assembly occupancies, and care facilities. Meeting this requirement with a compliant, properly designed system requires coordination with the authority having jurisdiction (AHJ) and documentation of the system's alarm intelligibility ratings.
      </p>
      <p>
        Fortified Technologies works with Calgary building owners and managers to design emergency communication systems that meet code, integrate with existing infrastructure, and provide a clear operational response plan for staff. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss your building's requirements.
      </p>
    </BlogPostLayout>
  );
}
