import React from 'react';
import { CASE_STUDIES } from '../data/agencyData';
import { CaseStudy } from '../types';
import { FileText, TrendingUp, DollarSign, Users, ArrowRight, Quote } from 'lucide-react';

interface CaseStudiesProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onSelectCaseStudy }) => {
  return (
    <section id="case-studies" className="py-24 bg-slate-50/80 dark:bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-4">
            <FileText className="w-3.5 h-3.5" />
            In-Depth Case Studies
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Problem. Strategy. Measurable Results.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Take a deep dive into our campaign architecture to see exactly how we solved complex growth bottlenecks for our clients.
          </p>
        </div>

        {/* Case Studies Stack */}
        <div className="space-y-12">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800/80 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="grid lg:grid-cols-12">
                
                {/* Image & Key Growth Metric Column */}
                <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-slate-900 flex flex-col justify-between p-8">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                  />
                  <div className="relative z-10">
                    <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider">
                      {cs.industry}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto">
                    <div className="text-xs text-slate-300 font-medium mb-1">Timeframe: {cs.duration}</div>
                    <div className="grid grid-cols-3 gap-2 bg-slate-950/80 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-center">
                      <div>
                        <div className="text-[10px] text-slate-400">ROAS / ROI</div>
                        <div className="font-heading font-extrabold text-sm sm:text-base text-cyan-400">
                          {cs.roasGrowth}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Lead Growth</div>
                        <div className="font-heading font-extrabold text-sm sm:text-base text-emerald-400">
                          {cs.leadGrowth}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Revenue Impact</div>
                        <div className="font-heading font-extrabold text-sm sm:text-base text-white">
                          {cs.revenueGrowth}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Case Details Column */}
                <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-6">
                      {cs.title}
                    </h3>

                    {/* Problem / Strategy / Result Breakdown */}
                    <div className="space-y-4 mb-8">
                      <div className="bg-rose-50/70 dark:bg-rose-950/30 p-4 rounded-2xl border border-rose-200/60 dark:border-rose-900/50">
                        <span className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 block mb-1">
                          The Challenge
                        </span>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          {cs.problem}
                        </p>
                      </div>

                      <div className="bg-blue-50/70 dark:bg-blue-950/30 p-4 rounded-2xl border border-blue-200/60 dark:border-blue-900/50">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400 block mb-1">
                          Our Strategy
                        </span>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          {cs.strategy}
                        </p>
                      </div>
                    </div>

                    {/* Testimonial Snippet if available */}
                    {cs.testimonialQuote && (
                      <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                        <Quote className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 italic mb-1">
                            "{cs.testimonialQuote}"
                          </p>
                          <span className="text-[11px] font-bold text-slate-900 dark:text-white">
                            — {cs.testimonialAuthor}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => onSelectCaseStudy(cs)}
                    className="w-full sm:w-auto self-start px-6 py-3 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 group"
                  >
                    <span>Read Full Case Study Breakdown</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
