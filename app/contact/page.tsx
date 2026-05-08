"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin } from "lucide-react";
import Script from "next/script";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Let's Begin Your Journey
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
              Every great partnership starts with a conversation. Share your vision, and we'll help bring it to life.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Typeform Embed */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Start a Project</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="w-full" style={{ minHeight: "600px" }}>
                    <div data-tf-live="01KGBEKB8HNBFMCKS4PVC0WJX4"></div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <a href="mailto:hello@savineagency.com" className="text-sm text-muted-foreground hover:text-foreground">
                        hello@savineagency.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">London, UK</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    We typically respond to all inquiries within 24 hours during business days.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Script src="https://embed.typeform.com/next/embed.js" strategy="lazyOnload" />
    </main>
  );
}
