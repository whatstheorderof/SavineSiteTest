import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DigitalAdvertisingPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Where creativity meets measurable growth.
            </h1>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-muted-foreground">
                Many brands waste money chasing clicks without meaning. Without strategy, data becomes noise.
              </p>
              <div className="border-l-4 border-primary pl-6 text-left">
                <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                <p className="text-muted-foreground">
                  We design campaigns that convert and captivate. Our team blends performance metrics with 
                  emotionally intelligent design to ensure every ad not only performs — it connects. The 
                  result is growth that lasts beyond the campaign window.
                </p>
              </div>
            </div>
            <Link href="/portfolio">
              <Button size="lg" className="mt-8">
                See Performance Case Studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Data-Inspired Layout */}
          <div className="mb-32 relative h-[400px] bg-gradient-to-b from-background to-muted/30 rounded-lg border-2 overflow-hidden">
            <svg className="absolute inset-0 w-full h-full opacity-20">
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" className="text-primary" />
                  <stop offset="100%" className="text-primary" />
                </linearGradient>
              </defs>
              <polyline
                points="50,300 100,250 150,220 200,200 250,180 300,160 350,140"
                fill="none"
                stroke="url(#grad)"
                strokeWidth="3"
              />
              <polyline
                points="50,280 100,240 150,210 200,190 250,170 300,150 350,130"
                fill="none"
                stroke="url(#grad)"
                strokeWidth="2"
                opacity="0.5"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Elegant line charts animating in background</p>
            </div>
          </div>

          {/* Service Details */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Paid Media Strategy</h3>
                <p className="text-sm text-muted-foreground">
                  Platform selection and budget optimization
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Campaign Setup & Management</h3>
                <p className="text-sm text-muted-foreground">
                  Ad creation, targeting, and optimization
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">A/B Creative Testing</h3>
                <p className="text-sm text-muted-foreground">
                  Data-driven creative refinement
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Monthly ROI Reports</h3>
                <p className="text-sm text-muted-foreground">
                  Performance insights and recommendations
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£2,000 – £8,000</p>
                <p className="text-muted-foreground">per month (excl. ad spend)</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Launch Your Campaign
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

