import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Landmark, Phone, Smartphone, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout: React.FC = () => {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'ussd' | 'monnify'>('card');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(price);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'info') setStep('payment');
    else if (step === 'payment') setStep('success');
  };

  const handleFinish = () => {
    clearCart();
    navigate('/');
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-lg w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center space-y-8 animate-in zoom-in duration-500">
          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-25"></div>
            <div className="relative bg-white p-4 rounded-full border-4 border-green-500 shadow-lg">
              <img src="input_file_0.png" alt="Marvorel Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-extrabold text-slate-900">Order Confirmed!</h2>
            <p className="text-slate-500 text-lg">Thank you for shopping with <span className="font-bold text-blue-600">Marvorel Store</span>. We've received your order and will contact you shortly for delivery.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order ID</p>
            <p className="text-lg font-mono font-bold text-slate-900">#MV-{Math.random().toString(36).substring(2, 9).toUpperCase()}</p>
          </div>
          <button
            onClick={handleFinish}
            className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all text-lg shadow-xl shadow-slate-900/20"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Main Form */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 shadow-xl">
            <form onSubmit={handlePlaceOrder} className="space-y-8">
              {step === 'info' ? (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900">Shipping Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input required type="text" placeholder="First Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                    <input required type="text" placeholder="Last Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  </div>
                  <input required type="email" placeholder="Email Address" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  <input required type="tel" placeholder="Phone Number (WhatsApp preferred)" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  <textarea required placeholder="Delivery Address (Aba & Nationwide)" rows={3} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"></textarea>
                  <button type="submit" className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-600/30">
                    Continue to Payment <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <button type="button" onClick={() => setStep('info')} className="text-blue-600 font-bold">Edit Info</button>
                    <div className="flex-1 h-px bg-slate-100"></div>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Payment Options</h2>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { id: 'card', name: 'Debit Card', icon: CreditCard, desc: 'Securely via Paystack/Monnify' },
                      { id: 'bank', name: 'Bank Transfer', icon: Landmark, desc: 'Pay into Marvorel Corporate Account' },
                      { id: 'ussd', name: 'USSD Code', icon: Smartphone, desc: 'Quick dial from your bank' },
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id as any)}
                        className={`flex items-center gap-5 p-5 rounded-2xl border-2 transition-all text-left ${
                          paymentMethod === method.id ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <div className={`p-3 rounded-xl ${paymentMethod === method.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                          <method.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{method.name}</p>
                          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">{method.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-8">
                    <button type="submit" className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-lg shadow-lg">
                      Pay {formatPrice(cartTotal)} Now
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Summary */}
          <div className="space-y-6">
            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-6 shadow-xl">
              <h2 className="text-xl font-bold border-b border-white/10 pb-4">Payment Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-slate-400">
                  <span>Items Subtotal</span>
                  <span className="text-white font-bold">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shipping Fee</span>
                  <span className="text-white font-bold">₦2,500.00</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-lg font-bold text-slate-400">Grand Total</span>
                  <span className="text-3xl font-black text-blue-500">{formatPrice(cartTotal + 2500)}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 space-y-4">
              <h3 className="font-bold text-blue-900 flex items-center gap-2">
                <ShieldCheckIcon className="w-5 h-5" /> Secure Transaction
              </h3>
              <p className="text-sm text-blue-700 leading-relaxed">
                Your payment is encrypted and handled via secure gateways. Marvorel Store does not store your card details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShieldCheckIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
);

export default Checkout;