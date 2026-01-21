
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Truck, Award, Smartphone, Watch, Headphones, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  // Using a reversed or different slice to simulate 'new' arrivals for the demo
  const newArrivals = [...PRODUCTS].reverse();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80"
            alt="Modern Gadgets"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest">
              <Award className="w-4 h-4" /> Trusted Nationwide Store
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              Quality Gadgets.<br />
              <span className="text-blue-500">Affordable</span> Prices.<br />
              Delivered Fast.
            </h1>
            <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
              Discover the latest premium smartphones, accessories, and smart devices at Marvorel Store. Shop with confidence and enjoy nationwide delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-600/30 text-lg group"
              >
                Shop Now <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl backdrop-blur-md transition-all text-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-5 p-6 rounded-2xl bg-blue-50/50">
              <div className="bg-blue-600 p-4 rounded-xl text-white shadow-lg shadow-blue-600/20">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">100% Genuine</h3>
                <p className="text-slate-600 text-sm">Authenticity guaranteed or your money back.</p>
              </div>
            </div>
            <div className="flex items-center gap-5 p-6 rounded-2xl bg-slate-50/50">
              <div className="bg-slate-900 p-4 rounded-xl text-white shadow-lg shadow-slate-900/20">
                <Truck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Fast Delivery</h3>
                <p className="text-slate-600 text-sm">Nationwide shipping from our Aba store.</p>
              </div>
            </div>
            <div className="flex items-center gap-5 p-6 rounded-2xl bg-blue-50/50">
              <div className="bg-blue-500 p-4 rounded-xl text-white shadow-lg shadow-blue-500/20">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Secure Payment</h3>
                <p className="text-slate-600 text-sm">Safe and encrypted checkout process.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Shop by Category</h2>
              <p className="text-slate-500 mt-2">Explore our premium selection of tech.</p>
            </div>
            <Link to="/shop" className="text-blue-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All Shop <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: 'Smartphones', icon: Smartphone, color: 'bg-blue-600', link: '/shop?category=Smartphones' },
              { name: 'Accessories', icon: Headphones, color: 'bg-slate-900', link: '/shop?category=Accessories' },
              { name: 'Smart Gadgets', icon: Watch, color: 'bg-indigo-600', link: '/shop?category=Smart+Gadgets' },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={cat.link}
                className="relative group h-48 rounded-3xl overflow-hidden shadow-lg shadow-slate-200"
              >
                <div className={`absolute inset-0 ${cat.color} group-hover:scale-110 transition-transform duration-500`}></div>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative h-full p-8 flex flex-col justify-between items-start text-white">
                  <cat.icon className="w-10 h-10 opacity-80" />
                  <h3 className="text-2xl font-bold">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold text-slate-900">Featured Collections</h2>
            <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              to="/shop"
              className="px-10 py-4 border-2 border-slate-900 text-slate-900 font-bold rounded-2xl hover:bg-slate-900 hover:text-white transition-all text-lg"
            >
              Explore Full Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals - Horizontal Scroll Carousel */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">New Arrivals</h2>
          </div>
          <p className="text-slate-500">The latest and greatest tech just landed in our store.</p>
        </div>
        
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-8 px-4 sm:px-[calc((100vw-80rem)/2+2rem)] lg:px-[calc((100vw-80rem)/2+2rem)] snap-x snap-mandatory scrollbar-hide scroll-smooth no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style dangerouslySetInnerHTML={{ __html: `.no-scrollbar::-webkit-scrollbar { display: none; }` }} />
            {newArrivals.map((product) => (
              <div key={product.id} className="min-w-[280px] sm:min-w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
            {/* View More Card */}
            <div className="min-w-[280px] sm:min-w-[320px] snap-start h-full">
              <Link 
                to="/shop" 
                className="flex flex-col items-center justify-center h-full min-h-[400px] bg-blue-600 rounded-2xl p-8 text-white text-center group hover:bg-blue-700 transition-colors"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ChevronRight className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">View All Products</h3>
                <p className="text-blue-100 opacity-80">Check out our entire catalog and find the perfect gadget for you.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[40px] overflow-hidden bg-slate-950 p-12 md:p-20 text-center">
            <div className="absolute inset-0 z-0">
               <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80"
                alt="Tech Banner"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white">Ready to Upgrade Your Life?</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Join thousands of tech enthusiasts across Nigeria who trust Marvorel Store for the latest and greatest in gadgets.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
                <Link
                  to="/shop"
                  className="px-10 py-4 bg-white text-slate-950 font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all text-lg"
                >
                  Start Shopping
                </Link>
                <a
                  href="https://wa.me/2348123456789"
                  target="_blank"
                  className="px-10 py-4 border-2 border-white/20 text-white font-bold rounded-2xl hover:bg-white/10 transition-all text-lg"
                >
                  Chat with Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
