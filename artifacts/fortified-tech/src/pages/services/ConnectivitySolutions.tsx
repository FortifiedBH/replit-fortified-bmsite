import { ServiceLayout } from "@/components/ServiceLayout";

export default function ConnectivitySolutions() {
  return (
    <ServiceLayout 
      title="Connectivity Solutions"
      heading="Connectivity Solutions"
      tagline="Stay connected with LTE and Wireless network solutions. Reliable networks that power productivity."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/250130_Alarms_LTE-Install_DM.jpg"
      introHeading="Connectivity Built for Modern Business"
      introText="As the world evolves, seamless connectivity is non-negotiable. Our Connectivity Solutions make certain that businesses remain connected and productive, even in challenging circumstances. We provide robust network equipment and data connectivity."
      benefits={[
        { title: "Business Continuity", text: "Avoid downtime with reliable connectivity and LTE backup." },
        { title: "Increased Productivity", text: "Ensure employees can access critical systems at all times." },
        { title: "Secure Communication", text: "Protect data with advanced network security features." },
        { title: "Easy Management", text: "Centralized control over network devices and performance." }
      ]}
      solutions={[
        { title: "LTE Backup Solutions", text: "Maintain internet access during outages with automatic failover." },
        { title: "Enterprise Network Gear", text: "High-performance routers, switches, and Wi-Fi solutions." },
        { title: "Remote Management", text: "Monitor and manage network performance via the Command Platform." },
        { title: "Scalable Architecture", text: "Easily expand network capacity as your business grows." },
        { title: "Network Security", text: "Built-in firewalls and security features to protect against cyber threats." }
      ]}
      heroImageText="Server Rack and Network Switches"
    />
  );
}
