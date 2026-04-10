import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function SchoolSecurityCalgary() {
  return (
    <BlogPostLayout
      title="School Security Systems in Calgary: Access Control, Cameras, and Safe Learning Environments"
      category="Security"
      date="January 22, 2026"
      author="Fortified Technologies"
      imageUrl="/images/bathroom-vape-sensor.webp"
      imageText="Security and vape detection systems installed in a Calgary school"
      metaDescription="Calgary schools need security that protects students without creating a fortress environment. Learn how access control, cameras, vape detection, and visitor management work together."
    >
      <p>
        School security in Calgary requires a careful balance that few other environments demand: protecting students and staff from genuine threats while maintaining an environment that feels safe and welcoming, not institutional or intimidating. The right security design achieves both — and it's built around a clear understanding of the actual risk profile of each school.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Vestibule access control — where visitors must be visually verified before entering — is the most effective deterrent for unauthorized entry.",
            "IP cameras at exterior perimeters, parking lots, and common areas create visibility without monitoring classrooms.",
            "Vape detection sensors in washrooms address one of the most common discipline and health issues in Calgary secondary schools.",
            "Visitor management systems replace paper sign-in and create a real-time occupancy record for emergency situations.",
            "Lockdown-capable access control allows staff to secure all exterior doors simultaneously from a central console.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Controlled Entry: The Most Important Layer</h2>
      <p>
        The single most effective security measure for any Calgary school is controlled entry — ensuring that anyone who enters the building during school hours must be visually verified and admitted intentionally by staff. This typically involves a secure vestibule at the main entrance: visitors ring a doorbell with video, staff verify their identity on a monitor, and can admit them to a second door that leads to reception. All other exterior doors are access-controlled from the outside and equipped with panic hardware on the inside.
      </p>
      <p>
        This doesn't mean cameras everywhere or security guards at every door. It means thoughtful physical design combined with appropriate technology — and it dramatically reduces the risk of unauthorized individuals accessing the school without creating an environment that feels like a prison.
      </p>

      <h2>Camera Coverage in School Environments</h2>
      <p>
        Camera placement in Calgary schools should focus on the perimeter, parking areas, main corridors, and exterior doors — not classrooms or private spaces. This provides accountability for incidents on school property without creating an inappropriate surveillance environment for students. Camera footage is invaluable for investigating bullying incidents, vandalism, theft, and after-hours property damage.
      </p>
      <p>
        High-resolution cameras at bus loading zones and parking lots protect both students and staff vehicles during arrival and dismissal — the highest-traffic and highest-risk periods of the school day.
      </p>

      <h2>Vape Detection in School Washrooms</h2>
      <p>
        Vaping in school washrooms is a persistent issue across Calgary's secondary schools. <Link to="/vape-detection-calgary-schools-workplaces" style={{ color: NAVY, fontWeight: 600 }}>Air quality sensors purpose-built for vape detection</Link> can identify vaping activity in enclosed spaces without cameras — protecting student privacy while giving administrators actionable alerts. Sensors can be configured to notify specific staff members or integrate with the school's communication system.
      </p>

      <h2>Lockdown Capability</h2>
      <p>
        Modern access control platforms allow designated staff to initiate a facility-wide lockdown from a smartphone or central console — securing all exterior access-controlled doors simultaneously without requiring anyone to physically check each door. This is a significant improvement over manual lockdown procedures that depend on staff reaching and manually locking multiple doors under stress.
      </p>
      <p>
        Integration with <Link to="/emergency-communication-systems-calgary" style={{ color: NAVY, fontWeight: 600 }}>emergency communication and paging systems</Link> allows staff to broadcast targeted instructions to specific zones simultaneously with initiating a lockdown.
      </p>

      <h2>After-Hours Security</h2>
      <p>
        Calgary school properties are frequent targets for vandalism and break-ins after hours, particularly on evenings and weekends. Remote video monitoring with perimeter detection provides active deterrence during these periods — and camera footage of any incidents supports police investigations and insurance claims. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Talk to Fortified Technologies</Link> about a school security assessment.
      </p>
    </BlogPostLayout>
  );
}
