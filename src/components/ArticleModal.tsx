import React from 'react';
import { BlogPost } from '../types';
import { X, Clock, User, Share2, ArrowRight } from 'lucide-react';

interface ArticleModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ post, onClose, onOpenConsultation }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 my-8 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-4">
          <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase">
            {post.category}
          </span>
        </div>

        <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-4 leading-tight">
          {post.title}
        </h2>

        {/* Author Meta */}
        <div className="flex items-center gap-3 pb-6 border-b border-slate-200 dark:border-slate-800 mb-6 text-xs text-slate-500">
          <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white">{post.author.name}</div>
            <div>{post.author.role} • {post.date} • {post.readTime}</div>
          </div>
        </div>

        {/* Image */}
        <div className="rounded-2xl overflow-hidden aspect-video mb-6">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Content Body */}
        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-4 mb-8 text-slate-700 dark:text-slate-300">
          <p className="font-medium text-slate-900 dark:text-white text-base leading-relaxed">
            {post.excerpt}
          </p>

          <div className="whitespace-pre-line">
            {post.content}
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800 mb-6">
          {post.tags.map((tag, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400">
              #{tag}
            </span>
          ))}
        </div>

        {/* Action */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-sm">Need Help Executing This Playbook?</div>
            <div className="text-xs text-slate-300">Our senior team can implement CAPI, GA4, or PPC for your business.</div>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs hover:bg-cyan-300 transition-colors shrink-0"
          >
            Get Free Consultation
          </button>
        </div>

      </div>
    </div>
  );
};
