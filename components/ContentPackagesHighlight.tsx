import Link from "next/link"
import { contentPackagesData } from "@/lib/data/content-packages"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const highlightedPackages = contentPackagesData.map((category) => ({
  title: category.title,
  description: category.description,
  plan: category.plans[0],
}))

export default function ContentPackagesHighlight() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-xs font-semibold text-muted-foreground">
            Content Packages
          </p>
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Create consistent content with Savine.
          </h2>
          <p className="text-muted-foreground text-lg">
            Videography, photography, and organic reels packages designed to keep your brand storytelling
            effortless and on rhythm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlightedPackages.map((pkg) => (
            <div key={pkg.title} className="border rounded-2xl p-8 bg-background shadow-sm flex flex-col">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{pkg.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {pkg.description}
                </p>
                <div className="rounded-lg border bg-muted/30 p-4">
                  <p className="text-sm uppercase tracking-wide text-muted-foreground mb-2">
                    {pkg.plan.name}
                  </p>
                  <p className="text-2xl font-semibold mb-2">{pkg.plan.price}</p>
                  <p className="text-xs text-muted-foreground mb-3">+ VAT</p>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {pkg.plan.features.slice(0, 3).map((feature) => (
                      <li key={`${pkg.title}-${feature}`} className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link href="/packages/content-packages" className="mt-6 inline-flex items-center text-sm font-medium hover:text-primary">
                View packages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/packages/content-packages">
            <Button size="lg" className="inline-flex items-center gap-2">
              Explore content packages
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
