import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export default function FineArtPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Hero */}
          <div className="text-center mb-20">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Savine Fine Art
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Cultural positioning. Market clarity. Long-term value.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Savine Fine Art is a discreet cultural strategy studio working with artists, galleries, and institutions to shape how work enters — and moves through — the contemporary art market.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-6">
              We sit quietly behind the scenes, refining narrative, positioning, and communication so that serious work is presented with clarity, credibility, and restraint.
            </p>
            <div className="mt-8 space-y-2 text-muted-foreground">
              <p>We do not sell art.</p>
              <p>We do not chase attention.</p>
              <p className="font-medium text-foreground">We focus on long-term cultural and commercial value.</p>
            </div>
          </div>

          {/* Our Approach */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8">Our Approach</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Art careers are not built through visibility alone.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              They are built through <strong>clarity of identity</strong>, <strong>consistency of output</strong>, and <strong>the right relationships over time</strong>.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Savine Fine Art works at the intersection of artistic integrity and market intelligence — helping clients grow without dilution, noise, or short-termism.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our role is not to change the work, but to ensure it is <strong>understood, contextualised, and valued appropriately</strong>.
            </p>
          </div>

          {/* What We Do */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8">What We Do</h2>
            <div className="space-y-12">
              <div>
                <h3 className="text-xl font-semibold mb-4">Positioning & Narrative</h3>
                <p className="text-muted-foreground mb-4">
                  We define how artists and galleries are perceived — visually, verbally, and strategically.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Artistic positioning and market framing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Portfolio and programme refinement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Written narratives for collectors, curators, and institutions</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Market & Exhibition Strategy</h3>
                <p className="text-muted-foreground mb-4">
                  We advise on when, where, and how work is presented.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Exhibition and art fair readiness</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Pricing, editions, and release cadence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Strategic planning around growth and visibility</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Collector & Institutional Communication</h3>
                <p className="text-muted-foreground mb-4">
                  We help clients communicate with discretion and intent.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Private-facing decks and materials</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Editorial-style invitations and email strategy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Press, curator, and stakeholder alignment</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Who We Work With */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8">Who We Work With</h2>
            <ul className="space-y-4 text-lg text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Emerging and mid-career artists ready to professionalise</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Galleries seeking collector-led, sustainable growth</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Institutions and art-led organisations requiring strategic clarity</span>
              </li>
            </ul>
            <p className="mt-6 text-muted-foreground">
              We work with a small number of clients at any one time to maintain focus, trust, and confidentiality.
            </p>
          </div>

          {/* How We Work */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8">How We Work</h2>
            <ul className="space-y-3 text-lg text-muted-foreground">
              <li>• Retainer-based partnerships</li>
              <li>• Long-term, collaborative relationships</li>
              <li>• Clear scope, measured progress, and discretion throughout</li>
            </ul>
          </div>

          {/* Enquiries */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-6">Enquiries</h2>
            <p className="text-lg text-muted-foreground">
              All engagements begin with a private positioning conversation to assess fit, timing, and ambition.
            </p>
          </div>

          {/* Pricing Tiers */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-12">Pricing Tiers</h2>
            <div className="space-y-12">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Artist Partnership</CardTitle>
                  <p className="text-2xl font-bold text-primary">Price available on request</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    For emerging and mid-career artists ready to professionalise.
                  </p>
                  <p className="font-medium">Includes:</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Artistic positioning & narrative refinement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Portfolio and presentation guidance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Strategic advice on exhibitions, releases, and pricing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Ongoing advisory support</span>
                    </li>
                  </ul>
                  <p className="text-sm text-muted-foreground pt-2">
                    Minimum term: 3 months • Optional intensives available
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Gallery Partnership</CardTitle>
                  <p className="text-2xl font-bold text-primary">Price available on request</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    For galleries seeking clarity, consistency, and collector-led growth.
                  </p>
                  <p className="font-medium">Includes:</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Programme and gallery positioning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Exhibition and fair strategy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Collector communication and invitation strategy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Private-facing decks and materials</span>
                    </li>
                  </ul>
                  <p className="text-sm text-muted-foreground pt-2">
                    Minimum term: 6 months • Limited gallery partnerships per year
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Institutional / Cultural Advisory</CardTitle>
                  <p className="text-2xl font-bold text-primary">Price available on request</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    For institutions, foundations, and cultural organisations.
                  </p>
                  <p className="font-medium">Includes:</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Strategic advisory</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Programme positioning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Stakeholder and collector communication</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Discreet, senior-level support</span>
                    </li>
                  </ul>
                  <p className="text-sm text-muted-foreground pt-2">
                    Price available on request
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Strategic Intensives (Optional)</CardTitle>
                  <p className="text-2xl font-bold text-primary">Price available on request</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-medium">Examples:</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Exhibition readiness review</li>
                    <li>• Artist career repositioning</li>
                    <li>• Art fair or launch strategy sprint</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link href="/contact">
              <Button size="lg">
                Begin a Private Conversation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
