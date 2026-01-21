
import React from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-white shadow-lg shadow-blue-600/30">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Got Questions?</h1>
          <p className="text-slate-500">Find answers to common questions about our gadgets, payments, and delivery.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <details key={idx} className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <summary className="flex items-center justify-between p-6 md:p-8 cursor-pointer list-none font-bold text-slate-900 text-lg">
                {faq.question}
                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 md:px-8 pb-8 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-center space-y-6">
          <h2 className="text-2xl font-bold text-white">Still need help?</h2>
          <p className="text-slate-400">Our customer care team is available to assist you 24/7 via WhatsApp.</p>
          <a
            href="https://wa.me/2348123456789"
            className="inline-block px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg"
          >
            Chat with Us Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
