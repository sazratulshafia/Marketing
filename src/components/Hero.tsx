import React, { useState } from 'react';
import { ArrowRight, TrendingUp, Award, CheckCircle2, Search, BarChart3, Star, Sparkles, Shield, Zap } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onViewPortfolio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onViewPortfolio }) => {
  const [auditUrl, setAuditUrl] = useState('');
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');
  const [auditSubmitting, setAuditSubmitting] = useState(false);

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditUrl) return;
    setAuditSubmitting(true);
    setTimeout(() => {
      setAuditSubmitting(false);
      onOpenConsultation();
    }, 600);
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Ambient Glow Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/15 via-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Subheadline, Audit Bar & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Trust Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-6 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-ping" />
              <Award className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
              #1 Rated Google & Meta Partner Agency
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white leading-[1.12] tracking-tight mb-6">
              Grow Your Business with{' '}
              <span className="gradient-text">Data-Driven</span> Digital Marketing
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl">
              We help businesses generate more leads, increase sales, and maximize ROI through Google Ads, Meta Ads, SEO, Web Design, and Conversion Tracking.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={onOpenConsultation}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-base shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-98 transition-all flex items-center justify-center gap-3 group"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onViewPortfolio}
                className="px-8 py-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-base border border-slate-200 dark:border-slate-800 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                View Portfolio
              </button>
            </div>

            {/* Instant Website Audit Bar Widget */}
            <div className="w-full max-w-xl bg-white dark:bg-slate-900/90 p-2 sm:p-2.5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-xl shadow-slate-200/50 dark:shadow-none mb-8">
              <form onSubmit={handleAuditSubmit} className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full flex items-center pl-3">
                  <Search className="w-4 h-4 text-slate-400 mr-2" />
                  <input
                    type="url"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    placeholder="Enter website URL for free instant audit..."
                    className="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none py-2"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={auditSubmitting}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white text-xs font-semibold whitespace-nowrap transition-colors flex items-center justify-center gap-2"
                >
                  {auditSubmitting ? (
                    <span>Analyzing...</span>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Run Free Audit</span>
                    </>
                  )}
                </button>
              </form>
              <div className="px-3 pt-2 pb-1 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Page Speed</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> SEO Score</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Ad Pixel Check</span>
              </div>
            </div>

            {/* Micro Social Proof / Ratings */}
            <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-200/60 dark:border-slate-800/60 w-full">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Client" referrerPolicy="no-referrer" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Client" referrerPolicy="no-referrer" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Client" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex items-center text-amber-400 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span className="ml-1.5 font-bold text-slate-800 dark:text-slate-200">4.9/5.0</span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">200+ Verified Client Reviews</span>
                </div>
              </div>

              <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

              <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300 font-medium">
                <Shield className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                Google Premier & Meta Badged Agency
              </div>
            </div>

          </div>

          {/* Right Column: Abstract Marketing Dashboard Visualizer */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Dashboard Mockup Card */}
              <div className="glass-card rounded-3xl p-6 shadow-2xl shadow-blue-500/10 border border-slate-200/80 dark:border-slate-800/80 relative z-10 overflow-hidden">
                
                {/* Dashboard Header Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 dark:border-slate-800/60 mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-2">Live ROAS Monitor</span>
                  </div>
                  <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    <button
                      onClick={() => setTimeframe('7d')}
                      className={`px-2 py-0.5 rounded-md ${timeframe === '7d' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-cyan-400 shadow-xs' : ''}`}
                    >
                      7D
                    </button>
                    <button
                      onClick={() => setTimeframe('30d')}
                      className={`px-2 py-0.5 rounded-md ${timeframe === '30d' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-cyan-400 shadow-xs' : ''}`}
                    >
                      30D
                    </button>
                    <button
                      onClick={() => setTimeframe('90d')}
                      className={`px-2 py-0.5 rounded-md ${timeframe === '90d' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-cyan-400 shadow-xs' : ''}`}
                    >
                      90D
                    </button>
                  </div>
                </div>

                {/* Primary Metric Banner */}
                <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-5 mb-5 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl" />
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Generated Ad Revenue</span>
                      <div className="text-3xl font-heading font-extrabold text-white mt-1">
                        {timeframe === '7d' ? '$184,200' : timeframe === '30d' ? '$2,480,900' : '$8,120,400'}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
                      <TrendingUp className="w-3.5 h-3.5" /> +148%
                    </span>
                  </div>

                  {/* Simulated Growth Chart Bars */}
                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-end justify-between h-20 gap-1.5">
                    {[40, 55, 48, 70, 65, 85, 92, 78, 95, 110, 130, 148].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                        <div
                          className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm group-hover:brightness-125 transition-all duration-300"
                          style={{ height: `${(val / 150) * 100}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Secondary Stat Mini Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Average ROAS</div>
                    <div className="text-xl font-heading font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
                      4.8x
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">+0.9x</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Cost Per Lead (CPL)</div>
                    <div className="text-xl font-heading font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
                      $18.40
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">-34%</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Floating Overlay Card 1: Conversion Rate */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-blue-500/10 flex items-center gap-3.5 max-w-[220px] animate-bounce-slow">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Conversion Rate</div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">+28.4% Sales</div>
                </div>
              </div>

              {/* Floating Overlay Card 2: GA4 CAPI Badge */}
              <div className="absolute -top-6 -right-4 z-20 bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-cyan-500/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center shrink-0 font-bold text-xs">
                  CAPI
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">99.2% Attribution</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">iOS 14+ Shield Active</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
