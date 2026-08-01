import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, Shield, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Column 1: Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white font-heading font-extrabold text-lg">
                E
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-tight">
                Expert<span className="text-cyan-400">Marketing</span>
              </span>
            </a>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Expert Marketing Hub is a premium data-driven digital marketing agency specializing in high-ROAS PPC, Meta Ads, SEO, GA4 CAPI attribution, and web conversion rate optimization.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/18005550199?text=Hi%20Expert%20Marketing%20Hub,%20I'd%20like%20to%20inquire%20about%20your%20services."
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              <li><a href="#home" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About Agency</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</a></li>
              <li><a href="#case-studies" className="hover:text-cyan-400 transition-colors">Case Studies</a></li>
              <li><a href="#blog" className="hover:text-cyan-400 transition-colors">Blog Playbooks</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-heading font-bold text-sm text-white mb-4">Core Services</h4>
            <ul className="space-y-2.5">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Google Ads (PPC)</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Meta Ads & CAPI</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Technical SEO</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">GA4 & Tag Manager</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Landing Page CRO</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Video Editing & UGC</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm text-white mb-4">Newsletter</h4>
            <p className="text-slate-400 text-[11px] mb-3">
              Subscribe for weekly ad scaling insights & CRO teardowns.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter work email..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-xs"
                required
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                {subscribed ? (
                  <span className="flex items-center gap-1 text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed!
                  </span>
                ) : (
                  <>
                    <span>Subscribe Free</span>
                    <Send className="w-3 h-3" />
                  </>
                )}
              </button>
            </form>

            <div className="space-y-1.5 text-[11px] text-slate-400 pt-2 border-t border-slate-900">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-cyan-400" /> +1 (800) 555-0199</div>
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-cyan-400" /> hello@expertmarketinghub.com</div>
              <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> Austin, TX • Global Remote</div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Expert Marketing Hub. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-cyan-400" /> WCAG AA Compliant</span>
            <span>•</span>
            <a href="#privacy" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
