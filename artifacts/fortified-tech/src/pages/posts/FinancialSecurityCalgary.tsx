import { BlogPostLayout } from "@/components/BlogPostLayout";
import { Link } from "react-router-dom";

const NAVY = "rgb(0,31,62)";
const VOLT = "#E0F479";
const STEEL = "rgb(244,245,241)";

export default function FinancialSecurityCalgary() {
  return (
    <BlogPostLayout
      title="Security Systems for Calgary Financial Institutions: Banks, Credit Unions, and Wealth Management"
      category="Security"
      date="March 13, 2026"
      author="Fortified Technologies"
      imageUrl="/images/leadership.webp"
      imageText="Security and surveillance system at a Calgary financial institution"
      metaDescription="Calgary banks, credit unions, and financial advisors face strict regulatory security requirements. Learn what physical security systems financial institutions need to meet compliance and protect clients."
    >
      <p>
        Financial institutions in Calgary operate under some of the most stringent physical security requirements of any commercial sector — requirements driven by federal regulation, provincial licensing, and insurance mandates that specify minimum standards for camera coverage, access control, alarm monitoring, and record retention. For community credit unions, independent wealth management firms, and bank branches, meeting these requirements while maintaining a welcoming client environment requires careful security design.
      </p>

      <div className="my-8 p-6 rounded-lg" style={{ background: STEEL, borderLeft: `4px solid ${VOLT}` }}>
        <h3 className="font-display uppercase text-sm font-bold mb-4" style={{ color: NAVY }}>Key Takeaways</h3>
        <ul className="flex flex-col gap-2 font-sans text-sm" style={{ color: "rgba(0,0,0,0.70)" }}>
          {[
            "Camera coverage at teller stations must capture both the teller and client sides of every transaction.",
            "Vault and cash handling area access must be restricted with individually logged credentials — not shared codes.",
            "ATM camera coverage typically requires a dedicated fisheye or wide-angle unit capturing the card insert and user face.",
            "Video retention for financial institutions is often 90+ days — storage must be sized accordingly.",
            "Duress systems (silent panic buttons) at teller and adviser desks are a standard requirement in most financial settings.",
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: VOLT }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Transaction Area Camera Coverage</h2>
      <p>
        Every teller station and client-facing adviser desk requires camera coverage that captures both the transaction area and the individual involved — at a resolution sufficient for individual identification in legal proceedings. For cash-handling positions, cameras positioned to view both sides of the counter simultaneously provide the most complete transaction record.
      </p>
      <p>
        ATM coverage is a separate specification: a dedicated camera capturing the card reader and the user's face is required, with sufficient resolution to produce usable identification footage even in challenging lighting conditions (common with exterior ATMs in Calgary's winter months).
      </p>

      <h2>Vault and Cash Room Access Control</h2>
      <p>
        Access to vaults, cash rooms, and safety deposit areas must be restricted to authorized personnel with individually logged credentials. Dual-custody requirements — which require two authorized individuals to access a vault simultaneously — can be enforced electronically through access control system configurations that only grant access when two specific credentials are presented within a defined time window.
      </p>
      <p>
        This electronic dual-custody enforcement is far more reliable than manual policy — it creates a logged record of every vault access event and makes circumventing the requirement technically impossible rather than just procedurally discouraged.
      </p>

      <h2>After-Hours Security</h2>
      <p>
        Financial institution premises require ULC-listed alarm monitoring — a regulatory minimum, not just a best practice. <Link to="/remote-video-monitoring-calgary" style={{ color: NAVY, fontWeight: 600 }}>Remote video monitoring</Link> paired with alarm monitoring provides live verification of alarm events, reducing false dispatch rates while improving response quality for genuine incidents.
      </p>

      <h2>Retention and Documentation Requirements</h2>
      <p>
        Most financial regulators and insurers require 90+ days of video retention. <Link to="/security-camera-storage-calgary" style={{ color: NAVY, fontWeight: 600 }}>Camera storage</Link> must be sized for this retention window across all camera channels — and Fortified provides documented storage calculations as part of every financial institution installation. <Link to="/contact-us" style={{ color: NAVY, fontWeight: 600 }}>Contact us</Link> to discuss compliance-ready security for your Calgary financial institution.
      </p>
    </BlogPostLayout>
  );
}
