import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PRPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Visibility is powerful — when it's intentional.
            </h1>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-muted-foreground">
                Reputation isn't built on noise, but on narrative. Without consistency and storytelling, 
                media coverage is fleeting and forgettable.
              </p>
              <div className="border-l-4 border-primary pl-6 text-left">
                <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                <p className="text-muted-foreground">
                  We design communications that command respect. Through press strategy, editorial partnerships, 
                  and events, we position your brand where influence meets integrity — creating coverage that 
                  lasts and connections that matter.
                </p>
              </div>
            </div>
            <Link href="/contact">
              <Button size="lg" className="mt-8">
                Build Your Brand Narrative
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Editorial Magazine Layout */}
          <div className="mb-32 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                <div className="h-64 bg-muted rounded-lg" />
                <div className="space-y-4">
                  <h2 className="text-3xl font-serif italic text-muted-foreground">
                    "Featured in leading industry publications"
                  </h2>
                  <p className="text-muted-foreground">
                    Strategic media placements that establish thought leadership and brand authority.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="h-48 bg-background border-2 rounded-lg" />
                <div className="h-48 bg-background border-2 rounded-lg" />
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Press Kit Development</h3>
                <p className="text-sm text-muted-foreground">
                  Professional media materials and brand assets
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Media Outreach & Placement</h3>
                <p className="text-sm text-muted-foreground">
                  Strategic editorial relationship building
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Brand Partnerships</h3>
                <p className="text-sm text-muted-foreground">
                  Collaborative opportunities and event strategy
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Reporting & Clipping</h3>
                <p className="text-sm text-muted-foreground">
                  Coverage summaries and impact analysis
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£3,000 – £10,000</p>
                <p className="text-muted-foreground">per month</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Start PR Campaign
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

