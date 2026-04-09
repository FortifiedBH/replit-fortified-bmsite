import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function VapeDetectionCalgary() {
  return (
    <BlogPostLayout
      title="Vape Detection Sensors for Calgary Schools and Workplaces"
      category="Security"
      date="April 9, 2026"
      author="Fortified Technologies"
      imageUrl="/images/bathroom-vape-sensor.webp"
      imageText="Air quality and vape detection sensor installed in a commercial washroom"
      metaDescription="Calgary schools and businesses are installing vape detection sensors in washrooms and common areas. Learn how the technology works, what it detects, and what to consider before deploying."
    >
      <p>
        Vaping in school washrooms and workplace facilities has become a persistent problem for administrators and facility managers across Calgary. Unlike cigarette smoke, vaping produces no visible cloud in many cases and very little odour — making it nearly impossible to detect without being present in the room. That's where vape detection technology comes in.
      </p>
      <p>
        Air quality sensors with vape detection capability have been deployed in Calgary schools, post-secondary institutions, office buildings, and industrial facilities to enforce clean air policies in spaces where cameras cannot be installed. This guide explains how the technology works, what it can and can't detect, and what organizations should consider before deploying it.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Vape detection sensors work by identifying the chemical compounds released during vaping — not by capturing images.",
            "Sensors can be installed in washrooms, locker rooms, and stairwells where cameras are prohibited.",
            "Alerts are sent via SMS, email, or mobile app — enabling real-time staff response without constant monitoring.",
            "The same sensors that detect vaping also monitor CO2, temperature, humidity, and noise levels.",
            "Alberta's WorkSafe regulations require employers to maintain safe air quality — sensors provide documentation of compliance.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>How Vape Detection Sensors Work</h2>
      <p>
        Vape detection sensors don't rely on cameras or audio recording. Instead, they analyze the air itself — continuously sampling for chemical signatures associated with vaping and smoking. When vaping occurs, e-cigarettes release glycol compounds, nicotine particles, and flavoring chemicals that standard air quality sensors can identify.
      </p>
      <p>
        When the sensor detects these compounds above a defined threshold, it triggers an alert. Depending on configuration, that alert can go to a security guard's radio, a facility manager's email, or a school administrator's mobile app — enabling a real-time response without requiring staff to physically patrol washrooms at regular intervals.
      </p>

      <h2>What Vape Sensors Can Detect</h2>
      <p>
        Modern air quality sensors used for vape detection typically monitor multiple environmental conditions simultaneously:
      </p>
      <ul>
        <li><strong>Vaping activity:</strong> Detection of chemical compounds associated with e-cigarettes and vape pens.</li>
        <li><strong>Cigarette smoke:</strong> Particulate matter and CO levels associated with traditional cigarettes.</li>
        <li><strong>CO2 levels:</strong> Elevated CO2 can indicate poor ventilation or unusually high occupancy — a useful signal for both health and safety.</li>
        <li><strong>Temperature and humidity:</strong> Environmental conditions relevant to HVAC performance and occupant comfort.</li>
        <li><strong>Noise levels:</strong> Some sensors include acoustic monitoring and can alert on unusual noise events — useful in school locker rooms or washrooms where altercations sometimes occur.</li>
        <li><strong>VOCs (Volatile Organic Compounds):</strong> A broad category that includes many chemical vapors from cleaning products, adhesives, and industrial processes.</li>
      </ul>
      <p>
        This multi-sensor capability means organizations aren't just installing a vape detector — they're deploying an environmental monitoring platform that supports broader health and safety goals.
      </p>

      <h2>Privacy Considerations for Calgary Organizations</h2>
      <p>
        A common concern when deploying air quality sensors in washrooms is privacy. It's worth being clear: these sensors monitor air chemistry, not audio or video. They cannot identify individuals, record conversations, or capture images. They detect that vaping occurred in a space — not who was responsible.
      </p>
      <p>
        Under Alberta's Personal Information Protection Act (PIPA), air quality monitoring in shared facilities is generally permissible when employees or students are informed of the monitoring. Most organizations handle this through updated facility use policies and clear signage — the same approach used for CCTV in common areas.
      </p>
      <p>
        Schools deploying these systems in Calgary typically involve their legal counsel and parent advisory councils in the decision, and communicate the deployment as part of a broader safe schools initiative rather than a surveillance program.
      </p>

      <h2>Typical Deployment Locations</h2>
      <p>
        The most effective vape detection deployments combine multiple sensor locations for coverage across the facility:
      </p>
      <ul>
        <li><strong>Washrooms:</strong> The most common vaping location in schools and offices — and spaces where cameras cannot be deployed.</li>
        <li><strong>Stairwells:</strong> Often overlooked but commonly used for vaping due to limited foot traffic and the perception of low visibility.</li>
        <li><strong>Locker rooms and change areas:</strong> Schools and recreation facilities often find these to be problem areas.</li>
        <li><strong>Break rooms and common areas:</strong> In workplaces where vaping policy applies to all interior spaces.</li>
        <li><strong>Parking structures:</strong> Semi-enclosed areas attached to buildings where outdoor vaping restrictions may apply under facility policy.</li>
      </ul>

      <h2>Integration with Existing Security Systems</h2>
      <p>
        Air quality and vape detection sensors can be integrated with existing security platforms. When a vape event is detected, the system can automatically pull up the nearest camera feed — giving security staff a visual of who was in the vicinity of the sensor at the time of the alert. This pairing of air quality data with video context creates significantly stronger evidence for policy enforcement.
      </p>
      <p>
        Fortified Technologies deploys <Link to="/services/air-quality-monitoring" style={{ color: NAVY, fontWeight: 600 }}>air quality monitoring solutions</Link> across Calgary schools, post-secondary institutions, office buildings, and industrial facilities. Contact us to discuss the right deployment strategy for your facility.
      </p>
    </BlogPostLayout>
  );
}
