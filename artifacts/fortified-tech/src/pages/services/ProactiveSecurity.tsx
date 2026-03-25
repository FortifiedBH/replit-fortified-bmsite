import { ServiceLayout } from "@/components/ServiceLayout";

export default function ProactiveSecurity() {
  return (
    <ServiceLayout
      title="Proactive Security"
      heading="Security as a Platform (SaaP)"
      tagline="The future of security integrates your alarm, with your cameras and access control. All in one efficient and proactive response to deter threats, and seamlessly take action."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/250813_Interior_Lobby_Command_Devices_Print_Main0024.png"
      introHeading="The Future of Physical Security"
      introText="Physical security has evolved rapidly. We see and promote the value in optimizing your security strategy so that all of your services are consolidated on one simple platform. The platform integrates: video surveillance, access control, alerts/incidents, alarms, intercoms, environmental monitoring, and workplace/guest management — all in a unified dashboard."
      benefits={[
        { title: "Improved Efficiency", text: "Streamlines security management and reduces operational complexity while offering anytime, anywhere access." },
        { title: "Enhanced Security", text: "Real-time alerts with optional third-party monitoring and advanced analytics." },
        { title: "Cost-Effective & Simple", text: "Reduces the need for multiple, disjointed systems connected through complicated APIs." },
        { title: "Flexibility", text: "Easily scale your security solution across an entire organization regardless of size or location." },
      ]}
      solutions={[
        { title: "Unified Dashboard", text: "Manage all security and workplace systems from a single interface." },
        { title: "Real-Time Monitoring", text: "Instant access to live video feeds, system alerts, and analytics." },
        { title: "Cloud-Based Accessibility", text: "Securely access the platform from any device, anywhere." },
        { title: "Scalability", text: "Easily integrate new devices and expand system capabilities as your business grows." },
        { title: "Smart Integrations", text: "Compatible with third-party tools and software to enhance operational efficiency." },
      ]}
    />
  );
}
