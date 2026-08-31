/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyRCC } from './components/WhyRCC';
import { AboutFaculty } from './components/AboutFaculty';
import { Courses } from './components/Courses';
import { ChemistryExplorer } from './components/ChemistryExplorer';
import { ResultsSection } from './components/ResultsSection';
import { StudentReviews } from './components/StudentReviews';
import { StudyMaterialSection } from './components/StudyMaterialSection';
import { WhatsAppLeadForm } from './components/WhatsAppLeadForm';
import { FAQSection } from './components/FAQSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnrollmentModal } from './components/EnrollmentModal';
import { StudyMaterialModal } from './components/StudyMaterialModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { StudyResource } from './data/coachingData';

export default function App() {
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [selectedEnrollClass, setSelectedEnrollClass] = useState<string>('Class 12th');
  const [selectedPreviewResource, setSelectedPreviewResource] = useState<StudyResource | null>(null);

  const handleOpenEnroll = (preferredClass?: string) => {
    if (preferredClass) {
      setSelectedEnrollClass(preferredClass);
    }
    setIsEnrollModalOpen(true);
  };

  const handleCloseEnroll = () => {
    setIsEnrollModalOpen(false);
  };

  const handleOpenPreview = (resource: StudyResource) => {
    setSelectedPreviewResource(resource);
  };

  const handleClosePreview = () => {
    setSelectedPreviewResource(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B] font-sans relative selection:bg-[#00C2A8]/20 selection:text-[#0B3D91]">
      {/* Sticky Navigation Header */}
      <Navbar onOpenEnrollModal={handleOpenEnroll} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenEnrollModal={() => handleOpenEnroll('Class 12th')}
          onOpenStudyMaterialModal={() => handleOpenPreview({
            id: 'res-quick',
            title: 'Class 12 Complete Organic Chemistry Reaction Roadmaps',
            subject: 'Chemistry',
            classLevel: 'Class 12',
            category: 'Revision Maps',
            fileSize: '4.2 MB',
            pages: 18,
            downloadCount: '3,450+',
            description: 'Master all named reactions, conversions, reagent cheat tables, and distinguishing tests.',
            keyPoints: ['50+ Board Name Reactions', 'Step-by-step organic conversions'],
          })}
        />

        {/* 2. Why Rahul Coaching Classes? */}
        <WhyRCC onOpenEnrollModal={() => handleOpenEnroll('Class 12th')} />

        {/* 3. Meet Rahul Sir – The Legend of Chemistry */}
        <AboutFaculty onOpenEnrollModal={() => handleOpenEnroll('Class 12th')} />

        {/* 4. Courses (Class 11 & Class 12) */}
        <Courses onOpenEnrollModal={handleOpenEnroll} />

        {/* 5. Subjects & Interactive Chemistry Topics */}
        <ChemistryExplorer onOpenEnrollModal={() => handleOpenEnroll('Class 12th')} />

        {/* 6. Results & Animated Statistics */}
        <ResultsSection onOpenEnrollModal={() => handleOpenEnroll('Class 12th')} />

        {/* 7. Student Reviews & Google Rating */}
        <StudentReviews />

        {/* 8. Free Study Material & CBSE Resources */}
        <StudyMaterialSection
          onOpenPreviewModal={handleOpenPreview}
          onOpenEnrollModal={() => handleOpenEnroll('Class 12th')}
        />

        {/* 9. WhatsApp Lead Form */}
        <WhatsAppLeadForm />

        {/* 10. Frequently Asked Questions */}
        <FAQSection />

        {/* 11. Campus & Classroom Gallery */}
        <GallerySection />

        {/* 12. Location & Google Maps */}
        <LocationSection />

        {/* 13. Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Popups & Overlays */}
      <EnrollmentModal
        isOpen={isEnrollModalOpen}
        onClose={handleCloseEnroll}
        defaultClass={selectedEnrollClass}
      />

      <StudyMaterialModal
        resource={selectedPreviewResource}
        onClose={handleClosePreview}
        onOpenEnrollModal={() => handleOpenEnroll('Class 12th')}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
