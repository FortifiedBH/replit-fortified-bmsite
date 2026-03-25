import { ServiceLayout } from "@/components/ServiceLayout";

export default function AirQualityMonitoring() {
  return (
    <ServiceLayout 
      title="Air Quality Monitoring"
      heading="Air Quality Monitoring & Vape Detection"
      tagline="Intelligent environmental monitoring for healthier, safer indoor spaces and facilities."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/250312_Office-Lifestyle-Photos_7R52463_R1.jpg"
      introHeading="Continuous Environmental Tracking"
      introText="The company provides cloud-connected sensors enabling continuous environmental tracking. Key capabilities include monitoring CO2 levels, temperature, humidity, and airborne pollutants, plus AI-powered hazard detection for vape, smoke, and chemical exposure."
      benefits={[
        { title: "Real-Time Tracking", text: "Monitor environmental data continuously from the cloud." },
        { title: "Hazard Detection", text: "AI-powered detection for vape, smoke, and chemical exposure." },
        { title: "Security Integration", text: "Pairs seamlessly with existing video surveillance systems." },
        { title: "Automated Alerts", text: "Customizable reporting and instant notifications." }
      ]}
      solutions={[
        { title: "Basic Sensor", text: "Essential CO2 and temperature monitoring for standard spaces." },
        { title: "Standard Sensor", text: "Comprehensive tracking including humidity and airborne pollutants." },
        { title: "Advanced Sensor", text: "Full suite including motion, light detection, and noise reporting." },
        { title: "HVAC Integration", text: "Optimize air quality and ventilation efficiency automatically." }
      ]}
      heroImageText="Ceiling Mounted Environmental Sensor"
    />
  );
}
