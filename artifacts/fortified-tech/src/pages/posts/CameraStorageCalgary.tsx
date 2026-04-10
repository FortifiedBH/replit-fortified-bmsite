import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function CameraStorageCalgary() {
  return (
    <BlogPostLayout
      title="Security Camera Storage in Calgary: On-Site NVR, Cloud, or Hybrid?"
      category="Infrastructure"
      date="April 10, 2026"
      author="Fortified Technologies"
      imageUrl="/images/corporate-offices-scaled.webp"
      imageText="Network video recorder and storage infrastructure for a Calgary security camera system"
      metaDescription="How you store security footage matters as much as how you capture it. Compare on-site NVR, cloud, and hybrid storage for Calgary commercial camera systems."
    >
      <p>
        A security camera system is only as valuable as the footage you can retrieve when you need it. Camera quality, coverage, and analytics all matter — but if your storage system fails, is stolen, or can't be searched efficiently, the entire investment is compromised. Yet storage is often the least-discussed element of a Calgary camera system deployment.
      </p>
      <p>
        This article compares the three primary storage architectures — on-site NVR, cloud, and hybrid — so Calgary businesses can make an informed decision.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "On-site NVR offers low ongoing cost but is vulnerable to physical theft, fire, and hardware failure.",
            "Cloud storage provides off-site redundancy and remote access but requires reliable high-bandwidth internet.",
            "Hybrid storage writes to both local and cloud simultaneously — the most resilient architecture for most Calgary businesses.",
            "Retention period (how many days of footage you keep) must be specified based on your use case and any legal requirements.",
            "Storage calculations must account for camera resolution, frame rate, compression codec, and motion vs. continuous recording.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>On-Site NVR Storage</h2>
      <p>
        A Network Video Recorder (NVR) is a dedicated device that stores footage from IP cameras on local hard drives. It provides fast local playback, doesn't require internet bandwidth for recording, and has no ongoing subscription cost beyond hardware maintenance.
      </p>
      <p>
        The vulnerability is physical. An NVR can be stolen alongside other equipment in a break-in — taking the evidence of the break-in with it. It can be damaged in a fire, flood, or power surge. Hard drives fail. For Calgary businesses where these risks are manageable and the primary use case is internal review and compliance, on-site NVR is a cost-effective primary storage solution — but it should be paired with some form of off-site backup for critical footage.
      </p>

      <h2>Cloud Storage</h2>
      <p>
        Cloud storage writes camera footage to off-site servers — typically via a cloud VMS (Video Management System) platform. Access to footage is available from any web browser or mobile app, meaning a manager reviewing an incident doesn't need to be physically at the NVR. Footage is automatically protected against local physical threats.
      </p>
      <p>
        The constraint is bandwidth. A 4K camera recording continuously at high quality can generate 15–30 Mbps of data. Uploading continuous full-resolution footage from a 20-camera system to the cloud would require several hundred Mbps of dedicated upload capacity — far beyond what most Calgary business internet connections provide. Cloud-only systems typically use motion-triggered recording and variable bitrate compression to manage bandwidth, which reduces storage quality and continuity compared to local recording.
      </p>

      <h2>Hybrid Storage: The Best of Both</h2>
      <p>
        Hybrid storage uses a local NVR for full-resolution continuous recording (or high-frame-rate motion recording) while simultaneously uploading a compressed stream to cloud storage for off-site backup and remote access. The cloud copy serves as the resilience layer — it can't be stolen in a break-in, it's accessible remotely, and it provides a backup in case of local hardware failure.
      </p>
      <p>
        For most Calgary commercial applications — retail, office, industrial — a hybrid architecture balances local performance and storage economics with the resilience benefits of cloud backup. It also allows remote investigation of incidents without requiring physical access to the NVR.
      </p>

      <h2>Calculating Storage Requirements</h2>
      <p>
        Storage sizing depends on four variables: camera resolution and frame rate, compression codec (H.264, H.265, or H.265+), recording mode (continuous, motion-triggered, or scheduled), and retention period. H.265 compression cuts storage requirements roughly in half versus H.264 at equivalent quality — specifying it across all cameras significantly reduces both NVR and cloud storage costs.
      </p>
      <p>
        For Calgary businesses in regulated industries, retention periods may be mandated: cannabis retailers typically require 30–90 days, some financial services applications require 90+ days, and insurance policies may specify minimums. Fortified engineers calculate exact storage requirements for every deployment and size the NVR and cloud subscription accordingly.
      </p>

      <h2>What to Ask Your Integrator</h2>
      <p>
        Before any camera system installation, confirm: What is the total storage capacity of the NVR, and how was that calculated? What happens when storage is full — does the system overwrite oldest footage automatically? Is cloud storage included, optional, or unavailable with this system? Who owns the footage data, and where are cloud servers located?
      </p>
      <p>
        <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact Fortified Technologies</Link> to discuss storage architecture for your Calgary security camera system. Getting this right from the start avoids costly and disruptive upgrades later.
      </p>
    </BlogPostLayout>
  );
}
