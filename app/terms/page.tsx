import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | Savine Agency",
  description: "Terms of service for Savine Agency - terms and conditions for use of our website and services.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight mb-8">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Agreement to Terms</h2>
              <p>
                These Terms of Service (&quot;Terms&quot;) govern your access to and use of the website and services operated by Savine Ltd (&quot;Savine&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). By accessing our website, submitting an enquiry, or engaging our services, you agree to be bound by these Terms. If you do not agree, please do not use our website or services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Our Services</h2>
              <p>
                Savine provides marketing, brand strategy, content production, digital presence, and related advisory services to businesses and individuals. The scope, deliverables, fees, and timelines for any project will be set out in a separate agreement, proposal, or statement of work. These Terms apply unless otherwise agreed in writing.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. Use of the Website</h2>
              <p className="mb-4">You agree to use our website only for lawful purposes and in a way that does not:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Infringe the rights of others</li>
                <li>Transmit harmful, offensive, or illegal content</li>
                <li>Attempt to gain unauthorised access to our systems or data</li>
                <li>Interfere with or disrupt the website or our services</li>
              </ul>
              <p className="mt-4">
                We reserve the right to suspend or restrict access to our website at any time without notice.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Intellectual Property</h2>
              <p>
                All content on this website (including text, graphics, logos, and design) is owned by Savine or our licensors and is protected by intellectual property laws. You may not copy, modify, distribute, or use our content without our prior written consent. Work created by us in the course of a project will be subject to the terms of the relevant project agreement.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Enquiries and Confidentiality</h2>
              <p>
                Information you submit via our website or in correspondence will be treated in accordance with our Privacy Policy. We take confidentiality seriously; details of any project or engagement will be kept confidential except where disclosure is required by law or with your consent.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Fees and Payment</h2>
              <p>
                Fees for our services will be as agreed in a proposal, contract, or statement of work. Payment terms (including any deposit or milestone payments) will be set out in that agreement. We reserve the right to suspend or terminate services where payments are overdue.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Savine shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services. Our total liability in respect of any claim shall not exceed the fees paid by you for the relevant services in the twelve months preceding the claim. Nothing in these Terms excludes or limits our liability for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded by law.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Disclaimer</h2>
              <p>
                Our website and any materials provided are for general information only. They do not constitute professional advice. You should seek appropriate advice before relying on any content. We do not guarantee that our website will be uninterrupted, error-free, or free of viruses or other harmful components.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">9. Termination</h2>
              <p>
                We may terminate or suspend your access to our website or services at any time, with or without cause or notice. Provisions of these Terms that by their nature should survive termination (including intellectual property, limitation of liability, and governing law) will survive.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">10. Governing Law</h2>
              <p>
                These Terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">11. Changes</h2>
              <p>
                We may update these Terms from time to time. The &quot;Last updated&quot; date at the top of this page will be revised accordingly. Continued use of our website or services after changes constitutes acceptance of the updated Terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">12. Contact</h2>
              <p>
                For questions about these Terms of Service, please contact us at hello@savineagency.com. Savine Ltd is a company registered in England and Wales with its principal place of business in London, UK.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
