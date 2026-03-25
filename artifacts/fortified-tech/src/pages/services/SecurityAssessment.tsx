import { ServiceLayout } from "@/components/ServiceLayout";

export default function SecurityAssessment() {
  return (
    <ServiceLayout 
      title="Security Assessment (CPTED)"
      heading="Security Assessment – CPTED"
      tagline="Proactive security audits identifying design strategies to prevent crime and enhance safety."
      heroImage="https://fortified-tech.com/wp-content/uploads/2025/11/201201_Dome_MentalHealthInSitu03_R1.jpg"
      introHeading="Crime Prevention Through Environmental Design"
      introText="The company offers assessments incorporating CPTED principles to help businesses design safer environments through strategic planning and design that enhance security by addressing potential vulnerabilities in lighting, layout, and access."
      benefits={[
        { title: "Proactive Measures", text: "Prevent incidents before they occur through smart design." },
        { title: "Enhanced Safety", text: "Improve the safety and appeal of your facilities naturally." },
        { title: "Regulatory Compliance", text: "Ensure compliance with safety and security standards." },
        { title: "Expert Guidance", text: "Benefit from our extensive experience in security architecture." }
      ]}
      solutions={[
        { title: "Comprehensive Evaluations", text: "Identify risks and security gaps across your entire property." },
        { title: "Customized Recommendations", text: "Tailored strategies based on specific business and site needs." },
        { title: "Design Integration", text: "Collaborate with architects and planners to enhance safety natively." },
        { title: "Actionable Reports", text: "Provide clear guidance on improving site security step-by-step." }
      ]}
      heroImageText="Architectural Site Assessment"
    />
  );
}
