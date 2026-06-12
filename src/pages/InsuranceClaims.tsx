import { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  ShieldCheck, CheckCircle, Clock, XCircle, 
  Search, Upload, ShieldAlert, Sparkles, FileText, CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ApplyInsuranceModal } from '../components/dashboard/ApplyInsuranceModal';
import { UploadClaimModal } from '../components/dashboard/UploadClaimModal';

interface Claim {
  id: string;
  date: string;
  amount: string;
  status: 'Approved' | 'In-Review' | 'Rejected' | 'Pending Info';
  coverage: string;
  probability: string;
}

const initialClaims: Claim[] = [
  { id: 'CLM9001', date: '08 Jun 2025', amount: '₹45,000', status: 'In-Review', coverage: '92%', probability: '95%' },
  { id: 'CLM8902', date: '28 May 2025', amount: '₹12,400', status: 'Approved', coverage: '85%', probability: '100%' },
  { id: 'CLM8841', date: '15 May 2025', amount: '₹8,900', status: 'Approved', coverage: '100%', probability: '100%' },
  { id: 'CLM8799', date: '02 May 2025', amount: '₹95,000', status: 'Pending Info', coverage: '78%', probability: '64%' },
  { id: 'CLM8650', date: '12 Apr 2025', amount: '₹120,000', status: 'Approved', coverage: '95%', probability: '100%' },
  { id: 'CLM8512', date: '25 Mar 2025', amount: '₹14,500', status: 'Rejected', coverage: '0%', probability: '10%' }
];

const availablePolicies = [
  {
    id: 'pol1',
    name: 'Premium Family Floater',
    provider: 'HDFC ERGO Health',
    coverage: '₹10,00,000',
    premium: '₹850 / mo',
    features: ['Cashless at 10,000+ Hospitals', 'No Room Rent Cap', 'Maternity Cover included']
  },
  {
    id: 'pol2',
    name: 'Individual Comprehensive Care',
    provider: 'Star Health',
    coverage: '₹5,00,000',
    premium: '₹420 / mo',
    features: ['Free Annual Health Checkup', 'Ayush Treatment Covered', '100% Restoration of Sum']
  },
  {
    id: 'pol3',
    name: 'Senior Citizen Gold Plan',
    provider: 'ICICI Lombard',
    coverage: '₹7,50,000',
    premium: '₹1,200 / mo',
    features: ['Pre-existing diseases covered from day 30', 'OPD Expenses up to ₹10,000', 'Dedicated RM']
  }
];

export function InsuranceClaims() {
  const [activeView, setActiveView] = useState<'Claims' | 'Explore'>('Claims');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [claims, setClaims] = useState<Claim[]>(() => {
    const saved = localStorage.getItem('ai-health-claims');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialClaims;
      }
    }
    return initialClaims;
  });

  useEffect(() => {
    localStorage.setItem('ai-health-claims', JSON.stringify(claims));
  }, [claims]);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const stats = [
    { label: 'Total Claims', value: claims.length.toString(), change: '+2 this month', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { label: 'Approved Claims', value: claims.filter(c => c.status === 'Approved').length.toString(), change: 'Recently Updated', icon: CheckCircle, color: 'text-green-600 bg-green-50 border-green-100' },
    { label: 'Pending Review', value: claims.filter(c => c.status === 'In-Review' || c.status === 'Pending Info').length.toString(), change: 'Avg 3 days turnaround', icon: Clock, color: 'text-yellow-600 bg-yellow-50 border-yellow-100' },
    { label: 'Rejected Claims', value: claims.filter(c => c.status === 'Rejected').length.toString(), change: 'Eligible for appeal', icon: XCircle, color: 'text-red-600 bg-red-50 border-red-100' }
  ];

  const filteredClaims = claims.filter(c => 
    c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApply = (policyName: string) => {
    setIsApplyModalOpen(false);
    
    const appliedPolicy = availablePolicies.find(p => p.name === policyName);
    if (appliedPolicy) {
      const newClaim: Claim = {
        id: `POL${Math.floor(Math.random() * 9000) + 1000}`,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
        amount: appliedPolicy.premium.split(' ')[0],
        status: 'Approved',
        coverage: 'Active',
        probability: '100%'
      };
      setClaims([newClaim, ...claims]);
    }

    setSelectedPolicy(null);
    showToast(`Successfully enrolled in ${policyName}!`);
  };

  const handleUploadClaim = (amount: string) => {
    setIsUploadModalOpen(false);
    const newClaim: Claim = {
      id: `CLM${Math.floor(Math.random() * 9000) + 1000}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
      amount,
      status: 'In-Review',
      coverage: 'TBD',
      probability: 'Pending'
    };
    setClaims([newClaim, ...claims]);
    showToast(`Claim ${newClaim.id} submitted for review.`);
  };

  const handleDownloadClaim = (claim: Claim) => {
    // Generate a mock text file content for the claim
    const fileContent = `INSURANCE CLAIM DOCUMENT\n\nClaim ID: ${claim.id}\nSubmit Date: ${claim.date}\nAmount: ${claim.amount}\nStatus: ${claim.status}\nCoverage: ${claim.coverage}\nApproval Probability: ${claim.probability}\n\n--- DETAILS ---\nThis is an auto-generated mock claim document.`;
    
    // Create a blob and trigger download
    const blob = new Blob([fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Claim_${claim.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(`Downloaded document for claim ${claim.id}`);
  };

  return (
    <MainLayout>
      <div className="space-y-6 pb-10 relative">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-500" />
              Insurance & Claims
            </h2>
            <p className="text-xs text-slate-500 font-medium">Verify your medical policies, analyze approvals, and submit claims.</p>
          </div>

          {activeView === 'Claims' && (
            <button 
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs cursor-pointer shadow-md transition-all"
            >
              <Upload className="w-4 h-4" />
              Upload New Claim
            </button>
          )}
        </div>

        {/* View Toggle Tabs */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-2 shadow-sm flex items-center gap-2 max-w-md">
          {(['Claims', 'Explore'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={cn(
                "flex-1 text-center py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2",
                activeView === view
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              {view === 'Claims' ? <FileText className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              {view === 'Claims' ? 'My Claims Ledger' : 'Explore Policies'}
            </button>
          ))}
        </div>

        {activeView === 'Claims' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm flex items-center gap-4">
                    <div className={cn("p-3 rounded-xl flex-shrink-0", stat.color)}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">{stat.label}</span>
                      <span className="text-xl font-extrabold text-slate-800 mt-0.5 block">{stat.value}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{stat.change}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Main Content Split Layout */}
            <div className="flex flex-col lg:flex-row gap-6">
              
              {/* Left Panel: Ledger Table */}
              <div className="flex-1 bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Claims Ledger</h3>
                    
                    {/* Search Table */}
                    <div className="relative w-full sm:w-[220px]">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="Search Claim ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none font-medium"
                      />
                    </div>
                  </div>

                  {/* Table wrapper */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[9px]">
                          <th className="p-4">Claim ID</th>
                          <th className="p-4">Submit Date</th>
                          <th className="p-4">Claim Amount</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Coverage</th>
                          <th className="p-4">Probability</th>
                          <th className="p-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredClaims.map((claim) => (
                          <tr key={claim.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                            <td className="p-4 font-bold text-slate-800">{claim.id}</td>
                            <td className="p-4 text-slate-500 font-medium">{claim.date}</td>
                            <td className="p-4 font-bold text-slate-800">{claim.amount}</td>
                            <td className="p-4">
                              <span className={cn(
                                "px-2 py-0.5 rounded-full text-[10px] font-bold border",
                                claim.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-200' :
                                claim.status === 'In-Review' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                claim.status === 'Rejected' ? 'bg-red-50 text-red-600 border-red-200' :
                                'bg-orange-50 text-orange-700 border-orange-200'
                              )}>
                                {claim.status}
                              </span>
                            </td>
                            <td className="p-4 text-slate-700 font-semibold">{claim.coverage}</td>
                            <td className="p-4 font-mono font-bold text-slate-600">{claim.probability}</td>
                            <td className="p-4 text-right">
                              <button 
                                onClick={() => handleDownloadClaim(claim)}
                                className="text-xs text-blue-600 font-bold hover:text-blue-700 cursor-pointer"
                              >
                                View File
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {filteredClaims.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-sm text-slate-400 font-medium">No claims records matched your search query.</p>
                  </div>
                )}
              </div>

              {/* Right Panel: Claims Insights Side Panel */}
              <div className="w-full lg:w-[320px] xl:w-[350px] space-y-6">
                
                {/* Fraud Score Circular Gauge */}
                <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">AI Fraud Detection</h4>
                    <Sparkles className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative flex items-center justify-center flex-shrink-0">
                      <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-green-500 flex items-center justify-center text-xs font-extrabold text-slate-800">
                        2.4%
                      </div>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-700 text-xs">Risk Index: Extremely Low</h5>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-medium">
                        This claim contains highly consistent medical coding alignment. Fraud prediction index: Normal.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Claim Prediction Panel */}
                <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Claim Prediction Panel</h4>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Clinical Match Rate</span>
                        <span className="text-blue-600">96%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full" style={{ width: '96%' }}></div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Approval Likelihood</span>
                        <span className="text-blue-600">92%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full" style={{ width: '92%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Missing Documents Alert */}
                <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-orange-700">
                    <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                    <h4 className="font-bold text-xs uppercase tracking-wider">Missing Documents Alert</h4>
                  </div>
                  <p className="text-[10px] text-orange-600 leading-relaxed font-medium">
                    Claim CLM8799 is pending a primary care prescription slip. Upload it now to resume the approval process.
                  </p>
                  <button className="w-full bg-white hover:bg-orange-100/50 border border-orange-200 text-orange-700 font-bold py-2 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm">
                    <FileText className="w-4 h-4" />
                    Submit Prescription Slip
                  </button>
                </div>

                {/* Status Timeline */}
                <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Active Claim Timeline</h4>
                  
                  <div className="relative pl-6 space-y-5 border-l border-slate-100 ml-2 py-1">
                    
                    {/* Step 1 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full bg-green-500 text-white flex items-center justify-center text-[9px] font-extrabold border-4 border-white shadow-sm">✓</span>
                      <div className="text-xs">
                        <h5 className="font-bold text-slate-800">Claim Registered</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">08 Jun, 10:15 AM</p>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[9px] font-extrabold border-4 border-white shadow-sm">✓</span>
                      <div className="text-xs">
                        <h5 className="font-bold text-slate-800">AI Medical Audit Audit Completed</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">08 Jun, 10:20 AM</p>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[9px] font-extrabold border-4 border-white shadow-sm animate-pulse">●</span>
                      <div className="text-xs">
                        <h5 className="font-bold text-slate-800">Final Policy Approval</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">Pending Underwriter review</p>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-6">
              <h3 className="font-bold text-slate-800 text-lg">Marketplace</h3>
              <p className="text-sm text-slate-500">Browse curated health insurance plans based on your profile.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {availablePolicies.map((pol) => (
                <div key={pol.id} className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 border border-blue-100">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">{pol.provider}</span>
                      <h4 className="font-extrabold text-slate-800 text-lg leading-tight">{pol.name}</h4>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Coverage</span>
                        <span className="font-bold text-slate-800">{pol.coverage}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Premium</span>
                        <span className="font-bold text-blue-600">{pol.premium}</span>
                      </div>
                    </div>

                    <div className="pt-4 space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Key Features</span>
                      {pol.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100">
                    <button 
                      onClick={() => {
                        setSelectedPolicy(pol);
                        setIsApplyModalOpen(true);
                      }}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:shadow-md transition-all cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {isApplyModalOpen && selectedPolicy && (
        <ApplyInsuranceModal 
          policy={selectedPolicy}
          onClose={() => setIsApplyModalOpen(false)}
          onApply={handleApply}
        />
      )}

      {isUploadModalOpen && (
        <UploadClaimModal 
          onClose={() => setIsUploadModalOpen(false)}
          onSubmit={handleUploadClaim}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 fade-in duration-300 z-50">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

    </MainLayout>
  );
}
