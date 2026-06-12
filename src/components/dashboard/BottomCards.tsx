import { ArrowRight, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const data = [
  { name: 'May 5', score: 35 },
  { name: 'May 6', score: 62 },
  { name: 'May 7', score: 51 },
  { name: 'May 8', score: 85 },
  { name: 'May 9', score: 70 },
  { name: 'May 10', score: 92 },
  { name: 'May 11', score: 85 },
];

export function BottomCards() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mt-4 lg:mt-6">
      {/* Insurance Claim Prediction Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-5 relative text-white shadow-[0_8px_30px_rgba(37,99,235,0.15)] overflow-hidden flex flex-col justify-between h-[160px]">
        <div className="relative z-10 w-[70%]">
          <h3 className="text-base font-bold mb-1">Insurance Claim Prediction</h3>
          <p className="text-[10px] text-blue-100 mb-4 opacity-90">Get AI-powered prediction before submitting your claim</p>
          
          <div className="flex items-center gap-6 mb-3">
            <div>
              <div className="text-[9px] text-blue-200 mb-0.5 tracking-wide">Approval Probability</div>
              <div className="text-xl font-bold">92%</div>
            </div>
            <div>
              <div className="text-[9px] text-blue-200 mb-0.5 tracking-wide">Estimated Claim</div>
              <div className="text-xl font-bold">₹45,000</div>
            </div>
            <div>
              <div className="text-[9px] text-blue-200 mb-0.5 tracking-wide">Risk Level</div>
              <div className="text-xs font-bold flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Low
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/insurance-claims')}
            className="bg-white text-blue-600 px-4 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 hover:bg-blue-50 transition-colors w-max cursor-pointer"
          >
            Check Claim Now <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        
        {/* Graphic Elements */}
        <div className="absolute right-0 bottom-0 w-28 h-28 opacity-90 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-xl"></div>
          <ShieldCheck className="w-20 h-20 text-white/90 drop-shadow-2xl" strokeWidth={1.5} />
          <div className="absolute -left-2 top-2 bg-white/20 p-1.5 rounded-full backdrop-blur-md">
             <div className="w-3 h-3 bg-white rounded-sm rotate-45" />
          </div>
          <div className="absolute right-2 bottom-4 w-8 h-8 bg-emerald-400 rounded-full border-[5px] border-indigo-600 shadow-xl"></div>
        </div>
      </div>

      {/* Health Insights Chart Card */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] h-[160px] flex flex-col">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <h3 className="text-[13px] font-bold text-slate-800">Health Insights</h3>
            <span className="text-[10px] text-slate-500 font-medium">— Health Score (Last 7 Days)</span>
          </div>
          <button 
            onClick={() => navigate('/health-insights')}
            className="text-med-primary text-[10px] font-medium hover:underline flex items-center gap-1 cursor-pointer"
          >
            View All Insights <ArrowRight className="w-2.5 h-2.5" />
          </button>
        </div>
        
        <div className="flex-1 w-full h-full min-h-0 -ml-5">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#94a3b8' }} dy={5} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#94a3b8' }} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
              <Area type="monotone" dataKey="score" stroke="#4F46E5" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" dot={{ r: 3, fill: '#4F46E5', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#2563EB' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
