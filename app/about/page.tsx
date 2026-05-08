import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Target, Users, Mail, MapPin, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Where Artistry Meets Strategy
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Savine bridges the space between artistry and strategy. We believe every brand 
              deserves elegance in its execution and integrity in its growth.
            </p>
          </div>

          {/* Our Story */}
          <div className="max-w-4xl mx-auto mb-24">
            <h2 className="text-4xl font-bold mb-6 text-center">Our Story</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Savine was born from a simple belief: that every brand has moments that define them. 
                Founded in London, we set out to create a marketing atelier that would elevate 
                lifestyle, hospitality, and luxury brands through refined storytelling and strategic precision.
              </p>
              <p>
                What started as a vision to bridge the gap between artistry and strategy has grown 
                into a trusted partner for brands seeking more than just marketing—they seek transformation. 
                We combine the personalized attention of a boutique studio with the proven frameworks 
                and reach of a global agency.
              </p>
              <p>
                Today, we continue to help brands meet their defining moments, crafting campaigns that 
                not only perform but endure, and building partnerships that extend far beyond a single project.
              </p>
            </div>
          </div>

          {/* Team */}
          <div className="max-w-5xl mx-auto mb-24">
            <h2 className="text-4xl font-bold mb-12 text-center">Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Estelle */}
              <Card className="text-center">
                <CardHeader>
                  <div className="mb-6 flex justify-center">
                    <div className="relative h-32 w-32 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/20">
                      <Image
                        src="/team/estelle.jpg"
                        alt="Estelle D'Alterio"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <CardTitle className="text-2xl mb-2">Estelle D'Alterio</CardTitle>
                  <p className="text-sm text-muted-foreground mb-4">Co-Founder of Savine Agency</p>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground leading-relaxed text-center">
                    <p>
                      Estelle holds a BA in Business Management and Marketing, specialising in Digital Marketing and Web Design, and an MSc in Entrepreneurship and Innovation, with strong expertise across AI, technology, finance, and accounting. Commercially minded, she brings a rigorous understanding of budgets, performance metrics, and long-term customer value. She has worked as an Events and PR Coordinator at Aqua London (ANKH Concepts), supporting high-profile luxury productions including Pixar experiences, The Best FIFA Football Awards™, and ITV Awards, and has contributed to social media campaigns for global brands including PrettyLittleThing, Boohoo, O2, and Virgin Voyages. With a focus on elevated visual storytelling, she helps brands translate strategy into measurable growth.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Zane */}
              <Card className="text-center">
                <CardHeader>
                  <div className="mb-6 flex justify-center">
                    <div className="relative h-32 w-32 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/20">
                      <Image
                        src="/team/zane.jpg"
                        alt="Zane Morris"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <CardTitle className="text-2xl mb-2">Zane Morris</CardTitle>
                  <p className="text-sm text-muted-foreground mb-4">Co-Founder of Savine Agency</p>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground leading-relaxed text-center">
                    <p>
                      Zane holds a Joint Honours degree in Business and Media Cultures and brings over a decade of experience across film and television production. He has worked as a producer, researcher, camera operator, and digital imaging technician (DIT) on some of the UK's most recognisable programmes, including Strictly Come Dancing, The Jonathan Ross Show, The Masked Singer, Big Fat Quiz of the Year, and I'm A Celebrity… Get Me Out of Here! Through this experience, he has developed a strong instinct for storytelling, production value, and audience engagement. Alongside his creative work, Zane is active in business development and corporate social responsibility, and through The Heaven Company helped develop Briefcases, a flagship programme supporting over 10,000 students in transitioning from education into the workplace.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Our Mission */}
          <div className="max-w-4xl mx-auto mb-24">
            <h2 className="text-4xl font-bold mb-6 text-center">Our Mission</h2>
            <div className="bg-muted/30 rounded-lg p-12">
              <p className="text-xl text-muted-foreground leading-relaxed mb-6 text-center">
                To elevate brands through refined storytelling and strategic precision, 
                creating moments that matter and campaigns that endure.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h3 className="font-semibold mb-3 text-lg">What We Do</h3>
                  <p className="text-muted-foreground">
                    We craft comprehensive marketing strategies and execute campaigns that 
                    position brands at the intersection of artistry and measurable results.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-lg">Why We Do It</h3>
                  <p className="text-muted-foreground">
                    We believe every brand deserves elegance in execution and integrity in growth. 
                    Our work is about creating lasting impact, not just short-term gains.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Our Promise */}
          <div className="bg-muted/30 rounded-lg p-12 mb-24 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Our Promise</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We offer the focus of a boutique studio with the reach of a global agency. Every 
              collaboration is tailored, every execution is deliberate, and every outcome is measurable.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="font-semibold mb-2">Boutique Focus</h3>
                <p className="text-sm text-muted-foreground">
                  Personalized attention and deep brand immersion
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Global Reach</h3>
                <p className="text-sm text-muted-foreground">
                  Proven strategies and frameworks that scale
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Measurable Results</h3>
                <p className="text-sm text-muted-foreground">
                  Clear metrics and transparent reporting
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Lasting Impact</h3>
                <p className="text-sm text-muted-foreground">
                  Campaigns that perform and endure
                </p>
              </div>
            </div>
          </div>

          {/* Get in Touch */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center">Get in Touch</h2>
            <div className="bg-muted/30 rounded-lg p-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-center">
                Ready to elevate your brand? Let's discuss how Savine can help you create moments that matter.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Email</h3>
                    <a 
                      href="mailto:hello@savineagency.com" 
                      className="text-muted-foreground hover:text-foreground"
                    >
                      hello@savineagency.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Location</h3>
                    <p className="text-muted-foreground">London, UK</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact">
                  <Button size="lg">Start Your Journey</Button>
                </Link>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/wearesavine/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a
                    href="https://linkedin.com/company/savineagency"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
