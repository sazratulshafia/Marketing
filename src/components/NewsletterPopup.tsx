import React, { useState, useEffect } from 'react';
import { X, Sparkles, Download, CheckCircle2 } from 'lucide-react';

export const NewsletterPopup: React.FC = () => {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    // Show popup after 12 seconds if not dismissed
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('emh_popup_dismissed');
      if (!dismissed) {
        setShow(true);
      }
    }, 12000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShow(false);
    localStorage.setItem('emh_popup_dismissed', 'true');
  };

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDownloaded(true);
    setTimeout(() => {
      handleClose();
    }, 2500);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 text-slate-900 dark:text-white">
        
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!downloaded ? (
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                Free $500 Resource
              </span>
              <h3 className="font-heading font-bold text-2xl mt-1">
                Download 2026 Ad Scaling Playbook PDF
              </h3>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Get our internal 32-page blueprint covering Meta CAPI setup, high-ROAS Performance Max ad structures, and conversion copywriting frameworks.
            </p>

            <form onSubmit={handleDownload} className="space-y-3 pt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter work email..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Get Free PDF Download</span>
              </button>
            </form>

            <p className="text-[10px] text-slate-400">
              No spam guaranteed. Unsubscribe anytime with 1 click.
            </p>
          </div>
        ) : (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="font-heading font-bold text-xl">Playbook Dispatched!</h4>
            <p className="text-xs text-slate-500">Check your inbox ({email}) for the download link.</p>
          </div>
        )}

      </div>
    </div>
  );
};
