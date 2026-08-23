/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ACServicesSection } from './components/ACServicesSection';
import { ACAMCSection } from './components/ACAMCSection';
import { SignageLightingSection } from './components/SignageLightingSection';
import { BusinessBundlesSection } from './components/BusinessBundlesSection';
import { ProblemDiagnosticTool } from './components/ProblemDiagnosticTool';
import { ServiceAreaChecker } from './components/ServiceAreaChecker';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { WhoWeServeSection } from './components/WhoWeServeSection';
import { TestimonialsFAQSection } from './components/TestimonialsFAQSection';
import { AboutContactSection } from './components/AboutContactSection';
import { FloatingActionButtons } from './components/FloatingActionButtons';
import { Footer } from './components/Footer';
import { ServiceRequestModal } from './components/ServiceRequestModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [modalPreselectedService, setModalPreselectedService] = useState<string>('AC Servicing');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  const handleOpenBooking = (serviceName?: string) => {
    setModalPreselectedService(serviceName || 'AC Servicing');
    setIsBookingModalOpen(true);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-cyan-500 selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 🏠 Home / Hero */}
        <section id="home">
          <Hero onOpenBooking={handleOpenBooking} onNavigate={handleNavigate} />
        </section>

        {/* ❄️ AC Services Detailed Breakdown */}
        <ACServicesSection onBookService={handleOpenBooking} />

        {/* 🔍 Interactive Problem Diagnostic Tool */}
        <ProblemDiagnosticTool onOpenBooking={handleOpenBooking} />

        {/* 📋 AC AMC (Annual Maintenance Contract) with Estimator */}
        <ACAMCSection onOpenBooking={handleOpenBooking} />

        {/* 💡 LED & Signage Solutions */}
        <SignageLightingSection onOpenBooking={handleOpenBooking} />

        {/* 🏢 Business All-in-One Maintenance Packages */}
        <BusinessBundlesSection onOpenBooking={handleOpenBooking} />

        {/* 👥 Who We Serve across Kolkata */}
        <WhoWeServeSection onOpenBooking={handleOpenBooking} />

        {/* ⭐ Why Choose CoolGlows & 🔄 How It Works */}
        <WhyChooseUsSection onOpenBooking={() => handleOpenBooking('Custom Inspection')} />

        {/* 📍 Service Areas in Kolkata */}
        <ServiceAreaChecker onOpenBooking={handleOpenBooking} />

        {/* 💬 Customer Reviews & ❓ FAQs */}
        <TestimonialsFAQSection />

        {/* 📄 About Us & 📞 Contact Us (with Embedded Lead Form) */}
        <AboutContactSection onOpenBooking={handleOpenBooking} />
      </main>

      {/* 🔐 Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenBooking={handleOpenBooking}
      />

      {/* 📞 + 💬 Persistent Floating Action Buttons on every page */}
      <FloatingActionButtons />

      {/* Dynamic Service Request Modal */}
      <ServiceRequestModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        preselectedService={modalPreselectedService}
      />

      {/* Privacy Policy & Terms Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
