"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Foundation",
    subtitle: "The Beginning",
    description: "For emerging brands requiring strategic and visual grounding.",
    price: "£6,000 – £10,000",
    timeline: "8 weeks",
    highlights: [
      "Brand Strategy & Positioning",
      "Visual Identity Design",
      "1-Channel Social Strategy",
      "1-Month Content Calendar",
      "Launch Campaign Assets",
    ],
  },
  {
    name: "Growth",
    subtitle: "The Evolution",
    description: "For growing brands seeking sustained visibility and digital expansion.",
    price: "£3,000 – £6,000",
    timeline: "per month",
    features: [
      "Brand Strategy Refinement",
      "Website Design (5 pages + CMS)",
      "Multi-Channel Social Management",
      "Monthly Paid Media Campaign",
      "Monthly Reporting & Analytics",
    ],
  },
  {
    name: "Premium",
    subtitle: "The House",
    description: "For established brands desiring holistic, continuous marketing direction.",
    price: "£8,000 – £15,000",
    timeline: "per month",
    features: [
      "Annual Brand & Campaign Strategy",
      "Website Management + SEO",
      "Multi-Channel Paid & Organic Social",
      "Influencer Campaigns (quarterly)",
      "PR & Partnerships Support",
      "Dedicated Account Director",
      "Monthly Insights Report",
    ],
    popular: true,
  },
];

const Packages = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Signature Packages
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Tailored frameworks designed to elevate your brand at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`relative flex flex-col ${
                pkg.popular ? "border-primary shadow-lg scale-105" : ""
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
                <div className="mb-6">
                  <div className="text-3xl font-bold mb-1">{pkg.price}</div>
                  <p className="text-sm text-muted-foreground">{pkg.timeline}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {(pkg.highlights || pkg.features)?.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="mt-auto">
                  <Button className="w-full" variant={pkg.popular ? "default" : "outline"}>
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
