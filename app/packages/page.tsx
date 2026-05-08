import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Foundation",
    subtitle: "The Beginning",
    description: "For emerging brands requiring strategic and visual grounding.",
    price: "£6,000 – £10,000",
    timeline: "8 weeks • Project-based",
    idealFor: "New brands, startups, and emerging concepts",
    deliverables: [
      "Brand Discovery Workshop",
      "Competitive Landscape Analysis",
      "Brand Narrative & Key Messaging",
      "Logo Suite & Brand Mark",
      "Colour & Typography Palette",
      "Brand Guidelines (PDF + Assets)",
      "1-Channel Social Strategy (Instagram or LinkedIn)",
      "1-Month Content Calendar",
      "Launch Campaign Assets (up to 10 deliverables)",
    ],
  },
  {
    name: "Growth",
    subtitle: "The Evolution",
    description: "For growing brands seeking sustained visibility and digital expansion.",
    price: "£3,000 – £6,000",
    timeline: "Per month • Retainer",
    idealFor: "Established brands ready to scale",
    deliverables: [
      "Brand Strategy Refinement",
      "Website Design (5 pages + CMS)",
      "Mobile Responsiveness",
      "SEO Fundamentals & Analytics Setup",
      "Multi-Channel Social Management (2–3 platforms)",
      "Monthly Content Calendar",
      "Content Creation & Scheduling",
      "Monthly Paid Media Campaign Setup & Management",
      "Monthly ROI Reports & Optimisation",
      "Monthly Reporting & Analytics",
    ],
  },
  {
    name: "Premium",
    subtitle: "The House",
    description: "For established brands desiring holistic, continuous marketing direction.",
    price: "£8,000 – £15,000",
    timeline: "Per month • Retainer (6-month minimum)",
    idealFor: "Luxury brands requiring comprehensive support",
    deliverables: [
      "Annual Brand & Campaign Strategy",
      "Website Management + Ongoing SEO",
      "Multi-Channel Paid & Organic Social",
      "Content Creation & Art Direction",
      "Influencer Campaigns (quarterly)",
      "PR & Partnerships Support",
      "Press Kit Development",
      "Media Outreach & Placement",
      "Dedicated Account Director",
      "Monthly Performance Insights Report",
      "Quarterly Strategic Reviews",
    ],
    popular: true,
  },
];

export default function PackagesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Signature Packages
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tailored frameworks designed to elevate your brand at every stage of growth.
            </p>
          </div>

          {/* Engagement Models */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project-Based</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Fixed deliverables, milestone-based payments (50% deposit / 50% upon completion)
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Retainer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Monthly rolling engagement, payable at the start of each month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Hybrid</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Strategy or design projects followed by ongoing management retainers
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Packages */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
            {packages.map((pkg) => (
              <Card
                key={pkg.name}
                className={`relative flex flex-col ${
                  pkg.popular ? "border-primary shadow-xl scale-105" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                  <p className="text-muted-foreground font-medium">{pkg.subtitle}</p>
                  <CardDescription className="mt-4">{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-1">
                  <div className="mb-6 space-y-2">
                    <div className="text-3xl font-bold">{pkg.price}</div>
                    <p className="text-sm text-muted-foreground">{pkg.timeline}</p>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm font-medium mb-3">Ideal For:</p>
                    <p className="text-sm text-muted-foreground">{pkg.idealFor}</p>
                  </div>

                  <div className="mb-8 flex-1">
                    <p className="text-sm font-medium mb-3">What's Included:</p>
                    <ul className="space-y-2">
                      {pkg.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact" className="mt-auto">
                    <Button className="w-full" variant={pkg.popular ? "default" : "outline"} size="lg">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}

            <Link href="/packages/content-packages" className="group">
              <Card className="h-full flex flex-col justify-between border-dashed border-primary/40 bg-primary/5 transition hover:border-primary hover:bg-primary/10">
                <CardHeader>
                  <Badge className="w-fit bg-primary/90 group-hover:bg-primary">New</Badge>
                  <CardTitle className="text-2xl mt-4">Content Production Packages</CardTitle>
                  <CardDescription className="mt-4">
                    Three tiers covering videography, photography, and organic reels with on-brand pricing.
                  </CardDescription>
                  <div className="mt-4 space-y-2 text-sm">
                    <p className="text-muted-foreground">Videography Packages: <span className="font-semibold text-foreground">£1,093 – £3,163</span></p>
                    <p className="text-muted-foreground">Photography Packages: <span className="font-semibold text-foreground">£460 – £748</span></p>
                    <p className="text-muted-foreground">Organic Reels Packages: <span className="font-semibold text-foreground">£920 – £2,300</span></p>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Explore Packages
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* CTA */}
          <div className="max-w-2xl mx-auto text-center bg-muted/30 rounded-lg p-12">
            <h2 className="text-3xl font-bold mb-4">Need a Custom Package?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Every collaboration begins with a Discovery Session to confirm objectives, scope, and outcomes.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
