import { Navbar } from "@/components/dental/Navbar";
import { Hero } from "@/components/dental/Hero";
import { AboutSection } from "@/components/dental/AboutSection";
import { ServicesSection } from "@/components/dental/ServicesSection";
import { TechnologySection } from "@/components/dental/TechnologySection";
import { DoctorSection } from "@/components/dental/DoctorSection";
import { TestimonialsSection } from "@/components/dental/TestimonialsSection";
import { BookingSection } from "@/components/dental/BookingSection";
import { FaqSection } from "@/components/dental/FaqSection";
import { Footer } from "@/components/dental/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#232926] font-sans antialiased selection:bg-[#385A48] selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section with Gemini Generated Image Background */}
        <Hero />

        {/* About Section - Dental Spa Philosophy & Pillars */}
        <AboutSection />

        {/* Core Services Section with Category Filters & Pricing */}
        <ServicesSection />

        {/* Advanced European Technology & Sterilization Facility */}
        <TechnologySection />

        {/* Doctor & Specialist Council */}
        <DoctorSection />

        {/* Patient Stories & Testimonials */}
        <TestimonialsSection />

        {/* Booking Form & Free 3D CT Promotion */}
        <BookingSection />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer with Branches & Certifications */}
      <Footer />
    </div>
  );
}