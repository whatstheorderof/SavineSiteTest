import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SocialMediaPage() {
  const caseStudyPosts = [
    { id: 1, bg: "bg-background" },
    { id: 2, bg: "bg-muted/30" },
    { id: 3, bg: "bg-background" },
    { id: 4, bg: "bg-muted/30" },
  ];

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Your brand's rhythm, perfectly in tune.
            </h1>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-muted-foreground">
                Consistency breeds connection. Yet for many brands, managing multiple platforms feels chaotic 
                — disconnected visuals, uneven tone, and burnout trying to keep up.
              </p>
              <div className="border-l-4 border-primary pl-6 text-left">
                <h3 className="font-semibold mb-2">Savine's Approach:</h3>
                <p className="text-muted-foreground">
                  We transform your online presence into a coherent narrative. From editorial calendars and 
                  brand tone to visual cohesion and trend response, we manage your social media with strategy 
                  and elegance — keeping your brand current, not frantic.
                </p>
              </div>
            </div>
            <Link href="/portfolio">
              <Button size="lg" className="mt-8">
                See How We Manage Brands
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Carousel */}
          <div className="mb-32 grid grid-cols-2 md:grid-cols-4 gap-4">
            {caseStudyPosts.map((post) => (
              <div
                key={post.id}
                className={`aspect-[9/16] ${post.bg} border rounded-lg p-4 flex flex-col justify-between`}
              >
                <div className="flex-1 bg-muted rounded" />
                <div className="mt-4">
                  <div className="h-2 bg-muted-foreground/20 rounded w-2/3 mb-2" />
                  <div className="h-2 bg-muted-foreground/20 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>

          {/* Service Details */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Social Media Audit & Strategy</h3>
                <p className="text-sm text-muted-foreground">
                  Platform analysis and strategic roadmap
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Monthly Content Calendar</h3>
                <p className="text-sm text-muted-foreground">
                  Themed, strategic content planning
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Content Creation</h3>
                <p className="text-sm text-muted-foreground">
                  Design, copy, and motion assets
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Community Management</h3>
                <p className="text-sm text-muted-foreground">
                  Engagement, scheduling, and monitoring
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-muted/30 rounded-lg">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-primary mb-2">INVESTMENT</p>
                <p className="text-3xl font-bold">£1,500 – £4,000</p>
                <p className="text-muted-foreground">per month</p>
              </div>
              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg">
                    Start Social Management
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

