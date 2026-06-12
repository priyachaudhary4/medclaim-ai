import { CheckCircle2, ShieldCheck, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AIHealthSummary() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 flex flex-col h-[240px] relative overflow-hidden">
      <div className="mb-2">
        <h3 className="text-base font-bold text-slate-800">AI Health Summary</h3>
        <p className="text-[11px] text-slate-500">Your health at a glance</p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 flex-1 mt-2">
        {/* Gauge Chart */}
        <div className="relative w-40 h-20 flex-shrink-0 flex items-end justify-center mb-4">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50">
            <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#E2E8F0" strokeWidth="12" strokeLinecap="round" />
            <path d="M 10 50 A 40 40 0 0 1 80 18" fill="none" stroke="#10B981" strokeWidth="12" strokeLinecap="round" className="drop-shadow-sm" />
          </svg>
          <div className="absolute bottom-0 text-center flex flex-col items-center">
            <span className="text-3xl font-bold text-slate-800 leading-none">82</span>
            <span className="text-[10px] font-medium text-slate-500 mt-1">Good Health</span>
          </div>
        </div>

        {/* Health Metrics */}
        <div className="flex-1 grid grid-cols-1 gap-2.5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <div className="flex flex-col justify-center">
              <div className="text-[11px] font-semibold text-slate-700 leading-none mb-0.5">Regular exercise</div>
              <div className="text-[10px] text-slate-500 leading-none">2-3 times per week</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <div className="flex flex-col justify-center">
              <div className="text-[11px] font-semibold text-slate-700 leading-none mb-0.5">Water intake</div>
              <div className="text-[10px] text-slate-500 leading-none">5-6 glasses per day</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-500" />
            <div className="flex flex-col justify-center">
              <div className="text-[11px] font-semibold text-slate-700 leading-none mb-0.5">Sleep</div>
              <div className="text-[10px] text-slate-500 leading-none">6-7 hours per day</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-500" />
            <div className="flex flex-col justify-center">
              <div className="text-[11px] font-semibold text-slate-700 leading-none mb-0.5">Stress Level</div>
              <div className="text-[10px] text-slate-500 leading-none">Moderate</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-start z-10">
        <button 
          onClick={() => navigate('/health-insights')}
          className="bg-med-secondary text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-med-secondary/90 transition-colors shadow-md shadow-indigo-500/20 cursor-pointer"
        >
          View Full Health Report
        </button>
      </div>

      {/* Doctor Illustration Area */}
      <div className="absolute right-0 bottom-0 w-36 h-36 hidden lg:block pointer-events-none translate-x-2">
        {/* Floating Shield */}
        <div className="absolute top-6 right-2 bg-blue-500/10 p-1.5 rounded-full z-10 backdrop-blur-sm border border-blue-200">
          <div className="bg-blue-500 rounded-full p-1 shadow-md shadow-blue-500/20">
            <ShieldCheck className="w-3 h-3 text-white" strokeWidth={3} />
          </div>
        </div>
        
        {/* Floating Heart */}
        <div className="absolute bottom-8 left-0 bg-blue-500/10 p-1.5 rounded-full z-10 backdrop-blur-sm border border-blue-200">
          <div className="bg-blue-500 rounded-full p-1.5 shadow-md shadow-blue-500/20">
            <Heart className="w-3 h-3 text-white fill-white" />
          </div>
        </div>

        <img 
          src="/doctor_girl.png" 
          alt="AI Doctor" 
          className="w-full h-full object-contain object-bottom mix-blend-multiply"
        />
      </div>
    </div>
  );
}
