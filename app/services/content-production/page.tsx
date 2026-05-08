import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContentProductionPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        {/* Hero with Video Background */}
        <div className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-b from-muted to-background mb-32">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-foreground rounded-full blur-3xl" />
            <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-foreground rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold tracking-tight mb-6">
                Content that makes people stop, feel, and remember.
              </h1>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted-foreground">
                  Your audience isn't waiting for another ad — they're waiting for something that moves them. 
                  Over-produced, soulless content fails to create emotional connection, no matter how polished.
                </p>
                <div className="border-l-4 border-primary pl-6 text-left">
                  <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                  <p className="text-muted-foreground">
                    We produce stories that stir emotion. Whether film, campaign photography, or social 
                    storytelling, we merge artistic direction with strategic intent. Every frame deepens 
                    your brand's narrative and keeps your audience coming back for more.
                  </p>
                </div>
              </div>
              <Link href="/portfolio">
                <Button size="lg" className="mt-8">
                  View Production Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Alternating Sections */}
        <div className="container mx-auto px-6 space-y-16 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="h-[400px] bg-muted rounded-lg" />
            <div>
              <h3 className="text-2xl font-bold mb-4">Creative Concept Development</h3>
              <p className="text-muted-foreground">
                Strategic storytelling frameworks that align with brand positioning and audience needs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Art Direction & Shoot Styling</h3>
              <p className="text-muted-foreground">
                End-to-end production management with meticulous attention to mood, composition, and narrative.
              </p>
            </div>
            <div className="h-[400px] bg-background border-2 rounded-lg" />
          </div>
        </div>

        {/* Service Details */}
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Photography & Video Production</h3>
                <p className="text-sm text-muted-foreground">
                  Professional shoots for campaigns, products, and brand stories
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Post-Production & Color Grading</h3>
                <p className="text-sm text-muted-foreground">
                  Refined editing and visual finishing
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Short-form Social Assets</h3>
                <p className="text-sm text-muted-foreground">
                  Optimized content for Instagram, TikTok, LinkedIn
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Campaign Edits</h3>
                <p className="text-sm text-muted-foreground">
                  Multi-format deliverables for omnichannel deployment
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£5,000 – £25,000</p>
                <p className="text-muted-foreground">3-8 weeks</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Start a Content Project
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

