import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustMetrics from "@/components/TrustMetrics";
import ProductCatalog from "@/components/ProductCatalog";
import CostCalculator from "@/components/Calculator";
import WhyUs from "@/components/WhyUs";
import GallerySection from "@/components/GallerySection";
import ProcessSteps from "@/components/ProcessSteps";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F5]">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trust Metrics Bar */}
        <TrustMetrics />

        {/* 3. Products Price List & Specs */}
        <ProductCatalog />

        {/* 4. Interactive Cost & Area Estimator (WhatsApp Conversion Center) */}
        <CostCalculator />

        {/* 5. Why Choose Us (Direct Farmer vs General Retailer) */}
        <WhyUs />

        {/* 6. Real Before-After Project Showcase */}
        <GallerySection />

        {/* 7. How It Works (4 Simple Steps) */}
        <ProcessSteps />

        {/* 8. Customer Testimonials & Social Proof */}
        <Testimonials />

        {/* 9. Interactive FAQ Accordion */}
        <FAQSection />

        {/* 10. Final Call to Action */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Floating WhatsApp conversion widget */}
      <FloatingWA />
    </div>
  );
}
