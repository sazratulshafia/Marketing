import React, { useState } from 'react';
import { SERVICES } from '../data/agencyData';
import { ServiceItem } from '../types';
import {
  Search,
  Share2,
  TrendingUp,
  Target,
  BarChart3,
  Code,
  CheckCircle,
  Layout,
  Monitor,
  Video,
  Youtube,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Paid Media', 'Search & Analytics', 'Web & Creative'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Share2': return <Share2 className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Target': return <Target className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Code': return <Code className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'CheckCircle': return <CheckCircle className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Layout': return <Layout className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Monitor': return <Monitor className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Video': return <Video className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      case 'Youtube': return <Youtube className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
      default: return <Sparkles className="w-6 h-6 text-blue-600 dark:text-cyan-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50/70 dark:bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Full-Funnel Growth Services
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Full-Spectrum Digital Marketing Built for Scale
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            From precision search PPC and social ad creative to technical GA4 attribution and high-converting landing pages, we cover every angle of customer acquisition.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center items-center gap-2 mt-8 bg-white dark:bg-slate-900 p-1.5 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm inline-flex">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-1 rounded-full">
                    {service.avgRoiIncrease}
                  </span>
                </div>

                {/* Title & Short Description */}
                <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                {/* Feature Bullet Highlights */}
                <ul className="space-y-2 mb-8">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectService(service)}
                className="w-full py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:text-white text-slate-800 dark:text-slate-200 font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-2 group/btn"
              >
                <span>Learn More Specs</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
