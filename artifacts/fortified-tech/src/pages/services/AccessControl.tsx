import { ServiceLayout } from "@/components/ServiceLayout";

export default function AccessControl() {
  return (
    <ServiceLayout 
      title="Access Control"
      heading="Access Control"
      tagline="Secure and granularly manage door, gate, and muster point access. Flexible user management from anywhere within seconds."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/240612_AD34-AppleWallet_0045_03472300_R2.jpg"
      introHeading="The New Era of Integrated Security Solutions"
      introText="Fortified Technologies integrates advanced access control, delivering solutions from consultation to implementation. The company provides secure, scalable, intelligent access management with teams comprising both technicians and certified locksmiths to convert traditional lock-and-key systems."
      benefits={[
        { title: "Cloud-Based Management", text: "Remote access control without on-premise servers." },
        { title: "AI-Powered Insights", text: "Detection of tailgating and unauthorized access." },
        { title: "Scalability", text: "Multi-location management from a single dashboard." },
        { title: "Forget The Keys", text: "Workforce scaling without physical key management." }
      ]}
      solutions={[
        { title: "Door Controllers", text: "1-, 4-, and 16-door controllers providing secure, cloud-connected access." },
        { title: "Smart Door Readers", text: "Supports keycards, mobile credentials, PIN access, and 2-factor authentication." },
        { title: "Access Control Apps", text: "Mobile device credentials via Bluetooth and NFC eliminate physical keycards." },
        { title: "Wireless Locks", text: "Secure access control without complex wiring, ideal for condos and offices." },
        { title: "Integrated Badges", text: "Design, print, and issue employee badges directly." },
        { title: "One-Tap Lockdown", text: "Instantly secure doors in case of emergencies with custom scenarios." }
      ]}
      heroImageText="Smart Door Reader and Access App"
    />
  );
}
