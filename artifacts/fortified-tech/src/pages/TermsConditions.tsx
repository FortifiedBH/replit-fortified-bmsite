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

export default function TermsConditions() {
  useSEO({
    title: "Terms & Conditions | Fortified Technologies",
    description: "Terms and conditions governing the use of Fortified Technologies services and website.",
    noindex: false,
  });

  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />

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
            Terms &amp; Conditions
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
              Please read these Terms and Conditions ("Terms") carefully before using the website
              operated by Fortified Technologies ("Company", "we", "us", or "our"). By accessing or
              using our website and services, you agree to be bound by these Terms. If you do not
              agree with any part of these Terms, you may not access our services.
            </p>

            <Section title="1. Acceptance of Terms">
              <p>
                By accessing our website at fortified-tech.com or engaging our services, you confirm
                that you are at least 18 years of age, have read and understood these Terms, and agree
                to be legally bound by them. These Terms apply to all visitors, users, and others who
                access or use our services.
              </p>
            </Section>

            <Section title="2. Services">
              <p>
                Fortified Technologies provides integrated security and connectivity solutions including
                video security, access control, intercom systems, live video alarm monitoring,
                connectivity solutions, cabling services, security assessments (CPTED), air quality
                monitoring, and guest management systems.
              </p>
              <p>
                We reserve the right to modify, suspend, or discontinue any part of our services at
                any time without notice. We will not be liable to you or any third party for any
                modification, suspension, or discontinuation of services.
              </p>
            </Section>

            <Section title="3. Quotes and Agreements">
              <p>
                All quotes provided by Fortified Technologies are valid for 30 days from the date of
                issuance unless otherwise specified in writing. Prices are subject to change after the
                validity period. A formal written agreement must be executed before any work commences.
              </p>
              <p>
                Project scope, timelines, and deliverables are defined within individual service
                agreements. Any changes to agreed scope may result in additional charges and revised
                timelines, which will be communicated and agreed upon in writing before proceeding.
              </p>
            </Section>

            <Section title="4. Payment Terms">
              <p>
                Payment terms are outlined in individual service agreements. Unless otherwise agreed in
                writing, invoices are due within 30 days of issuance. Late payments may be subject to
                interest charges at the rate permitted by applicable law. Fortified Technologies
                reserves the right to suspend services for accounts with outstanding balances.
              </p>
            </Section>

            <Section title="5. Intellectual Property">
              <p>
                All content on this website, including but not limited to text, graphics, logos, images,
                and software, is the property of Fortified Technologies and is protected by applicable
                Canadian and international copyright, trademark, and other intellectual property laws.
              </p>
              <p>
                You may not reproduce, distribute, modify, create derivative works of, publicly display,
                or exploit any content from this website without our prior written permission.
              </p>
            </Section>

            <Section title="6. Limitation of Liability">
              <p>
                To the maximum extent permitted by applicable law, Fortified Technologies shall not be
                liable for any indirect, incidental, special, consequential, or punitive damages,
                including loss of profits, data, or goodwill, arising from your use of or inability to
                use our services, even if we have been advised of the possibility of such damages.
              </p>
              <p>
                Our total liability for any claim arising out of or relating to these Terms or our
                services shall not exceed the amount paid by you to Fortified Technologies in the 12
                months preceding the claim.
              </p>
            </Section>

            <Section title="7. Warranty Disclaimer">
              <p>
                Our services are provided on an "as is" and "as available" basis. We make no warranties,
                express or implied, regarding the reliability, accuracy, or availability of our services.
                Specific warranty terms for installed hardware and systems are outlined in individual
                service agreements and manufacturer documentation.
              </p>
            </Section>

            <Section title="8. Third-Party Products and Services">
              <p>
                Fortified Technologies may recommend, supply, or install third-party hardware and
                software as part of our solutions. We are not responsible for the performance,
                reliability, or support of third-party products beyond what is covered in our service
                agreements. Third-party manufacturers' warranties and terms apply to their respective
                products.
              </p>
            </Section>

            <Section title="9. Confidentiality">
              <p>
                Both parties agree to keep confidential any proprietary or sensitive information shared
                during the course of our business relationship. This includes system configurations,
                access credentials, facility layouts, and any other information designated as
                confidential. This obligation survives the termination of any service agreement.
              </p>
            </Section>

            <Section title="10. Governing Law">
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the
                Province of Alberta, Canada, without regard to its conflict of law provisions. Any
                disputes arising under these Terms shall be subject to the exclusive jurisdiction of
                the courts of Alberta, Canada.
              </p>
            </Section>

            <Section title="11. Changes to Terms">
              <p>
                We reserve the right to update or modify these Terms at any time. Changes will be
                effective upon posting to our website. Your continued use of our services following
                the posting of changes constitutes your acceptance of the revised Terms. We encourage
                you to review these Terms periodically.
              </p>
            </Section>

            <Section title="12. Contact Us">
              <p>
                If you have any questions about these Terms and Conditions, please contact us at:
              </p>
              <p className="mt-3">
                <strong className="font-semibold" style={{ color: NAVY }}>Fortified Technologies</strong><br />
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
