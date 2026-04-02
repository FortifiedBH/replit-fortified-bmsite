import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useSEO } from "@/hooks/useSEO";

const NAVY = "#001F3E";
const STEEL = "#F4F5F1";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2
        className="font-display uppercase mb-4"
        style={{ color: NAVY, fontSize: "clamp(1rem,2vw,20px)", letterSpacing: "0.04em" }}
      >
        {title}
      </h2>
      <div className="font-sans text-sm leading-relaxed space-y-3" style={{ color: "#374151" }}>
        {children}
      </div>
    </div>
  );
}

export default function PrivacyPolicy() {
  useSEO({
    title: "Privacy Policy | Fortified Technologies",
    description: "Learn how Fortified Technologies collects, uses, and protects your personal information.",
    noindex: false,
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      {/* Hero */}
      <section className="py-16" style={{ background: NAVY }}>
        <div className="max-w-[1300px] mx-auto px-4">
          <span
            className="inline-block font-sans text-xs mb-4 px-3 py-1"
            style={{ background: "#E0F479", color: NAVY, borderRadius: "2px", fontWeight: 500 }}
          >
            Legal
          </span>
          <h1
            className="font-display uppercase"
            style={{ color: "#ffffff", fontSize: "clamp(2rem,4vw,48px)", lineHeight: 1.1 }}
          >
            Privacy Policy
          </h1>
          <p className="font-sans mt-4 max-w-xl" style={{ color: "rgba(244,245,241,0.75)", fontSize: "15px" }}>
            Last updated: April 2, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16" style={{ background: STEEL }}>
        <div className="max-w-[860px] mx-auto px-4">

          <div className="bg-white rounded-xl p-8 md:p-12">

            <p className="font-sans text-sm leading-relaxed mb-10" style={{ color: "#374151" }}>
              Fortified Technologies ("Company", "we", "us", or "our") is committed to protecting
              your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
              your information when you visit our website or engage our services, in compliance with
              Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and
              applicable provincial privacy legislation.
            </p>

            <Section title="1. Information We Collect">
              <p>We may collect the following categories of personal information:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong className="font-semibold">Contact Information:</strong> name, email address, phone number, and business address when you submit forms, request quotes, or contact us.</li>
                <li><strong className="font-semibold">Business Information:</strong> company name, industry, and project details provided during consultations or service engagements.</li>
                <li><strong className="font-semibold">Technical Data:</strong> IP address, browser type, operating system, pages visited, and time spent on our website, collected automatically via cookies and analytics tools.</li>
                <li><strong className="font-semibold">Communications:</strong> records of correspondence when you contact us by email, phone, or through our website.</li>
              </ul>
            </Section>

            <Section title="2. How We Use Your Information">
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Respond to inquiries and provide requested quotes or consultations</li>
                <li>Deliver, manage, and improve our security and connectivity services</li>
                <li>Send service-related communications, invoices, and project updates</li>
                <li>Send marketing communications where you have consented to receive them</li>
                <li>Analyze website usage to improve user experience</li>
                <li>Comply with legal obligations and resolve disputes</li>
              </ul>
            </Section>

            <Section title="3. Cookies and Tracking Technologies">
              <p>
                Our website uses cookies and similar tracking technologies to enhance your browsing
                experience, analyze site traffic, and understand where visitors come from. Cookies
                are small data files stored on your device. You can control cookie settings through
                your browser preferences; however, disabling certain cookies may affect site
                functionality.
              </p>
              <p>
                We may use third-party analytics services (such as Google Analytics) that collect,
                monitor, and analyze website usage data. These third parties have their own privacy
                policies governing their use of such data.
              </p>
            </Section>

            <Section title="4. Disclosure of Your Information">
              <p>We do not sell, rent, or trade your personal information. We may share your information with:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong className="font-semibold">Service Providers:</strong> trusted third-party vendors who assist with our operations (e.g., email platforms, CRM software, payment processors) under confidentiality agreements.</li>
                <li><strong className="font-semibold">Technology Partners:</strong> equipment manufacturers or software providers as necessary to fulfill your service requirements.</li>
                <li><strong className="font-semibold">Legal Authorities:</strong> where required by law, court order, or government regulation.</li>
                <li><strong className="font-semibold">Business Transfers:</strong> in connection with a merger, acquisition, or sale of all or part of our business assets.</li>
              </ul>
            </Section>

            <Section title="5. Data Retention">
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes
                outlined in this Privacy Policy, to maintain our business records, and to comply with
                legal and regulatory requirements. When information is no longer required, it is
                securely deleted or anonymized.
              </p>
            </Section>

            <Section title="6. Data Security">
              <p>
                We implement reasonable administrative, technical, and physical safeguards to protect
                your personal information from unauthorized access, use, disclosure, alteration, or
                destruction. These measures include encrypted data transmission (SSL/TLS), restricted
                access controls, and regular security reviews.
              </p>
              <p>
                While we take reasonable precautions, no method of transmission over the internet or
                electronic storage is 100% secure. We cannot guarantee absolute security of your
                information.
              </p>
            </Section>

            <Section title="7. Your Rights">
              <p>
                Under PIPEDA and applicable provincial legislation, you have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate or incomplete information</li>
                <li>Withdraw consent for certain uses of your information (subject to legal limitations)</li>
                <li>Request deletion of your information where no legal obligation requires its retention</li>
                <li>Lodge a complaint with the Office of the Privacy Commissioner of Canada</li>
              </ul>
              <p className="mt-3">
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:info@fortifiedtech.com" className="underline hover:opacity-70 transition-opacity" style={{ color: NAVY }}>
                  info@fortifiedtech.com
                </a>.
              </p>
            </Section>

            <Section title="8. Newsletter and Marketing">
              <p>
                If you subscribe to our newsletter, we will use your email address to send you
                technology insights, company updates, and promotional content. You may unsubscribe
                at any time by clicking the unsubscribe link in any email or by contacting us
                directly. We comply with Canada's Anti-Spam Legislation (CASL).
              </p>
            </Section>

            <Section title="9. Third-Party Links">
              <p>
                Our website may contain links to third-party websites. We are not responsible for the
                privacy practices or content of those sites. We encourage you to review the privacy
                policy of any third-party site you visit.
              </p>
            </Section>

            <Section title="10. Changes to This Policy">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our
                practices or applicable law. The updated policy will be posted on this page with a
                revised "last updated" date. We encourage you to review this policy periodically.
                Continued use of our services after changes are posted constitutes acceptance of the
                revised policy.
              </p>
            </Section>

            <Section title="11. Contact Us">
              <p>
                If you have questions, concerns, or requests related to this Privacy Policy or our
                data practices, please contact our Privacy Officer:
              </p>
              <p className="mt-3">
                <strong className="font-semibold" style={{ color: NAVY }}>Fortified Technologies — Privacy Officer</strong><br />
                Email:{" "}
                <a href="mailto:info@fortifiedtech.com" className="underline hover:opacity-70 transition-opacity" style={{ color: NAVY }}>
                  info@fortifiedtech.com
                </a><br />
                Phone:{" "}
                <a href="tel:18448524299" className="underline hover:opacity-70 transition-opacity" style={{ color: NAVY }}>
                  +1 (844) 852-4299
                </a>
              </p>
            </Section>

          </div>
        </div>
      </section>
    </Layout>
  );
}
