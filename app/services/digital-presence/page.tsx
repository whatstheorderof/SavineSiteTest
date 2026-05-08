import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DigitalPresencePage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Your digital home deserves soul.
            </h1>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-muted-foreground">
                A website can look beautiful and still leave users lost. It's not enough to impress — you 
                must guide, connect, and convert.
              </p>
              <div className="border-l-4 border-primary pl-6 text-left">
                <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                <p className="text-muted-foreground">
                  We design experiences that feel effortless and intentional. Combining elegant UI, strong UX, 
                  and integrated brand storytelling, your site becomes a natural extension of your brand — 
                  fast, immersive, and persuasive.
                </p>
              </div>
            </div>
            <Link href="/contact">
              <Button size="lg" className="mt-8">
                Design Your Digital Presence
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Interactive Mockups */}
          <div className="mb-32 space-y-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="relative h-[400px] border-2 rounded-lg bg-gradient-to-br from-muted to-background overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 p-8">
                  <div className="h-full w-full bg-background rounded border flex flex-col">
                    <div className="h-12 bg-muted border-b flex items-center gap-2 px-4">
                      <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                      <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                      <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                    </div>
                    <div className="flex-1 p-8">
                      <div className="h-8 w-1/3 bg-muted rounded mb-4" />
                      <div className="h-4 w-2/3 bg-muted rounded mb-6" />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-32 bg-muted/50 rounded" />
                        <div className="h-32 bg-muted/50 rounded" />
                        <div className="h-32 bg-muted/50 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-sm font-medium">Hover to see motion reveal</p>
                </div>
              </div>
            ))}
          </div>

          {/* Service Details */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">UX/UI Wireframes</h3>
                <p className="text-sm text-muted-foreground">
                  Strategic user journey mapping and interface architecture
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Website Design & Development</h3>
                <p className="text-sm text-muted-foreground">
                  Responsive, performant, and beautifully branded
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Copywriting Integration</h3>
                <p className="text-sm text-muted-foreground">
                  On-brand content and visual storytelling
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">SEO Fundamentals</h3>
                <p className="text-sm text-muted-foreground">
                  Analytics setup and performance optimization
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£7,500 – £18,000</p>
                <p className="text-muted-foreground">6-10 weeks</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Build Your Website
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

