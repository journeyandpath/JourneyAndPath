import React from 'react';
import HeroSection from '@/components/HeroSection';
import DestinationsSection from '@/components/DestinationsSection';
import ServicesSection from '@/components/ServicesSection';
import BudgetSummerTrips from '@/components/BudgetSummerTrips';
import StatsSection from '@/components/StatsSection';
import HoneymoonSection from '@/components/HoneymoonSection';
import CruiseSection from '@/components/CruiseSection';
import WhyTrustedSection from '@/components/WhyTrustedSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Area with Header inside */}
      <HeroSection />

      {/* Popular Travel Destinations Section */}
      <section id="destinations">
        <DestinationsSection />
      </section>

      {/* Services Section */}
      <section id="services">
        <ServicesSection />
      </section>

      {/* Honeymoon Section */}
      <HoneymoonSection />

      {/* Budget Summer Trips Section */}
      <section id="budget-trips">
        <BudgetSummerTrips />
      </section>

      {/* Cruise Section */}
      <CruiseSection />

      {/* Why Trusted Section */}
      <section id="why-us">
        <WhyTrustedSection />
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Contact Section */}
      <section id="contact">
        <ContactSection />
      </section>

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
