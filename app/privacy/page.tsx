import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | Savine Agency",
  description: "Privacy policy for Savine Agency - how we collect, use, and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight mb-8">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Introduction</h2>
              <p>
                Savine Ltd (&quot;Savine&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at savineagency.com (or any related subdomains), use our services, or otherwise interact with us. Please read this policy carefully.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Information We Collect</h2>
              <p className="mb-4">We may collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Name, email address, and contact details</li>
                <li>Company or organisation name</li>
                <li>Information you provide in contact forms, enquiries, or correspondence</li>
                <li>Details related to projects, briefs, or service requests</li>
              </ul>
              <p className="mt-4">
                We may also automatically collect certain information when you visit our website, such as your IP address, browser type, device information, and usage data through cookies and similar technologies.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Respond to your enquiries and provide our services</li>
                <li>Send you relevant updates, where you have agreed to receive them</li>
                <li>Improve our website, services, and user experience</li>
                <li>Comply with legal or regulatory obligations</li>
                <li>Protect our rights and the rights of others</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Legal Basis (UK & EEA)</h2>
              <p>
                Where applicable under UK and EU data protection law, we process your personal data on the basis of: your consent; performance of a contract; our legitimate interests (e.g. providing services, improving our business); or compliance with a legal obligation.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Sharing and Disclosure</h2>
              <p>
                We do not sell your personal data. We may share your information with trusted service providers who assist us in operating our website and business (e.g. hosting, email delivery, analytics), subject to strict confidentiality and data protection obligations. We may also disclose information where required by law or to protect our rights.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Data Retention</h2>
              <p>
                We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, including to satisfy legal, accounting, or reporting requirements. When no longer required, we will securely delete or anonymise it.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Your Rights</h2>
              <p className="mb-4">
                Under UK and EU data protection law, you may have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request erasure of your data in certain circumstances</li>
                <li>Object to or restrict certain processing</li>
                <li>Data portability, where applicable</li>
                <li>Withdraw consent at any time, where processing is based on consent</li>
                <li>Lodge a complaint with a supervisory authority (e.g. the ICO in the UK)</li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us at hello@savineagency.com.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Security</h2>
              <p>
                We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. No method of transmission over the internet is completely secure; we encourage you to use secure channels when sharing sensitive information.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">9. Cookies</h2>
              <p>
                Our website may use cookies and similar technologies to enhance your experience and analyse usage. You can control cookie preferences through your browser settings. For more detail, see our cookie notice or contact us.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. The updated version will be indicated by the &quot;Last updated&quot; date at the top of this page. We encourage you to review this policy periodically.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">11. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our data practices, please contact us at hello@savineagency.com. Savine Ltd is registered in England and Wales. Our principal place of business is London, UK.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
