import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  Brain, HeartPulse, Zap
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { cn } from '../lib/utils';

export function HealthIntelligence() {
  const [activeRiskId, setActiveRiskId] = useState('heart');

  const risks = [
    { id: 'heart', name: 'Heart Risk Index', score: 18, color: 'text-green-400 bg-green-500/10 border-green-500/20', status: 'Low Risk', details: 'Cardio indices are stable. Blood vessel stiffness: Minimal. Ejection fraction: Optimal.' },
    { id: 'diabetes', name: 'Diabetes Risk Score', score: 34, color: 'text-green-400 bg-green-500/10 border-green-500/20', status: 'Low Risk', details: 'Fasting glucose and HbA1c ratios predict low insulin resistance risk.' },
    { id: 'kidney', name: 'Kidney Health Score', score: 12, color: 'text-green-400 bg-green-500/10 border-green-500/20', status: 'Optimal', details: 'eGFR and creatinine clearance rates indicate optimal kidney filtering capacity.' },
    { id: 'mental', name: 'Stress / Mental Load', score: 48, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20', status: 'Moderate', details: 'Mild cortisol surges detected in sleep logs. Sleep latency: Optimal but consistency could improve.' }
  ];

  // 30 day forecast projections
  const forecastData = [
    { day: 'Day 1', score: 82 },
    { day: 'Day 5', score: 82.5 },
    { day: 'Day 10', score: 83.1 },
    { day: 'Day 15', score: 84.5 },
    { day: 'Day 20', score: 85 },
    { day: 'Day 25', score: 85.8 },
    { day: 'Day 30', score: 86.2 }
  ];

  const selectedRisk = risks.find(r => r.id === activeRiskId) || risks[0];

  return (
    <MainLayout>
      <div className="space-y-6 pb-10 bg-[#070b19] p-6 rounded-3xl border border-slate-800 text-white min-h-[calc(100vh-100px)]">
        
        {/* HUD Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 flex items-center gap-2 tracking-tight uppercase">
              <Brain className="w-6 h-6 text-cyan-400 animate-pulse" />
              Futuristic AI Health Intelligence Center
            </h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Predictive Diagnostics & Longitudinal Simulation Engine</p>
          </div>

          <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold px-3 py-1.5 rounded-full uppercase tracking-widest font-mono shadow-[0_0_12px_rgba(34,211,238,0.2)] animate-pulse">
            MediBot Core: Online
          </span>
        </div>

        {/* HUD Layout Splits */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Panel: Risk matrix */}
          <div className="bg-[#0b132b]/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl backdrop-blur-md">
            <h3 className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-xs uppercase tracking-widest border-b border-slate-800 pb-2">AI Risk Prediction Matrix</h3>
            
            <div className="space-y-3">
              {risks.map((r) => (
                <div 
                  key={r.id}
                  onClick={() => setActiveRiskId(r.id)}
                  className={cn(
                    "p-3.5 rounded-xl cursor-pointer border transition-all flex items-center justify-between",
                    activeRiskId === r.id 
                      ? 'bg-slate-800/40 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)] scale-[1.01]' 
                      : 'bg-[#0f1b3a]/40 border-slate-850 hover:border-slate-700'
                  )}
                >
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-200">{r.name}</h4>
                    <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded mt-1.5 inline-block uppercase tracking-wider", r.color)}>
                      {r.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black font-mono text-cyan-400">{r.score}%</span>
                    <p className="text-[8px] text-slate-400 uppercase tracking-widest mt-0.5">Risk Rating</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Panel: 3D Holographic Cardiac Scan (Animated Vector representation) */}
          <div className="bg-[#0b132b]/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-md flex flex-col justify-between h-[380px] lg:h-auto">
            <div>
              <h3 className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-xs uppercase tracking-widest border-b border-slate-800 pb-2">Holographic Biometrics</h3>
              <p className="text-[9px] text-slate-400 uppercase font-semibold mt-1 tracking-wider">Simulation model: {selectedRisk.name}</p>
            </div>

            {/* Glowing neon vector heart scan */}
            <div className="flex-1 my-4 bg-[#050814]/50 border border-slate-850 rounded-xl relative overflow-hidden flex items-center justify-center">
              
              {/* Radar Grid overlays */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none"></div>

              {/* Heart Wireframe Graphic */}
              <div className="relative w-28 h-28 flex items-center justify-center">
                
                {/* Simulated pulsing neon circles */}
                <div className="absolute w-28 h-28 border border-cyan-500/20 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                <div className="absolute w-20 h-20 border border-purple-500/30 rounded-full animate-pulse"></div>

                {/* SVG heart pulse glowing icon */}
                <HeartPulse className="w-14 h-14 text-cyan-400 filter drop-shadow-[0_0_12px_rgba(34,211,238,0.7)] animate-bounce" />
              </div>

              {/* HUD readout labels */}
              <div className="absolute top-2 left-2 font-mono text-[8px] text-cyan-500 space-y-0.5">
                <div>SYS: 120 mmHg</div>
                <div>DIA: 80 mmHg</div>
                <div>HR: 72 BPM</div>
              </div>
              
              <div className="absolute bottom-2 right-2 font-mono text-[8px] text-purple-400 space-y-0.5 text-right">
                <div>eGFR: 90+ Optimal</div>
                <div>HbA1c: 5.4% Normal</div>
                <div>SpO2: 99% Stable</div>
              </div>
            </div>

            {/* Selected risk breakdown summary */}
            <div className="bg-[#050814] border border-slate-800 rounded-xl p-3 text-[10px] leading-relaxed font-semibold text-slate-400">
              <strong className="text-white block uppercase tracking-wide mb-0.5">Scan Report:</strong>
              {selectedRisk.details}
            </div>
          </div>

          {/* Right Panel: 30 day forecast area graph */}
          <div className="bg-[#0b132b]/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-md flex flex-col justify-between h-[380px] lg:h-auto">
            <div>
              <h3 className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-xs uppercase tracking-widest border-b border-slate-800 pb-2">30-Day Health Forecast</h3>
              <p className="text-[9px] text-slate-400 font-semibold mt-1 tracking-wider">Projected Health Score trajectories based on compliance logs.</p>
            </div>

            <div className="flex-1 min-h-0 w-full my-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                  <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: '#64748B' }} axisLine={false} tickLine={false} domain={[80, 90]} />
                  <Tooltip contentStyle={{ fontSize: 10, backgroundColor: '#0b132b', borderColor: '#1E293B', color: '#fff' }} />
                  <Area type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={2} fillOpacity={1} fill="url(#colorForecast)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Recommendations */}
            <div className="bg-[#050814] border border-slate-800 rounded-xl p-3.5 space-y-2.5">
              <h4 className="font-extrabold text-[10px] text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" />
                AI Health Forecast Targets
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                Maintaining Atorvastatin compliance and cardiorespiratory load target is projected to elevate your score to <strong className="text-white">86.2%</strong> by Day 30.
              </p>
            </div>
          </div>

        </div>

      </div>
    </MainLayout>
  );
}
