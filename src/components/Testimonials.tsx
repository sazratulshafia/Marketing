import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/agencyData';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, MessageSquare } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 bg-white dark:bg-[#0B0F17] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            Client Reviews & Endorsements
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Trusted by Industry Founders & Marketing Leaders
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Don't take our word for it — see what founders, CMOs, and clinic directors say about partnering with Expert Marketing Hub.
          </p>
        </div>

        {/* Testimonials Main Card */}
        <div className="max-w-4xl mx-auto bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200/80 dark:border-slate-800/80 shadow-xl relative">
          
          <Quote className="absolute top-8 right-8 w-16 h-16 text-blue-500/10 dark:text-cyan-400/10" />

          <div className="flex flex-col md:flex-row gap-8 items-center">
            
            {/* Avatar & Verification Column */}
            <div className="flex flex-col items-center text-center shrink-0">
              <div className="relative mb-3">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.clientName}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover ring-4 ring-blue-500/30 shadow-lg"
                />
                <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 ring-1 ring-white">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                {activeTestimonial.clientName}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {activeTestimonial.role}
              </div>
              <div className="text-xs font-semibold text-blue-600 dark:text-cyan-400 mt-1">
                {activeTestimonial.company}
              </div>
            </div>

            {/* Quote & Stars Column */}
            <div className="flex-1">
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>

              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 font-medium leading-relaxed italic mb-6">
                "{activeTestimonial.content}"
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Impact: {activeTestimonial.verifiedMetric}
              </div>
            </div>

          </div>

          {/* Slider Controls */}
          <div className="flex justify-between items-center pt-8 mt-8 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-blue-600 dark:bg-cyan-400' : 'w-2 bg-slate-300 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-md"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
