import React from 'react';
import { CaseStudy } from '../types';
import { X, CheckCircle2, TrendingUp, ArrowRight, Shield } from 'lucide-react';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onOpenConsultation,
}) => {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 my-8 text-slate-900 dark:text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-4">
          <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider">
            {caseStudy.industry} Case Study
          </span>
        </div>

        <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-4 leading-tight">
          {caseStudy.title}
        </h3>

        {/* Metric Bar */}
        <div className="grid grid-cols-3 gap-3 bg-slate-900 text-white p-4 rounded-2xl mb-6 text-center">
          <div>
            <div className="text-[11px] text-slate-400">ROAS Scale</div>
            <div className="font-heading font-extrabold text-lg text-cyan-400">{caseStudy.roasGrowth}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Lead Volume</div>
            <div className="font-heading font-extrabold text-lg text-emerald-400">{caseStudy.leadGrowth}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Revenue Generated</div>
            <div className="font-heading font-extrabold text-lg text-white">{caseStudy.revenueGrowth}</div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <div className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase mb-1">Background & Problem</div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{caseStudy.problem}</p>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
            <div className="text-xs font-bold text-blue-700 dark:text-cyan-400 uppercase mb-1">Executed Strategy</div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{caseStudy.strategy}</p>
          </div>
        </div>

        {/* Key Tactics */}
        <div className="mb-6">
          <div className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-2">Tactical Execution Pillars:</div>
          <div className="grid sm:grid-cols-2 gap-2">
            {caseStudy.keyTactics.map((tactic, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{tactic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">
            Want similar results for your business?
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
          >
            <span>Book Strategy Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
