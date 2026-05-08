import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

// TODO: Replace with actual portfolio data from Supabase
const portfolioItems = [
  {
    id: 1,
    title: "Luxury Hotel Brand Redesign",
    category: "Brand Strategy & Visual Identity",
    description: "Complete brand repositioning for a boutique hotel chain, including visual identity, website redesign, and marketing campaign.",
    image: "/placeholder-portfolio-1.jpg",
    tags: ["Brand Strategy", "Visual Identity", "Website Design"],
    results: {
      metric: "40% increase in bookings",
      period: "6 months",
    },
  },
  {
    id: 2,
    title: "Fine Dining Restaurant Launch",
    category: "Full-Service Marketing",
    description: "End-to-end launch campaign including brand strategy, content production, social media management, and PR outreach.",
    image: "/placeholder-portfolio-2.jpg",
    tags: ["Brand Strategy", "Content Production", "Social Media", "PR"],
    results: {
      metric: "Sold-out reservations",
      period: "3 months",
    },
  },
  {
    id: 3,
    title: "Premium Spa Brand Digital Presence",
    category: "Digital Marketing & Strategy",
    description: "Website redesign, SEO optimization, and multi-channel social media strategy for luxury wellness brand.",
    image: "/placeholder-portfolio-3.jpg",
    tags: ["Website Design", "SEO", "Social Media", "Content Strategy"],
    results: {
      metric: "60% increase in organic traffic",
      period: "4 months",
    },
  },
  {
    id: 4,
    title: "Luxury Fashion Brand Campaign",
    category: "Content & Influencer Marketing",
    description: "Strategic influencer partnerships and high-end content production for fashion house product launch.",
    image: "/placeholder-portfolio-4.jpg",
    tags: ["Content Production", "Influencer Marketing", "Social Media"],
    results: {
      metric: "2.5M impressions",
      period: "Campaign period",
    },
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Our Work
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Campaigns that not only perform but endure. Each collaboration is tailored 
              to elevate brands through refined storytelling and strategic precision.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {portfolioItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64 bg-muted overflow-hidden">
                  {/* Placeholder for portfolio image */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                    <span className="text-4xl opacity-10">SAVINE</span>
                  </div>
                  
                  {/* Results badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-background/90 backdrop-blur">
                      {item.results.metric}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <div className="mb-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="mr-2 text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="text-2xl">{item.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                </CardHeader>

                <CardContent>
                  <CardDescription className="mb-4 text-base">
                    {item.description}
                  </CardDescription>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-medium">{item.results.metric}</span>
                    <span>•</span>
                    <span>{item.results.period}</span>
                  </div>
                </CardContent>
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
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Start Your Journey
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
                <a
                  href="/packages"
                  className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent"
                >
                  View Packages
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
