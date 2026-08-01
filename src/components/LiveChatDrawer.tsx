import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, User, CheckCircle2 } from 'lucide-react';

interface LiveChatDrawerProps {
  onOpenConsultation: () => void;
}

export const LiveChatDrawer: React.FC<LiveChatDrawerProps> = ({ onOpenConsultation }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: 'Hi there! 👋 I am the AI Marketing Assistant for Expert Marketing Hub. How can I help you scale your ad revenue today?',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const quickPrompts = [
    'How do you fix iOS 14 Meta attribution?',
    'What is your average ROAS for E-commerce?',
    'How much budget do I need for Google Ads?',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    const newMsgs = [...messages, { sender: 'user' as const, text }];
    setMessages(newMsgs);
    setInputText('');

    // Simulate response
    setTimeout(() => {
      let reply = "Thanks for asking! Our agency specializes in high-yield ad structures, server-side CAPI tracking, and landing page CRO. Would you like to schedule a free 30-minute strategy call with our lead strategist?";
      
      const lower = text.toLowerCase();
      if (lower.includes('attribution') || lower.includes('ios 14') || lower.includes('capi')) {
        reply = "We deploy Server-Side Google Tag Manager and Meta Conversions API (CAPI). This restores lost event signals, giving you 99%+ attribution accuracy.";
      } else if (lower.includes('roas') || lower.includes('e-commerce') || lower.includes('ecommerce')) {
        reply = "Our e-commerce client campaigns average 4.2x to 4.8x ROAS by combining Google Performance Max with Meta UGC video ad funnels.";
      } else if (lower.includes('budget') || lower.includes('google ads') || lower.includes('cost')) {
        reply = "We recommend an initial ad spend of $2,500–$5,000/mo so ad network algorithms have enough conversion volume to optimize rapidly.";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Live Chat Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative group p-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
          aria-label="Open live chat"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-white animate-ping" />
          </div>
          <span className="hidden sm:inline-block font-bold text-xs pr-1">
            Chat with Specialist
          </span>
        </button>
      )}

      {/* Chat Popup Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[460px] text-slate-900 dark:text-white">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-slate-900 to-blue-950 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="font-heading font-bold text-sm flex items-center gap-1.5">
                  Marketing Specialist
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online • Instant AI Response
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-950/60 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none font-medium'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-1.5 overflow-x-auto text-[10px]">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-500 whitespace-nowrap shrink-0"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Footer Call Trigger */}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenConsultation();
            }}
            className="py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold text-center hover:opacity-95"
          >
            Book Free Strategy Call →
          </button>

        </div>
      )}

    </div>
  );
};
