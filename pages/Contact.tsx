
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Get in Touch</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Have a question? We're here to help you choose the best tech for your needs.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-start gap-5">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Phone className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
                <p className="text-slate-600 text-sm">{CONTACT_INFO.phone}</p>
                <p className="text-slate-400 text-xs mt-1">Available 9am - 6pm (Mon-Sat)</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-start gap-5">
              <div className="bg-green-100 p-3 rounded-xl text-green-600"><MessageCircle className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">WhatsApp</h3>
                <a href={CONTACT_INFO.whatsapp} target="_blank" className="text-blue-600 text-sm font-bold hover:underline">Chat with an expert</a>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-start gap-5">
              <div className="bg-slate-100 p-3 rounded-xl text-slate-900"><Mail className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Email Support</h3>
                <p className="text-slate-600 text-sm">{CONTACT_INFO.email}</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex items-start gap-5">
              <div className="bg-red-100 p-3 rounded-xl text-red-600"><MapPin className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Store Address</h3>
                <p className="text-slate-600 text-sm">{CONTACT_INFO.address}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white p-10 md:p-12 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-200/50">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
                <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Email</label>
                <input type="email" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Subject</label>
                <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Message</label>
                <textarea rows={5} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"></textarea>
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 text-lg shadow-lg shadow-blue-600/30">
                  Send Message <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
