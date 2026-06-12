import { useState } from 'react';
import { X, ShieldCheck, HeartPulse, User } from 'lucide-react';

interface ApplyInsuranceModalProps {
  policy: any;
  onClose: () => void;
  onApply: (policyName: string) => void;
}

export function ApplyInsuranceModal({ policy, onClose, onApply }: ApplyInsuranceModalProps) {
  const [step, setStep] = useState(1);
  const [applicantName, setApplicantName] = useState('Priya Sharma');
  const [age, setAge] = useState('32');
  const [preExisting, setPreExisting] = useState('None');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = () => {
    if (step === 1) setStep(2);
    else {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        onApply(policy.name);
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 flex items-center justify-between">
          <h3 className="text-white font-bold text-lg flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            Apply for {policy.name}
          </h3>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Progress Bar */}
          <div className="flex gap-2">
            <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
            <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
          </div>

          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h4 className="font-bold text-slate-800">Primary Applicant Details</h4>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-500" />
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Age</label>
                  <input 
                    type="number" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Gender</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none appearance-none">
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                  <HeartPulse className="w-3.5 h-3.5 text-blue-500" />
                  Pre-existing Conditions
                </label>
                <input 
                  type="text" 
                  value={preExisting}
                  onChange={(e) => setPreExisting(e.target.value)}
                  placeholder="E.g., Diabetes, Hypertension, None"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          )}

          {step === 2 && !isProcessing && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 text-center py-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg">AI Underwriting Review</h4>
              <p className="text-sm text-slate-500 font-medium px-4">
                Based on your profile, you are eligible for the <strong className="text-slate-700">{policy.name}</strong> plan at <strong className="text-slate-700">{policy.premium}</strong>.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left mt-4 text-xs space-y-2">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Coverage Amount:</span>
                  <span className="font-bold text-slate-800">{policy.coverage}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Waiting Period:</span>
                  <span className="font-bold text-slate-800">30 Days</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-500 font-bold">Total Premium:</span>
                  <span className="font-bold text-blue-600">{policy.premium}</span>
                </div>
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
              <h4 className="font-bold text-slate-800">Processing Application...</h4>
              <p className="text-xs text-slate-500">Connecting to underwriting servers securely.</p>
            </div>
          )}

        </div>

        {/* Footer */}
        {!isProcessing && (
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            {step === 2 && (
              <button
                onClick={() => setStep(1)}
                className="px-6 bg-white border border-slate-200 text-slate-700 font-bold py-2.5 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-2.5 rounded-xl hover:shadow-md transition-all cursor-pointer"
            >
              {step === 1 ? 'Continue to Review' : 'Confirm & Pay First Premium'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
