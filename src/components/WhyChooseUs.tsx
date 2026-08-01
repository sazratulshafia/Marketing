import React, { useState } from 'react';
import { AGENCY_STATS, CERTIFICATIONS } from '../data/agencyData';
import { ShieldCheck, Award, Calculator, TrendingUp, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

interface WhyChooseUsProps {
  onOpenConsultation: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenConsultation }) => {
  const [adSpend, setAdSpend] = useState<number>(5000);
  const [industry, setIndustry] = useState<string>('Ecommerce');

  // ROI calculation multipliers
  const getRoiMultipliers = () => {
    switch (industry) {
      case 'Ecommerce': return { roas: 4.5, leadMultiplier: 0.12, cpl: 18 };
      case 'Real Estate': return { roas: 5.2, leadMultiplier: 0.08, cpl: 42 };
      case 'SaaS & B2B': return { roas: 3.8, leadMultiplier: 0.05, cpl: 65 };
      case 'Local Services': return { roas: 6.0, leadMultiplier: 0.15, cpl: 24 };
      default: return { roas: 4.2, leadMultiplier: 0.10, cpl: 25 };
    }
  };

  const currentStats = getRoiMultipliers();
  const projectedRevenue = Math.round(adSpend * currentStats.roas);
  const projectedLeads = Math.round(adSpend / currentStats.cpl);

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#0B0F17] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-4">
            <Award className="w-3.5 h-3.5" />
            Why Brands Choose Us
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Data-Driven Performance. Uncompromising Transparency.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            We don’t settle for vanity metrics like impressions and clicks. We optimize exclusively for bottom-line revenue, qualified lead volume, and compounding return on ad spend (ROAS).
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {AGENCY_STATS.map((stat) => (
            <div
              key={stat.id}
              className="bg-slate-50 dark:bg-slate-900/80 rounded-2xl p-8 border border-slate-200/80 dark:border-slate-800/80 text-center hover:border-blue-500/40 transition-colors shadow-xs"
            >
              <div className="font-heading font-extrabold text-4xl sm:text-5xl gradient-text mb-2">
                {stat.number}
              </div>
              <div className="font-bold text-base text-slate-900 dark:text-white mb-1">
                {stat.label}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive ROI Calculator Widget & Certifications */}
        <div className="grid lg:grid-cols-12 gap-12 items-center bg-slate-900 text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Left Column: Certifications & Brand Authority */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold mb-4 border border-cyan-500/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Accreditation
            </div>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">
              Certified Digital Marketing Experts
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Our team holds premier badged agency certifications across Google, Meta, GA4, and HubSpot. You work directly with senior strategists — no junior account hand-offs.
            </p>

            <div className="space-y-4 mb-8">
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                  <CheckCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-white">{cert.name}</div>
                    <div className="text-xs text-slate-400">{cert.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-xs shadow-lg flex items-center gap-2"
            >
              <span>Get Custom Growth Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Column: Interactive ROI Calculator */}
          <div className="lg:col-span-7 bg-slate-800/90 rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700 mb-6">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-cyan-400" />
                <h4 className="font-heading font-bold text-lg text-white">Interactive ROI Calculator</h4>
              </div>
              <span className="text-xs text-cyan-300 bg-cyan-950 px-2.5 py-1 rounded-full border border-cyan-800/80">
                Live Estimation Model
              </span>
            </div>

            <div className="space-y-6">
              {/* Industry Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Select Your Industry Sector
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Ecommerce', 'Real Estate', 'SaaS & B2B', 'Local Services'].map((ind) => (
                    <button
                      key={ind}
                      onClick={() => setIndustry(ind)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                        industry === ind
                          ? 'bg-blue-600 border-cyan-400 text-white shadow-md'
                          : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly Ad Budget Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-2">
                  <span className="text-slate-300">Monthly Ad Budget Investment</span>
                  <span className="text-cyan-400 font-bold text-sm">${adSpend.toLocaleString()} / mo</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="1000"
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>$1,000</span>
                  <span>$25,000</span>
                  <span>$50,000+</span>
                </div>
              </div>

              {/* Calculations Result Output */}
              <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-700">
                <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-700 text-center">
                  <div className="text-[11px] text-slate-400 mb-1">Projected Revenue</div>
                  <div className="font-heading font-extrabold text-xl text-emerald-400">
                    ${projectedRevenue.toLocaleString()}
                  </div>
                </div>

                <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-700 text-center">
                  <div className="text-[11px] text-slate-400 mb-1">Projected ROAS</div>
                  <div className="font-heading font-extrabold text-xl text-cyan-400">
                    {currentStats.roas}x ROAS
                  </div>
                </div>

                <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-700 text-center">
                  <div className="text-[11px] text-slate-400 mb-1">Est. High-Intent Leads</div>
                  <div className="font-heading font-extrabold text-xl text-white">
                    {projectedLeads} / mo
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 text-center pt-2 flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Based on historical performance data across 200+ agency client campaigns.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
