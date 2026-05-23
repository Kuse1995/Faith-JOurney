
import React, { useState } from 'react';
import { CreditCard, Phone, ShieldCheck, Loader2 } from 'lucide-react';

interface Props {
  onPaymentSuccess: () => void;
}

const PaymentGateway: React.FC<Props> = ({ onPaymentSuccess }) => {
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate Lenco Payment Gateway processing
    setTimeout(() => {
      setStep('success');
      setTimeout(onPaymentSuccess, 2000);
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto my-12 p-8">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-amber-900 mb-4">Choose Your Plan</h2>
        <p className="text-amber-700">Unlock unlimited games, stories, and the AI Bible Buddy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <PlanCard 
          title="Monthly Explorer"
          price="$9.99"
          features={['Unlimited Games', 'Weekly New Stories', 'Basic Bible Buddy']}
        />
        <PlanCard 
          title="Annual Guardian"
          price="$79.99"
          features={['Everything in Monthly', '2 Months Free', 'Priority Bible Buddy', 'Downloadable Worksheets']}
          featured
        />
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-amber-200">
        <div className="flex items-center gap-3 mb-6">
          <img src="https://picsum.photos/id/1/40/40" alt="Lenco" className="rounded-lg bg-blue-100 p-1" />
          <h3 className="text-xl font-bold">Lenco Mobile Money</h3>
        </div>

        {step === 'selection' && (
          <form onSubmit={handlePay} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Select Network</label>
              <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-blue-400 outline-none">
                <option>MTN MoMo</option>
                <option>Airtel Money</option>
                <option>Telecel Cash</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  required
                  type="tel" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="024 XXX XXXX"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-blue-400 outline-none"
                />
              </div>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2">
              <ShieldCheck size={20} />
              Pay via Lenco Checkout
            </button>
          </form>
        )}

        {step === 'processing' && (
          <div className="py-12 text-center space-y-4">
            <Loader2 className="mx-auto text-blue-600 animate-spin" size={60} />
            <p className="text-xl font-medium text-gray-700">Waiting for Mobile Money Prompt...</p>
            <p className="text-sm text-gray-500 italic">Please check your phone and enter your PIN to authorize the payment.</p>
          </div>
        )}

        {step === 'success' && (
          <div className="py-12 text-center space-y-4 animate-bounce">
            <div className="mx-auto w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <ShieldCheck size={40} />
            </div>
            <p className="text-2xl font-bold text-green-700">Payment Successful!</p>
            <p className="text-gray-600">Taking you to your dashboard...</p>
          </div>
        )}
      </div>
    </div>
  );
};

const PlanCard: React.FC<{ title: string, price: string, features: string[], featured?: boolean }> = ({ title, price, features, featured }) => (
  <div className={`p-8 rounded-3xl border-4 ${featured ? 'border-amber-400 bg-amber-50 scale-105 shadow-xl' : 'border-amber-100 bg-white shadow-md'}`}>
    {featured && <span className="bg-amber-400 text-white text-xs font-bold px-3 py-1 rounded-full absolute -top-3 left-1/2 -translate-x-1/2">BEST VALUE</span>}
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <div className="text-4xl font-bold mb-6">{price}</div>
    <ul className="space-y-3 mb-8">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
          <div className="w-2 h-2 rounded-full bg-amber-400" /> {f}
        </li>
      ))}
    </ul>
  </div>
);

export default PaymentGateway;
