import React from 'react';
import { Target, Eye, Heart, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-950 py-24 md:py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8">
          <img 
            src="input_file_0.png" 
            alt="Marvorel Brand Icon" 
            className="w-20 h-20 md:w-28 md:h-28 mx-auto object-contain filter drop-shadow-2xl animate-pulse" 
          />
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">The Marvorel Story</h1>
          <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Founded with a passion for technology and a commitment to quality. We are bridging the gap between premium tech and accessibility.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">Empowering Nigeria with Authentic Tech</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Marvorel Store is a Nigerian online gadget and electronics store owned by Marvorel International Limited. Located in the heart of Aba, Abia State, we have grown from a local shop to a nationwide brand.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our journey started with a simple observation: gadgets were either too expensive or unreliable. We decided to change that by focusing on affordability, authenticity, and customer trust.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <p className="text-4xl font-black text-blue-600">10k+</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Happy Customers</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-black text-slate-900">36+</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">States Delivered</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80"
                alt="Our Store"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-blue-600 p-8 rounded-[2rem] text-white shadow-xl shadow-blue-600/30 hidden md:block">
              <Zap className="w-10 h-10 mb-4" />
              <p className="text-2xl font-bold">Fast & Reliable</p>
              <p className="text-blue-100 opacity-80">Our core delivery promise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6 group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">To provide Nigerians with high-quality tech gadgets that blend innovation with affordability, ensuring every student and professional stays connected.</p>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6 group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-slate-100 text-slate-900 rounded-2xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">To be Nigeria's most trusted online gadget store, leading the way in authenticity and excellent customer service across Africa.</p>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6 group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center group-hover:bg-pink-600 group-hover:text-white transition-all">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Values</h3>
              <p className="text-slate-600 leading-relaxed">Integrity, reliability, and customer obsession. We don't just sell gadgets; we build lasting relationships with our community.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;