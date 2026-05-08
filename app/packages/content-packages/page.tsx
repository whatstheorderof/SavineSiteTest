import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { contentPackagesData } from "@/lib/data/content-packages"

export default function ContentPackagesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="uppercase tracking-[0.4em] text-sm font-semibold text-muted-foreground">
              Content Packages
            </p>
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Pricing crafted for consistency, pace, and impact.
            </h1>
            <p className="text-lg text-muted-foreground">
              Choose the content package that matches your momentum. Every option includes Savine-level
              production, creative direction, and rapid turnaround.
            </p>
          </div>

          <div className="space-y-20">
            {contentPackagesData.map((category) => {
              // Calculate price range for the category
              const prices = category.plans.map(plan => {
                // Extract numeric value from price string (remove £ and commas)
                const numericPrice = parseFloat(plan.price.replace(/[£,]/g, ''));
                return numericPrice;
              });
              const minPrice = Math.min(...prices);
              const maxPrice = Math.max(...prices);
              const priceRange = minPrice === maxPrice 
                ? `£${minPrice.toLocaleString()}` 
                : `£${minPrice.toLocaleString()} – £${maxPrice.toLocaleString()}`;

              return (
              <div key={category.title} className="space-y-10">
                <div className="text-center lg:text-left lg:grid lg:grid-cols-[1.2fr_2fr] lg:gap-12 lg:items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">{category.title}</h2>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-3">
                      {category.description}
                    </p>
                    <p className="text-2xl font-semibold text-primary">{priceRange}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {category.plans.map((plan) => (
                    <div
                      key={`${category.title}-${plan.name}`}
                      className="border rounded-2xl p-8 bg-background/60 backdrop-blur shadow-sm flex flex-col"
                    >
                      <div className="flex-1">
                        <h3 className="text-2xl font-semibold mb-6">{plan.name}</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex gap-2">
                              <span className="text-primary">•</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-8 pt-6 border-t">
                        <p className="text-3xl font-bold">{plan.price}</p>
                        <p className="text-xs text-muted-foreground">+ VAT</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              );
            })}
          </div>

          <div className="mt-20 text-center">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.3em] mb-4">
              Ready to plan your content?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg">Start a Project</Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Book a Discovery Call
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
