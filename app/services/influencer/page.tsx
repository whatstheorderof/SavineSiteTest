import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function InfluencerPage() {
  const influencerGrid = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              When the right people tell your story, culture listens.
            </h1>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-muted-foreground">
                Audiences crave authenticity. Paid partnerships without purpose fall flat — your brand deserves 
                advocates, not advertisements.
              </p>
              <div className="border-l-4 border-primary pl-6 text-left">
                <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                <p className="text-muted-foreground">
                  We curate ambassador and influencer relationships grounded in shared values and real impact. 
                  From alignment to execution, we turn influence into meaningful advocacy, expanding your reach 
                  through people your audience already trusts.
                </p>
              </div>
            </div>
            <Link href="/portfolio">
              <Button size="lg" className="mt-8">
                Explore Partnerships
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Influencer Grid */}
          <div className="mb-32 grid grid-cols-3 md:grid-cols-4 gap-4">
            {influencerGrid.map((i) => (
              <div
                key={i}
                className="aspect-square bg-gradient-to-br from-muted to-muted/30 rounded-lg relative group cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full bg-background/40" />
                </div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-background/90 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                  <p className="text-xs font-medium mb-2">"Authentic voice, shared values"</p>
                  <p className="text-xs text-muted-foreground">2.4M impressions</p>
                </div>
              </div>
            ))}
          </div>

          {/* Service Details */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Influencer Research & Vetting</h3>
                <p className="text-sm text-muted-foreground">
                  Alignment analysis and partnership identification
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Campaign Creative Direction</h3>
                <p className="text-sm text-muted-foreground">
                  Cohesive storytelling across partnerships
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Content Approval & Reporting</h3>
                <p className="text-sm text-muted-foreground">
                  Quality control and performance tracking
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Performance Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Engagement metrics and ROI analysis
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£5,000 – £20,000</p>
                <p className="text-muted-foreground">per campaign (4-8 weeks)</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Launch Influencer Campaign
                    <ArrowRight className="ml-2 h-4 w-4" />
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

