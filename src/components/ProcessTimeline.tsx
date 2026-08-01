import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/agencyData';
import { Compass, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section id="about-process" className="py-24 bg-slate-50/80 dark:bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-4">
            <Compass className="w-3.5 h-3.5" />
            Our Proven 6-Step Methodology
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            How We Turn Ad Spend into Predictable Revenue
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            A structured, battle-tested process designed to minimize risk and accelerate campaign profitability from Day 1.
          </p>
        </div>

        {/* Desktop Process Stepper Bar */}
        <div className="hidden lg:grid grid-cols-6 gap-2 mb-12 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 rounded-xl text-left transition-all duration-300 relative ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-extrabold uppercase tracking-widest ${isActive ? 'text-cyan-200' : 'text-blue-600 dark:text-cyan-400'}`}>
                    STEP {step.step}
                  </span>
                  {isActive && <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
                </div>
                <div className="font-heading font-bold text-base">{step.title}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Showcase Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-12 border border-slate-200/80 dark:border-slate-800/80 shadow-xl relative">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/80 px-3 py-1 rounded-full mb-3">
                Phase {PROCESS_STEPS[activeStepIndex].step} • {PROCESS_STEPS[activeStepIndex].tagline}
              </div>
              
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-4">
                {PROCESS_STEPS[activeStepIndex].title} Phase
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                {PROCESS_STEPS[activeStepIndex].desc}
              </p>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400">Key Deliverable</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {PROCESS_STEPS[activeStepIndex].deliverable}
                  </div>
                </div>
              </div>
            </div>

            {/* Stepper Navigation Controls */}
            <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end gap-4 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-6 lg:pt-0 lg:pl-8">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Step {activeStepIndex + 1} of {PROCESS_STEPS.length}
              </div>
              <div className="flex gap-2">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition-colors"
                >
                  Previous
                </button>
                <button
                  disabled={activeStepIndex === PROCESS_STEPS.length - 1}
                  onClick={() => setActiveStepIndex((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 text-xs font-semibold shadow-md flex items-center gap-1.5 transition-colors"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Accordion View for Small Screens */}
        <div className="lg:hidden space-y-4 mt-8">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              onClick={() => setActiveStepIndex(idx)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                activeStepIndex === idx
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="flex justify-between items-center font-bold">
                <span className="text-xs opacity-80">STEP {step.step}</span>
                <span className="text-base">{step.title}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
