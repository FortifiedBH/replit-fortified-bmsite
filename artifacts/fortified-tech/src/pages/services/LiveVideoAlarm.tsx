import { ServiceLayout } from "@/components/ServiceLayout";

export default function LiveVideoAlarm() {
  return (
    <ServiceLayout 
      title="Live Video Alarm"
      heading="Live Video Alarm"
      tagline="Pair AI triggers with an immediate live agent response and loud speaker talk down to stop threats before an incident can occur."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R53501_R1.jpg"
      introHeading="Proactive Deterrence. Real-Time Verification."
      introText="The company revolutionizes traditional alarm systems through the next generation of proactive deterrence. Solutions utilize advanced cameras with AI triggers to enable live agent verification via 24/7 monitoring centers, with emergency dispatch coordination."
      benefits={[
        { title: "AI Threat Detection", text: "Reduces false alarms by verifying actual human or vehicle presence." },
        { title: "Real-Time Coordination", text: "24/7 professional monitoring agents handle the response." },
        { title: "Remote Management", text: "Cloud-based alarm management enabling remote arm/disarm." },
        { title: "Custom Notifications", text: "Get alerts via SMS, mobile app, or email instantly." }
      ]}
      solutions={[
        { title: "Video Alarms", text: "AI-triggered camera alerts with live agent verification." },
        { title: "Alarm Panels", text: "Cloud-connected panels for centralized alarm management." },
        { title: "Wireless Sensors", text: "Door, window, and motion sensors with instant alerts." },
        { title: "Siren & Strobe Alerts", text: "Audible and visual deterrents triggered by alarm events." },
        { title: "Talkdown Horns", text: "Agent-controlled speakers to warn and deter intruders in real time." }
      ]}
      heroImageText="Security Operations Center"
    />
  );
}
