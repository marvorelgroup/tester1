
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 px-4">
        <div className="max-w-xl mx-auto text-center bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100">
          <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Your cart is empty</h2>
          <p className="text-slate-500 mb-10 text-lg">Looks like you haven't added anything to your cart yet.</p>
          <Link
            to="/shop"
            className="inline-block px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 text-lg"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-12 flex items-center gap-4">
          Shopping Cart <span className="text-lg bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{cartCount} items</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-200 flex flex-col sm:flex-row gap-6 items-center hover:shadow-lg transition-shadow">
                <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <Link to={`/product/${item.id}`} className="hover:text-blue-600 transition-colors">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{item.name}</h3>
                  </Link>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-4">{item.category}</p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:text-blue-600 text-slate-500 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:text-blue-600 text-slate-500 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="text-center sm:text-right space-y-4">
                  <p className="text-2xl font-black text-slate-900">{formatPrice(item.price * item.quantity)}</p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 sticky top-32">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-8 pb-4 border-b border-slate-100">Order Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-bold">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-xs font-bold uppercase text-blue-600">Calculated at Checkout</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                  <span className="text-xl font-bold text-slate-900">Total</span>
                  <span className="text-3xl font-black text-blue-600">{formatPrice(cartTotal)}</span>
                </div>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-lg shadow-lg"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>
              <p className="mt-6 text-center text-xs text-slate-400 uppercase font-bold tracking-widest">
                Secure SSL Encryption Enabled
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
