import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Stethoscope, ShieldAlert, Sparkles, Navigation, 
  Calendar, Phone, Activity, AlertTriangle, ArrowRight, CheckCircle, 
  RotateCcw, Info, User
} from 'lucide-react';
import { cn } from '../lib/utils';

// Body regions for the first step
const bodyRegions = [
  { id: 'head', label: 'Head & Neck', icon: '👤', desc: 'Headaches, sore throat, vision issues' },
  { id: 'chest', label: 'Chest & Back', icon: '🫁', desc: 'Heart, breathing, upper back pain' },
  { id: 'abdomen', label: 'Abdomen & Pelvis', icon: '⚕️', desc: 'Stomach pain, digestion issues' },
  { id: 'limbs', label: 'Arms & Legs', icon: '🦵', desc: 'Joint pain, swelling, mobility' },
  { id: 'skin', label: 'Skin & General', icon: '🩹', desc: 'Rashes, fever, fatigue' },
];

export function SymptomChecker() {
  const navigate = useNavigate();
  
  // State
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Region, 2: Input, 3: Processing, 4: Results
  const [selectedRegion, setSelectedRegion] = useState('');
  const [symptomInput, setSymptomInput] = useState('');
  const [analysisStep, setAnalysisStep] = useState(0);
  
  const examples = ["Chest pain with shortness of breath", "Constant dull headache", "High fever and chills", "Itchy red rash on arms"];
  const processingSteps = [
    "Preprocessing symptom text...",
    "Extracting clinical entities (SNOMED CT)...",
    "Querying Medical Knowledge Graph...",
    "Computing Bayesian probabilities...",
    "Finalizing clinical department mapping..."
  ];

  const handleStartAnalysis = (input: string) => {
    if (!input.trim()) return;
    setSymptomInput(input);
    setStep(3);
    setAnalysisStep(0);
  };

  // Simulate processing
  useEffect(() => {
    if (step === 3) {
      const interval = setInterval(() => {
        setAnalysisStep(prev => {
          if (prev >= processingSteps.length - 1) {
            clearInterval(interval);
            setTimeout(() => setStep(4), 600);
            return prev;
          }
          return prev + 1;
        });
      }, 700);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Simulated results based on input and region
  const getAnalysisResults = () => {
    const input = symptomInput.toLowerCase();
    const region = selectedRegion.toLowerCase();
    
    // Emergency / Chest
    if (input.includes('chest') || input.includes('pain') || region === 'chest') {
      return {
        severity: 'Critical / Emergency',
        severityColor: 'from-red-500 to-rose-600 text-white shadow-red-500/30',
        severityLevel: 'High',
        confidence: '95%',
        department: 'Cardiology',
        conditions: [
          { name: 'Angina Pectoris', probability: '92%', desc: 'Reduced blood flow to heart muscle' },
          { name: 'Myocardial Infarction', probability: '84%', desc: 'Heart attack requiring immediate care' },
          { name: 'Gastroesophageal Reflux', probability: '42%', desc: 'Acid reflux mimicking chest pain' }
        ],
        actions: [
          'Call emergency services (911) immediately if pain is crushing or radiating.',
          'Chew aspirin if advised by a medical professional.',
          'Remain seated and try to stay calm.'
        ],
        emergency: true,
        departments: [
          { name: 'Cardiology', match: 92, color: 'bg-red-500' },
          { name: 'Emergency Medicine', match: 88, color: 'bg-orange-500' },
          { name: 'Pulmonology', match: 65, color: 'bg-indigo-500' }
        ]
      };
    } 
    // Skin / Allergy
    else if (input.includes('rash') || input.includes('skin') || region === 'skin') {
      return {
        severity: 'Moderate',
        severityColor: 'from-amber-500 to-orange-500 text-white shadow-orange-500/30',
        severityLevel: 'Medium',
        confidence: '89%',
        department: 'Dermatology',
        conditions: [
          { name: 'Contact Dermatitis', probability: '85%', desc: 'Allergic skin reaction' },
          { name: 'Hives (Urticaria)', probability: '78%', desc: 'Raised, itchy welts' },
          { name: 'Eczema Flare-up', probability: '60%', desc: 'Chronic skin inflammation' }
        ],
        actions: [
          'Apply cool compress and gentle, fragrance-free moisturizers.',
          'Identify and isolate potential allergens (soaps, foods, fabrics).',
          'Take an over-the-counter antihistamine to reduce itching.'
        ],
        emergency: false,
        departments: [
          { name: 'Dermatology', match: 89, color: 'bg-amber-500' },
          { name: 'Allergy & Immunology', match: 82, color: 'bg-orange-500' },
          { name: 'General Medicine', match: 50, color: 'bg-slate-500' }
        ]
      };
    } 
    // General / Head
    else {
      return {
        severity: 'Mild to Moderate',
        severityColor: 'from-blue-500 to-indigo-600 text-white shadow-blue-500/30',
        severityLevel: 'Low',
        confidence: '82%',
        department: 'General Medicine',
        conditions: [
          { name: 'Viral Infection', probability: '81%', desc: 'Common cold or seasonal virus' },
          { name: 'Tension Headache', probability: '74%', desc: 'Stress-induced muscle contraction' },
          { name: 'Dehydration', probability: '68%', desc: 'Insufficient fluid intake' }
        ],
        actions: [
          'Stay hydrated and monitor your temperature regularly.',
          'Get plenty of rest and take over-the-counter pain relievers if advised.',
          'Consult a doctor if symptoms persist beyond 3 days.'
        ],
        emergency: false,
        departments: [
          { name: 'General Medicine', match: 82, color: 'bg-blue-500' },
          { name: 'Neurology', match: 70, color: 'bg-indigo-500' },
          { name: 'ENT', match: 45, color: 'bg-purple-500' }
        ]
      };
    }
  };

  const result = getAnalysisResults();

  return (
    <MainLayout>
      <div className="space-y-6 max-w-5xl mx-auto pb-10">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
              <div className="bg-indigo-100 p-2 rounded-xl">
                <Stethoscope className="w-6 h-6 text-indigo-600" />
              </div>
              AI Symptom Checker
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Advanced diagnostic intelligence to evaluate your symptoms instantly.</p>
          </div>
          
          {step > 1 && (
            <button 
              onClick={() => { setStep(1); setSymptomInput(''); setSelectedRegion(''); }}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg transition-all shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Start Over
            </button>
          )}
        </div>

        {/* Dynamic Content Area */}
        <div className="min-h-[500px] relative">
          <AnimatePresence mode="wait">

            {/* STEP 1: Body Region Selection */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
              >
                <div className="text-center mb-8">
                  <span className="bg-indigo-50 text-indigo-600 font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full mb-3 inline-block">Step 1 of 2</span>
                  <h3 className="text-xl font-extrabold text-slate-800">Where are you experiencing symptoms?</h3>
                  <p className="text-sm text-slate-500 font-medium mt-2">Select the primary body region to help narrow down the diagnosis.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {bodyRegions.map(region => (
                    <div 
                      key={region.id}
                      onClick={() => { setSelectedRegion(region.id); setStep(2); }}
                      className="group cursor-pointer bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-2xl p-5 text-center transition-all hover:shadow-md"
                    >
                      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{region.icon}</div>
                      <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-700">{region.label}</h4>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">{region.desc}</p>
                    </div>
                  ))}
                  <div 
                    onClick={() => { setSelectedRegion('other'); setStep(2); }}
                    className="group cursor-pointer bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-2xl p-5 text-center transition-all flex flex-col justify-center items-center h-full min-h-[140px]"
                  >
                    <h4 className="font-bold text-slate-600 text-sm">Other / Not Sure</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-1">General symptoms</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Detailed Input */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm max-w-3xl mx-auto"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <span className="bg-indigo-50 text-indigo-600 font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full mb-2 inline-block">Step 2 of 2</span>
                    <h3 className="text-xl font-extrabold text-slate-800">Describe your symptoms in detail</h3>
                  </div>
                  <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-xs font-bold text-slate-500">
                    Region: <span className="text-indigo-600 capitalize">{selectedRegion || 'General'}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <textarea 
                      rows={5}
                      value={symptomInput}
                      onChange={(e) => setSymptomInput(e.target.value)}
                      placeholder="E.g., I woke up with a sharp pain on the left side of my chest. It hurts more when I take a deep breath. I also feel slightly dizzy..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none resize-none placeholder-slate-400 font-medium leading-relaxed transition-all shadow-inner"
                    />
                  </div>

                  {/* Examples */}
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Try an example:</span>
                    <div className="flex flex-wrap items-center gap-2">
                      {examples.map((ex, i) => (
                        <button key={i} onClick={() => setSymptomInput(ex)}
                          className="bg-white hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 border border-slate-200 px-3 py-1.5 rounded-full text-xs text-slate-600 cursor-pointer font-semibold transition-all shadow-sm"
                        >
                          {ex}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleStartAnalysis(symptomInput)}
                    disabled={!symptomInput.trim()}
                    className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-extrabold py-3.5 rounded-xl hover:from-indigo-700 hover:to-blue-700 shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2 group"
                  >
                    <Sparkles className="w-4 h-4" /> Begin AI Analysis 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Processing Animation */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="bg-slate-50 border border-slate-200 rounded-3xl p-12 shadow-inner text-center max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[400px]"
              >
                <div className="relative mb-8">
                  {/* Glowing rings */}
                  <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full animate-ping" style={{ animationDuration: '2s' }}></div>
                  <div className="absolute inset-2 border-4 border-blue-500/30 rounded-full animate-ping" style={{ animationDuration: '2.5s' }}></div>
                  <div className="w-24 h-24 bg-white rounded-full border-4 border-indigo-100 shadow-xl flex items-center justify-center relative z-10">
                    <Activity className="w-10 h-10 text-indigo-600 animate-pulse" />
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-slate-800 mb-2">Analyzing Symptoms</h3>
                <p className="text-sm text-slate-500 font-medium mb-8">MedClaim AI is cross-referencing millions of medical data points.</p>
                
                {/* Stepper Pipeline */}
                <div className="w-full max-w-sm space-y-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left">
                  {processingSteps.map((stepText, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors",
                        idx < analysisStep ? "bg-emerald-500 text-white" :
                        idx === analysisStep ? "bg-indigo-500 text-white ring-4 ring-indigo-500/20" : "bg-slate-100 text-slate-400"
                      )}>
                        {idx < analysisStep ? <CheckCircle className="w-3 h-3" /> : idx + 1}
                      </div>
                      <span className={cn(
                        "text-xs font-bold transition-colors",
                        idx === analysisStep ? "text-indigo-700" :
                        idx < analysisStep ? "text-emerald-700" : "text-slate-400"
                      )}>
                        {stepText}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 4: Results Dashboard */}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Main Results Column */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Top Severity Banner */}
                  <div className={cn("rounded-3xl p-6 shadow-lg bg-gradient-to-br flex items-center justify-between", result.severityColor)}>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest opacity-80 block mb-1">Diagnosis Severity</span>
                      <h3 className="text-3xl font-black tracking-tight">{result.severity}</h3>
                      <p className="text-sm font-medium mt-1 opacity-90 flex items-center gap-1.5">
                        <Info className="w-4 h-4" /> AI Confidence Score: {result.confidence}
                      </p>
                    </div>
                    {result.emergency ? (
                      <ShieldAlert className="w-16 h-16 opacity-20" />
                    ) : (
                      <Activity className="w-16 h-16 opacity-20" />
                    )}
                  </div>

                  {/* Conditions List */}
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                    <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider border-b border-slate-100 pb-3 mb-4">Possible Conditions Identified</h4>
                    <div className="space-y-4">
                      {result.conditions.map((cond, idx) => (
                        <div key={idx} className="group flex items-center justify-between bg-slate-50 hover:bg-white rounded-2xl p-4 border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all">
                          <div className="flex-1 pr-4">
                            <div className="flex items-center gap-2 mb-1">
                              <h5 className="font-bold text-slate-800 text-sm">{cond.name}</h5>
                              {idx === 0 && <span className="bg-emerald-100 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Most Likely</span>}
                            </div>
                            <p className="text-xs text-slate-500 font-medium">{cond.desc}</p>
                          </div>
                          <div className="flex flex-col items-end flex-shrink-0">
                            <span className="text-lg font-black text-indigo-600">{cond.probability}</span>
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Match</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Actions */}
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                    <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Suggested Next Steps
                    </h4>
                    <ul className="space-y-3">
                      {result.actions.map((act, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-slate-700 font-medium leading-relaxed items-start p-3 bg-slate-50 rounded-xl">
                          <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0">
                            {idx + 1}
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Departments & Actions */}
                <div className="space-y-6">
                  
                  {/* Emergency Alert Box (Conditional) */}
                  {result.emergency && (
                    <div className="bg-red-50 border border-red-200 rounded-3xl p-6 shadow-sm text-center">
                      <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                        <AlertTriangle className="w-6 h-6" />
                      </div>
                      <h4 className="font-black text-red-700 text-lg mb-2">Immediate Care Required</h4>
                      <p className="text-xs text-red-600 font-medium mb-4">Please do not wait. Your symptoms suggest a potential medical emergency.</p>
                      <button className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4" /> Call Emergency (911)
                      </button>
                    </div>
                  )}

                  {/* Department Matches */}
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                    <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-1">Recommended Specialist</h4>
                    <p className="text-xs text-slate-400 font-medium mb-5">Departments best suited for your care</p>
                    
                    <div className="space-y-4">
                      {result.departments.map((dept, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                            <span>{dept.name}</span>
                            <span>{dept.match}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${dept.match}%` }}
                              transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                              className={cn("h-full rounded-full", dept.color)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-lg space-y-3">
                    <h4 className="font-extrabold text-sm uppercase tracking-wider mb-4 opacity-90">Take Action</h4>
                    
                    <button 
                      onClick={() => navigate(`/doctors?department=${result.department}`)}
                      className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-sm transition-colors flex items-center justify-between px-4 group"
                    >
                      <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Book Appointment</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <button 
                      onClick={() => navigate('/hospital-finder')}
                      className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl shadow-sm transition-colors flex items-center justify-between px-4 group"
                    >
                      <span className="flex items-center gap-2"><Navigation className="w-4 h-4 text-indigo-400" /> Nearest Hospital</span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button 
                      onClick={() => navigate('/ai-health-assistant')}
                      className="w-full bg-transparent hover:bg-white/5 text-indigo-300 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      <User className="w-4 h-4" /> Discuss with AI Doctor
                    </button>
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </MainLayout>
  );
}
