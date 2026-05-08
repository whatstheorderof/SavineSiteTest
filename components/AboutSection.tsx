"use client";

import { Sparkles } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4" />
              <span className="font-medium">The Savine Ethos</span>
            </div>
          </div>

          <div className="prose prose-lg mx-auto dark:prose-invert">
            <p className="text-xl text-center text-muted-foreground mb-12 leading-relaxed">
              Savine is a London-based marketing atelier dedicated to elevating lifestyle, 
              hospitality, and luxury brands through refined storytelling and strategic precision.
            </p>

            <p className="mb-8 text-center leading-relaxed">
              We unite insight, creativity, and digital craftsmanship to deliver campaigns that 
              not only perform but endure. Our philosophy is rooted in the art of clarity: every 
              brand has an essence — our role is to distill it, shape it, and share it with the 
              world in its most elegant form.
            </p>

            {/* Taglines */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
              <div className="text-center p-6 border rounded-lg">
                <p className="font-medium italic text-muted-foreground">
                  "We don't chase attention, we create it"
                </p>
              </div>
              <div className="text-center p-6 border rounded-lg">
                <p className="font-medium italic text-muted-foreground">
                  "Where brands meet their moments"
                </p>
              </div>
              <div className="text-center p-6 border rounded-lg">
                <p className="font-medium italic text-muted-foreground">
                  "Voilà — Your story, beautifully told"
                </p>
              </div>
            </div>

            {/* Client sectors */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold mb-8 text-center">Our Clientele</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                <div className="p-4">
                  <p className="font-medium">Luxury & Boutique Hospitality</p>
                </div>
                <div className="p-4">
                  <p className="font-medium">Fine Dining & Culinary Concepts</p>
                </div>
                <div className="p-4">
                  <p className="font-medium">Interiors, Property & Architecture</p>
                </div>
                <div className="p-4">
                  <p className="font-medium">Beauty, Fashion & Lifestyle</p>
                </div>
                <div className="p-4">
                  <p className="font-medium">Premium Wellbeing & Spa Concepts</p>
                </div>
                <div className="p-4">
                  <p className="font-medium">Fine Art</p>
                </div>
              </div>
            </div>

            {/* Promise */}
            <div className="mt-16 text-center p-8 bg-muted/30 rounded-lg">
              <p className="text-xl font-medium mb-2">Our Promise</p>
              <p className="text-muted-foreground">
                We offer the focus of a boutique studio with the reach of a global agency. Every 
                collaboration is tailored, every execution is deliberate, and every outcome is measurable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
