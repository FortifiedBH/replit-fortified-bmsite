import { ServiceLayout } from "@/components/ServiceLayout";

export default function GuestManagement() {
  return (
    <ServiceLayout 
      title="Guest Management"
      heading="Workplace: Guest & Mailroom Management"
      tagline="Intelligent workplace experiences, designed for security, compliance, and efficiency."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/12/210128_Dome_GolfClub_AdobeStock_145249803_R1-min-scaled.jpg"
      introHeading="A Smarter Way to Manage Visitors"
      introText="Fortified Technologies offers cloud-based visitor and delivery management solutions integrating security, access control, and real-time notifications. Transform your reception area into a secure, automated, and welcoming environment."
      benefits={[
        { title: "Touchless Check-in", text: "Secure entry via QR codes or mobile devices." },
        { title: "Instant Alerts", text: "Automatic host notifications upon guest or package arrival." },
        { title: "Reduced Workload", text: "Automated logging reduces reception and mailroom burden." },
        { title: "Audit Trails", text: "Comprehensive visitor logging and compliance tracking." }
      ]}
      solutions={[
        { title: "Visitor Management", text: "Customizable visitor flows with photo capture and badge printing." },
        { title: "Package Tracking", text: "Mailroom efficiency with instant scanning and delivery notifications." },
        { title: "Multi-Site Dashboard", text: "Unified oversight for all locations from a single platform." },
        { title: "Access Control Tie-In", text: "Badge-based entry linked directly to your access control system." },
        { title: "Desk & Room Booking", text: "Integration for better utilization of shared office resources." }
      ]}
      heroImageText="Modern Tablet Check-In Kiosk"
    />
  );
}
