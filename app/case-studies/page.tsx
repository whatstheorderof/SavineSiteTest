import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// TODO: Replace with actual case study data from Supabase
const caseStudies = [
  {
    id: 1,
    title: "Luxury Hotel Brand Redesign",
    client: "Boutique Hotel Chain",
    category: "Brand Strategy & Visual Identity",
    description: "Complete brand repositioning for a boutique hotel chain, including visual identity, website redesign, and marketing campaign.",
    challenge: "The client needed to differentiate themselves in a crowded luxury hospitality market and attract a younger, affluent demographic.",
    solution: "We developed a comprehensive brand strategy that emphasized authentic local experiences, refined the visual identity to reflect modern elegance, and created a cohesive digital presence.",
    results: [
      "40% increase in bookings within 6 months",
      "35% growth in direct bookings",
      "50% increase in social media engagement",
      "Award for Best Brand Refresh in Hospitality"
    ],
    tags: ["Brand Strategy", "Visual Identity", "Website Design", "Digital Marketing"],
    image: "/placeholder-case-study-1.jpg",
    duration: "6 months",
  },
  {
    id: 2,
    title: "Fine Dining Restaurant Launch",
    client: "Premium Restaurant Group",
    category: "Full-Service Marketing",
    description: "End-to-end launch campaign including brand strategy, content production, social media management, and PR outreach.",
    challenge: "Launching a new fine dining concept in a competitive market with limited brand awareness and a tight timeline.",
    solution: "We created a multi-channel launch strategy that built anticipation through strategic PR, influencer partnerships, and premium content production that showcased the culinary artistry.",
    results: [
      "Sold-out reservations for first 3 months",
      "Featured in 15+ major publications",
      "2.5M social media impressions",
      "Michelin Guide inclusion within first year"
    ],
    tags: ["Brand Strategy", "Content Production", "Social Media", "PR", "Influencer Marketing"],
    image: "/placeholder-case-study-2.jpg",
    duration: "3 months",
  },
  {
    id: 3,
    title: "Premium Spa Brand Digital Presence",
    client: "Luxury Wellness Brand",
    category: "Digital Marketing & Strategy",
    description: "Website redesign, SEO optimization, and multi-channel social media strategy for luxury wellness brand.",
    challenge: "Low online visibility and outdated digital presence were limiting growth potential in an increasingly digital-first market.",
    solution: "We redesigned the website with a focus on user experience and conversion optimization, implemented comprehensive SEO strategy, and developed a content calendar that positioned the brand as a wellness authority.",
    results: [
      "60% increase in organic traffic",
      "45% improvement in conversion rate",
      "80% growth in email subscribers",
      "Top 3 ranking for key search terms"
    ],
    tags: ["Website Design", "SEO", "Social Media", "Content Strategy", "Email Marketing"],
    image: "/placeholder-case-study-3.jpg",
    duration: "4 months",
  },
  {
    id: 4,
    title: "Luxury Fashion Brand Campaign",
    client: "High-End Fashion House",
    category: "Content & Influencer Marketing",
    description: "Strategic influencer partnerships and high-end content production for fashion house product launch.",
    challenge: "Launching a new collection to a global audience while maintaining brand exclusivity and reaching the right demographic.",
    solution: "We curated a select group of luxury influencers and content creators, produced editorial-quality content, and executed a coordinated launch across multiple channels.",
    results: [
      "2.5M total campaign impressions",
      "150K+ engagement across platforms",
      "30% increase in online sales",
      "Featured in Vogue, Elle, and Harper's Bazaar"
    ],
    tags: ["Content Production", "Influencer Marketing", "Social Media", "PR"],
    image: "/placeholder-case-study-4.jpg",
    duration: "2 months",
  },
];

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Deep dives into how we would help brands achieve remarkable results. 
              Each case study reveals the strategy, execution, and measurable outcomes 
              that define our approach.
            </p>
          </div>

          {/* Case Studies Grid */}
          <div className="space-y-16 mb-16">
            {caseStudies.map((study) => (
              <Card key={study.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image Section */}
                  <div className="relative h-64 lg:h-full min-h-[400px] bg-muted overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                      <span className="text-4xl opacity-10">SAVINE</span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 lg:p-12">
                    <CardHeader className="p-0 mb-6">
                      <div className="mb-4">
                        {study.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="mr-2 mb-2 text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <CardTitle className="text-3xl mb-2">{study.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mb-1">{study.client}</p>
                      <p className="text-sm text-muted-foreground">{study.category}</p>
                    </CardHeader>

                    <CardContent className="p-0 space-y-6">
                      <div>
                        <h3 className="font-semibold mb-2 text-sm uppercase tracking-wide text-muted-foreground">
                          Challenge
                        </h3>
                        <p className="text-base">{study.challenge}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2 text-sm uppercase tracking-wide text-muted-foreground">
                          Solution
                        </h3>
                        <p className="text-base">{study.solution}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                          Results
                        </h3>
                        <ul className="space-y-2">
                          {study.results.map((result, index) => (
                            <li key={index} className="flex items-start gap-2 text-base">
                              <span className="text-primary mt-1">•</span>
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Duration: {study.duration}</span>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-muted/30 rounded-lg p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Create Your Success Story?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's discuss how we can elevate your brand and deliver results that matter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/packages">
                  <Button size="lg" variant="outline">
                    View Packages
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
