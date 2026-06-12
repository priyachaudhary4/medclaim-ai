import { useState } from 'react';
import { X, CreditCard, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  amount: number;
  doctorName: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentModal({ amount, doctorName, onClose, onSuccess }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');

  const handlePay = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Auto close after success
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-in zoom-in duration-500">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-800">Payment Successful!</h3>
            <p className="text-sm text-slate-500">Your consultation with Dr. {doctorName} is confirmed.</p>
            <p className="text-xs font-semibold text-slate-400">Redirecting...</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-5 flex items-center justify-between border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                Secure Checkout
              </h3>
              <button 
                onClick={onClose}
                disabled={isProcessing}
                className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 p-1.5 rounded-full transition-colors disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Summary */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Consultation Fee</p>
                  <p className="text-sm font-bold text-slate-800">Dr. {doctorName}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-blue-600">₹{amount}</p>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Select Payment Method</p>
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      paymentMethod === 'card' 
                      ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-6 h-6" />
                    <span className="text-xs font-semibold">Credit/Debit Card</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      paymentMethod === 'upi' 
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-6 h-6 font-black text-lg leading-none">UPI</div>
                    <span className="text-xs font-semibold">UPI / Wallets</span>
                  </button>
                </div>
              </div>

              {/* Mock Form */}
              {paymentMethod === 'card' ? (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                  <input type="text" placeholder="Card Number" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" defaultValue="4111 1111 1111 1111" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM/YY" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" defaultValue="12/25" />
                    <input type="text" placeholder="CVV" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" defaultValue="123" />
                  </div>
                </div>
              ) : (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                  <input type="text" placeholder="Enter UPI ID (e.g. name@okhdfcbank)" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500" defaultValue="user@upi" />
                </div>
              )}

            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50">
              <button
                onClick={handlePay}
                disabled={isProcessing}
                className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>Pay ₹{amount}</>
                )}
              </button>
              <p className="text-[10px] text-center text-slate-400 font-medium mt-3 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Payments are 100% secure and encrypted
              </p>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
