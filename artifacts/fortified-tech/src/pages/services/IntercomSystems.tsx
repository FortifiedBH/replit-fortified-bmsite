import { ServiceLayout } from "@/components/ServiceLayout";

export default function IntercomSystems() {
  return (
    <ServiceLayout 
      title="Intercom Systems"
      heading="Intercom Systems"
      tagline="State of the art communication and remote door control for doors, gates, and garage doors."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/240917_INTERCOM_COMMAND_CALL_UNLOCK0.png"
      introHeading="Cloud-Managed Entry Communication"
      introText="We specialize in integrating advanced intercom solutions, delivering a seamless experience from consultation to implementation. Built for modern operations requiring clear audio, crisp video, and reliable access."
      benefits={[
        { title: "Cloud Call Management", text: "Effortless routing and answering from anywhere." },
        { title: "Integrated Audio/Video", text: "See and hear clearly before granting access." },
        { title: "Talkdown Functionality", text: "Interject and warn unauthorized individuals." },
        { title: "Built-In Access Control", text: "Unlock doors directly from the call screen." }
      ]}
      solutions={[
        { title: "Slim Intercom", text: "Compact design for mullion installations, featuring high-definition video." },
        { title: "Standard Intercom", text: "Full-sized intercom with exceptional audio clarity." },
        { title: "Intercoms with Keypad", text: "Includes a built-in keypad, allowing for PIN-based access." },
        { title: "Desk Station Receivers", text: "Flexible communication options for receptionists and security guards." }
      ]}
      heroImageText="Modern Video Intercom Device"
    />
  );
}
