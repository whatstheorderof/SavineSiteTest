import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BrandStrategyPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero Split Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
            <div className="relative h-[500px] bg-gradient-to-br from-muted to-muted/50 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full opacity-10">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-foreground rounded-full blur-3xl animate-pulse" />
                  <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-foreground rounded-full blur-3xl animate-pulse delay-1000" />
                  <div className="absolute top-1/2 left-1/2 w-28 h-28 bg-foreground rounded-full blur-2xl animate-pulse delay-500" />
                </div>
              </div>
            </div>

            <div>
              <h1 className="text-5xl font-bold tracking-tight mb-6">
                Every great brand begins with a truth — we help you uncover yours.
              </h1>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted-foreground">
                  Behind every successful brand lies clarity — a defined sense of who you are and why it matters. 
                  Many businesses lose this clarity as they grow, blending into the noise. Without emotional 
                  differentiation, even strong products feel replaceable.
                </p>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                  <p className="text-muted-foreground">
                    We distil complexity into simplicity. Through strategic workshops, audience insight, and 
                    market analysis, we define your core positioning and tone of voice. The outcome: a clear 
                    brand foundation that informs every visual, word, and decision. You don't just compete — 
                    you stand apart.
                  </p>
                </div>
              </div>
              <Link href="/contact">
                <Button size="lg" className="mt-8">
                  Explore Brand Strategy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Brand Strategy Section */}
          <div className="max-w-4xl mx-auto mb-24">
            <h2 className="text-3xl font-bold mb-8">Brand Strategy & Positioning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Brand Discovery Workshop</h3>
                <p className="text-sm text-muted-foreground">
                  Deep-dive sessions to uncover your brand's core values and unique positioning
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Competitive Landscape Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Market insights and differentiation opportunities
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Audience & Persona Mapping</h3>
                <p className="text-sm text-muted-foreground">
                  Detailed profiles of your ideal customers and their motivations
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Brand Narrative & Messaging</h3>
                <p className="text-sm text-muted-foreground">
                  Cohesive brand story and key communication pillars
                </p>
              </div>
            </div>
          </div>

          {/* Visual Identity Section */}
          <div className="max-w-4xl mx-auto mb-24">
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6">
                Visual Identity & Design System
              </h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted-foreground">
                  People feel your brand long before they read your words. A disjointed or trend-based visual 
                  identity can dilute trust and make your story forgettable.
                </p>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                  <p className="text-muted-foreground">
                    We build enduring visual systems — a harmony of form, color, and emotion. From logo and 
                    typography to packaging and digital design, every element is crafted to tell your story 
                    beautifully across all channels. We don't follow trends; we create signatures.
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery Scroller */}
            <div className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-muted to-muted/30 rounded-lg hover:scale-105 transition-transform cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-background/80 transition-opacity flex items-center justify-center p-4">
                    <p className="text-xs text-center font-medium">
                      Sketch evolving into refined brand visual
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Logo Suite & Brand Mark</h3>
                <p className="text-sm text-muted-foreground">
                  Primary and alternate logo variations
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Colour & Typography Palette</h3>
                <p className="text-sm text-muted-foreground">
                  Harmonized color system and type selection
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Brand Guidelines</h3>
                <p className="text-sm text-muted-foreground">
                  Complete PDF documentation and editable assets
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Collateral Templates</h3>
                <p className="text-sm text-muted-foreground">
                  Business cards, brochures, menus, presentations
                </p>
              </div>
            </div>
          </div>

          {/* Investment */}
          <div className="max-w-4xl mx-auto">
            <div className="p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£3,500 – £10,000</p>
                <p className="text-muted-foreground">3-6 weeks (depending on scope)</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Start Your Brand Journey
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

