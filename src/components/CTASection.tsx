import React from 'react';
import { ArrowRight, PhoneCall, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface CTASectionProps {
  onOpenConsultation: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="contact" className="py-24 bg-[#0B0F17] relative overflow-hidden text-white">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-b from-slate-900/90 to-slate-950 p-8 sm:p-16 rounded-3xl border border-slate-800 shadow-2xl text-center max-w-4xl mx-auto relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold mb-6 border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Limited Monthly Onboarding Slots
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-6">
            Ready to Grow Your Business?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Book a 30-minute free strategy call with our senior growth strategists. We will audit your ad accounts, competitor positioning, and conversion tracking for free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-base shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-3 group"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Book Your Free Strategy Call</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Guarantee Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-slate-800/80 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> No High-Pressure Sales
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free 360° Account Audit
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> 100% Data Confidentiality
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
