import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import ContentPackagesHighlight from "@/components/ContentPackagesHighlight";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <Hero />
      <AboutSection />
      <Services />
      <Packages />
      <ContentPackagesHighlight />
      <Footer />
    </main>
  );
}