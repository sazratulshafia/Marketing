import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Portfolio } from './components/Portfolio';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { Blog } from './components/Blog';
import { FAQ } from './components/FAQ';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

import { ConsultationModal } from './components/ConsultationModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ArticleModal } from './components/ArticleModal';
import { LiveChatDrawer } from './components/LiveChatDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { BackToTop } from './components/BackToTop';
import { NewsletterPopup } from './components/NewsletterPopup';

import { ServiceItem, CaseStudy, BlogPost, PortfolioItem } from './types';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Modal States
  const [consultationOpen, setConsultationOpen] = useState<boolean>(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);

  // Initialize Dark Mode & Scroll Observer
  useEffect(() => {
    // Check initial dark mode preference
    const isDark = document.documentElement.classList.contains('dark') ||
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (isDark) {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    }

    // Intersection observer for navigation active state
    const sections = document.querySelectorAll('section[id]');
    const handleScroll = () => {
      const scrollY = window.scrollY;
      sections.forEach((sec) => {
        const top = (sec as HTMLElement).offsetTop - 120;
        const height = (sec as HTMLElement).offsetHeight;
        const id = sec.getAttribute('id') || '';
        if (scrollY >= top && scrollY < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  const handleViewPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500 selection:text-white transition-colors duration-300">
      
      {/* Navigation Bar */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenConsultation={() => setConsultationOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Page Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenConsultation={() => setConsultationOpen(true)}
          onViewPortfolio={handleViewPortfolio}
        />

        {/* Services Section */}
        <Services
          onSelectService={(service) => setSelectedService(service)}
        />

        {/* Why Choose Us & Stats & ROI Calculator */}
        <WhyChooseUs
          onOpenConsultation={() => setConsultationOpen(true)}
        />

        {/* Process Timeline */}
        <ProcessTimeline />

        {/* Portfolio Section */}
        <Portfolio
          onSelectPortfolioItem={(item: PortfolioItem) => {
            // Find corresponding case study or open consultation
            const match = selectedCaseStudy || null;
            setConsultationOpen(true);
          }}
        />

        {/* Case Studies Section */}
        <CaseStudies
          onSelectCaseStudy={(cs) => setSelectedCaseStudy(cs)}
        />

        {/* Testimonials Slider */}
        <Testimonials />

        {/* Blog Playbooks */}
        <Blog
          onSelectPost={(post) => setSelectedBlogPost(post)}
        />

        {/* FAQ Accordion */}
        <FAQ />

        {/* CTA Banner Section */}
        <CTASection
          onOpenConsultation={() => setConsultationOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Floating Drawers */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <ArticleModal
        post={selectedBlogPost}
        onClose={() => setSelectedBlogPost(null)}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <LiveChatDrawer
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <WhatsAppButton />

      <BackToTop />

      <NewsletterPopup />

    </div>
  );
}
