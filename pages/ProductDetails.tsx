
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, MessageCircle, ShieldCheck, Truck, RefreshCw, Check } from 'lucide-react';
import { PRODUCTS, CONTACT_INFO } from '../constants';
import { useCart } from '../context/CartContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Product Not Found</h2>
          <button onClick={() => navigate('/shop')} className="text-blue-600 font-bold underline">Return to Shop</button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(price);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
        >
          <ArrowLeft className="w-5 h-5" /> Back
        </button>

        <div className="bg-white rounded-[3rem] p-8 md:p-12 border border-slate-200 shadow-xl shadow-slate-200/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Gallery */}
            <div className="space-y-6">
              <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-100 border border-slate-100 shadow-inner">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-2xl overflow-hidden border-4 transition-all ${
                      selectedImage === idx ? 'border-blue-500 shadow-lg' : 'border-transparent hover:border-slate-200'
                    }`}
                  >
                    <img src={img} alt="Product Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <div className="space-y-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">{product.category}</span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">{product.name}</h1>
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    product.stockStatus === 'In Stock' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {product.stockStatus}
                  </div>
                  {product.isFairlyUsed && (
                    <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      Fairly Used
                    </span>
                  )}
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl font-extrabold text-slate-900">{formatPrice(product.price)}</span>
                  {product.oldPrice && (
                    <span className="text-xl text-slate-400 line-through">{formatPrice(product.oldPrice)}</span>
                  )}
                </div>
                <p className="text-slate-500 text-sm mt-2">+ Delivery based on location</p>
              </div>

              <div className="space-y-6 border-y border-slate-100 py-8 mb-8">
                <h3 className="font-bold text-slate-900">Product Highlights</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                      <div className="bg-blue-100 p-1 rounded-full text-blue-600">
                        <Check className="w-3 h-3" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-slate-600 leading-relaxed mb-10">{product.description}</p>

              <div className="mt-auto flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 text-lg"
                >
                  Buy Now <ShoppingCart className="w-5 h-5" />
                </button>
                <a
                  href={`${CONTACT_INFO.whatsapp}?text=Hi Marvorel, I'm interested in the ${product.name}. Is it available?`}
                  target="_blank"
                  className="flex-1 py-5 bg-green-500 text-white font-bold rounded-2xl hover:bg-green-600 transition-all shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 text-lg"
                >
                  Inquiry <MessageCircle className="w-5 h-5" />
                </a>
              </div>

              {/* Trust Features */}
              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-slate-100 pt-8">
                <div className="text-center">
                  <ShieldCheck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-[10px] font-bold text-slate-900 uppercase">Original Product</p>
                </div>
                <div className="text-center">
                  <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-[10px] font-bold text-slate-900 uppercase">Fast Shipping</p>
                </div>
                <div className="text-center">
                  <RefreshCw className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-[10px] font-bold text-slate-900 uppercase">Warranty Covered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
