import { ServiceLayout } from "@/components/ServiceLayout";

export default function CablingServices() {
  return (
    <ServiceLayout 
      title="Cabling Services"
      heading="Cabling Services"
      tagline="Professional structured low-voltage and fiber cabling built for performance and growth."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/250423_WAREHOUSE-ATL_7R54402_R1.jpg"
      introHeading="Structured Infrastructure Foundation"
      introText="For 30 years, Fortified Technologies has specialized in providing exceptional cabling and infrastructure installation. Providing clean, professional, scalable installation with unmatched standards. Our cabling solutions are designed for both data and voice communication."
      benefits={[
        { title: "Reliability", text: "High-quality cabling minimizes downtime and connectivity issues." },
        { title: "Scalability", text: "Easily adapt to new technologies and increased bandwidth needs." },
        { title: "Cost Efficiency", text: "Durable installations reduce the need for frequent replacements." },
        { title: "Professional Installation", text: "Experienced technicians provide clean and compliant setups." }
      ]}
      solutions={[
        { title: "Data and Voice Cabling", text: "Cat6, Cat6a, fiber optics, and structured communication wiring." },
        { title: "Cable Management", text: "Neat and organized installations to prevent disruptions and ease maintenance." },
        { title: "End-to-End Solutions", text: "From planning and installation to maintenance and future upgrades." },
        { title: "Testing & Certification", text: "Ensure all cables meet strict performance and safety standards." }
      ]}
      heroImageText="Structured Network Cabling"
    />
  );
}
