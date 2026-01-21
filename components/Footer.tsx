
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="input_file_0.png" 
                alt="Marvorel Logo" 
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" 
              />
              <span className="text-2xl font-bold text-white tracking-tight">
                MARVOREL<span className="text-blue-500">STORE</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium gadget store in Aba, providing authentic smartphones and smart electronics across Nigeria.
              A subsidiary of Marvorel International Limited.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href={CONTACT_INFO.instagram} className="hover:text-pink-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop" className="hover:text-blue-500 transition-colors">Shop All Products</Link></li>
              <li><Link to="/shop?category=Smartphones" className="hover:text-blue-500 transition-colors">Smartphones</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-blue-500 transition-colors">Mobile Accessories</Link></li>
              <li><Link to="/about" className="hover:text-blue-500 transition-colors">About Marvorel</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-6">Customer Support</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/faq" className="hover:text-blue-500 transition-colors">FAQs</Link></li>
              <li><Link to="/policy" className="hover:text-blue-500 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/policy" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Store Location</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-xs uppercase tracking-widest font-medium">
          <p>© {new Date().getFullYear()} Marvorel Store – A subsidiary of Marvorel International Limited. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
