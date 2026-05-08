"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Palette, Camera, Globe, Smartphone, Target, Users, Megaphone, Brush } from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Brand Strategy & Positioning",
    description: "Strategic foundation for brands seeking coherence and distinction.",
    price: "£3,500 – £7,500",
    timeline: "3–4 weeks",
  },
  {
    icon: Palette,
    title: "Visual Identity & Design System",
    description: "A crafted visual ecosystem balancing timeless sophistication with modern relevance.",
    price: "£4,500 – £10,000",
    timeline: "4–6 weeks",
  },
  {
    icon: Camera,
    title: "Content Direction & Production",
    description: "Elegant storytelling through imagery, motion, and environment.",
    price: "£5,000 – £25,000",
    timeline: "3–8 weeks",
  },
  {
    icon: Globe,
    title: "Digital Presence & Website Design",
    description: "Digital experiences crafted with elegance and intent.",
    price: "£7,500 – £18,000",
    timeline: "6–10 weeks",
  },
  {
    icon: Smartphone,
    title: "Social Media Management & Strategy",
    description: "Curated storytelling through consistent digital presence.",
    price: "£1,500 – £4,000/month",
    timeline: "Ongoing",
  },
  {
    icon: Target,
    title: "Digital Advertising & Performance",
    description: "Measured growth powered by data and creativity.",
    price: "£2,000 – £8,000/month",
    timeline: "Ongoing",
  },
  {
    icon: Users,
    title: "Influencer & Ambassador Programs",
    description: "Building resonance through credible voices.",
    price: "£5,000 – £20,000",
    timeline: "4–8 weeks",
  },
  {
    icon: Megaphone,
    title: "PR and Events",
    description: "Strategic storytelling through earned media and partnerships.",
    price: "£3,000 – £10,000/month",
    timeline: "6–12 weeks",
  },
  {
    icon: Brush,
    title: "Fine Art Division",
    description: "Cultural positioning and market strategy for artists, galleries, and institutions.",
    price: "£POA",
    timeline: "3–6 month minimum",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Our Services
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Each Savine service is delivered with a consultative approach — refined, structured, and performance-aware.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base mt-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <Badge variant="secondary">{service.price}</Badge>
                    <Badge variant="outline">{service.timeline}</Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
