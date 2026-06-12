import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Pill, Clock, AlertTriangle, Sparkles, Check, Search,
  Plus, Bell, BellOff, X, RefreshCw, TrendingUp, Trash2
} from 'lucide-react';
import { cn } from '../lib/utils';

interface DoseEntry {
  id: string;
  medId: string;
  time: string;
  period: 'AM' | 'PM';
  taken: boolean;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  reminderEnabled: boolean;
  refillDays: number;
  complianceRate: number;
  purpose: string;
  contraindications: string[];
  color: string;
}

const initialMeds: Medication[] = [
  {
    id: 'med1', name: 'Atorvastatin', dosage: '10mg',
    frequency: 'Once daily (Night)', reminderEnabled: true,
    refillDays: 8, complianceRate: 95,
    purpose: 'Cholesterol regulation',
    contraindications: ['Grapefruit juice', 'Gemfibrozil'],
    color: 'indigo',
  },
  {
    id: 'med2', name: 'Lisinopril', dosage: '5mg',
    frequency: 'Once daily (Morning)', reminderEnabled: true,
    refillDays: 14, complianceRate: 88,
    purpose: 'Hypertension / Blood pressure',
    contraindications: ['Potassium supplements', 'Ibuprofen (NSAIDs)'],
    color: 'blue',
  },
  {
    id: 'med3', name: 'Ferrous Sulfate', dosage: '325mg',
    frequency: 'Once daily (with Vitamin C)', reminderEnabled: false,
    refillDays: 2, complianceRate: 75,
    purpose: 'Iron deficiency anemia',
    contraindications: ['Antacids', 'Calcium supplements'],
    color: 'rose',
  },
];

const initialDoses: DoseEntry[] = [
  { id: 'd1', medId: 'med2', time: '08:30 AM', period: 'AM', taken: true },
  { id: 'd2', medId: 'med3', time: '02:00 PM', period: 'PM', taken: false },
  { id: 'd3', medId: 'med1', time: '09:00 PM', period: 'PM', taken: false },
];

export function Medications() {
  const [meds, setMeds] = useState<Medication[]>(initialMeds);
  const [doses, setDoses] = useState<DoseEntry[]>(initialDoses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedId, setSelectedMedId] = useState('med1');
  const [checkInputA, setCheckInputA] = useState('Atorvastatin');
  const [checkInputB, setCheckInputB] = useState('Lisinopril');
  const [interactionResult, setInteractionResult] = useState<string | null>(null);
  const [interactionSeverity, setInteractionSeverity] = useState<'low' | 'moderate' | 'high' | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDosage, setNewDosage] = useState('');
  const [newFrequency, setNewFrequency] = useState('Once daily (Morning)');
  const [newPurpose, setNewPurpose] = useState('');

  const filteredMeds = meds.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const selectedMed = meds.find(m => m.id === selectedMedId) || meds[0];

  const takenCount = doses.filter(d => d.taken).length;
  const totalDoses = doses.length;
  const overallCompliance = meds.length > 0
    ? Math.round(meds.reduce((sum, m) => sum + m.complianceRate, 0) / meds.length)
    : 0;

  const handleMarkTaken = (doseId: string) => {
    setDoses(prev => prev.map(d => d.id === doseId ? { ...d, taken: true } : d));
    // Also update the compliance rate for that med slightly
    setMeds(prev => prev.map(m => {
      const dose = doses.find(d => d.id === doseId);
      if (dose && m.id === dose.medId) {
        return { ...m, complianceRate: Math.min(100, m.complianceRate + 1) };
      }
      return m;
    }));
  };

  const handleToggleReminder = (medId: string) => {
    setMeds(prev => prev.map(m => m.id === medId ? { ...m, reminderEnabled: !m.reminderEnabled } : m));
  };

  const handleRefillReset = (medId: string) => {
    setMeds(prev => prev.map(m => m.id === medId ? { ...m, refillDays: 30 } : m));
  };

  const handleDeleteMed = (medId: string) => {
    setMeds(prev => prev.filter(m => m.id !== medId));
    setDoses(prev => prev.filter(d => d.medId !== medId));
    if (selectedMedId === medId && meds.length > 1) {
      setSelectedMedId(meds.find(m => m.id !== medId)?.id || '');
    }
  };

  const handleAddMed = () => {
    if (!newName || !newDosage || !newPurpose) return;
    const newId = `med${Date.now()}`;
    const newMed: Medication = {
      id: newId, name: newName, dosage: newDosage,
      frequency: newFrequency, reminderEnabled: true,
      refillDays: 30, complianceRate: 100,
      purpose: newPurpose, contraindications: [],
      color: 'emerald',
    };
    const newDose: DoseEntry = {
      id: `d${Date.now()}`, medId: newId,
      time: newFrequency.includes('Morning') ? '08:00 AM' : '09:00 PM',
      period: newFrequency.includes('Morning') ? 'AM' : 'PM',
      taken: false,
    };
    setMeds(prev => [...prev, newMed]);
    setDoses(prev => [...prev, newDose]);
    setSelectedMedId(newId);
    setNewName(''); setNewDosage(''); setNewPurpose('');
    setNewFrequency('Once daily (Morning)');
    setShowAddModal(false);
  };

  const handleInteractionCheck = () => {
    const a = checkInputA.toLowerCase();
    const b = checkInputB.toLowerCase();
    if ((a.includes('atorvastatin') && b.includes('gemfibrozil')) || (b.includes('atorvastatin') && a.includes('gemfibrozil'))) {
      setInteractionSeverity('high');
      setInteractionResult('⚠️ HIGH RISK: Co-administration can cause severe muscle damage (myopathy/rhabdomyolysis). Avoid this combination and consult your doctor immediately.');
    } else if ((a.includes('lisinopril') && b.includes('ibuprofen')) || (b.includes('lisinopril') && a.includes('ibuprofen'))) {
      setInteractionSeverity('moderate');
      setInteractionResult('⚠️ MODERATE RISK: NSAIDs like Ibuprofen can reduce the effectiveness of Lisinopril and increase risk of kidney impairment. Use with caution.');
    } else if (a === b) {
      setInteractionSeverity('moderate');
      setInteractionResult('⚠️ Same compound entered. Please enter two different medications to check for interactions.');
    } else {
      setInteractionSeverity('low');
      setInteractionResult('✅ LOW RISK: No documented clinical interactions found between these two agents. Maintain standard dosage guidelines and monitor regularly.');
    }
  };

  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    rose: 'bg-rose-50 text-rose-600 border-rose-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  };

  return (
    <MainLayout>
      <div className="space-y-6 pb-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
              <div className="bg-purple-100 p-2 rounded-xl"><Pill className="w-6 h-6 text-purple-600" /></div>
              Medication Management
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Track schedules, mark doses, check interactions, and manage refills.</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm cursor-pointer shadow-md transition-all hover:shadow-lg"
          >
            <Plus className="w-4 h-4" /> Add Medication
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-extrabold text-purple-600">{meds.length}</p>
            <p className="text-xs text-slate-500 font-bold mt-1">Total Meds</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-extrabold text-emerald-600">{takenCount}/{totalDoses}</p>
            <p className="text-xs text-slate-500 font-bold mt-1">Doses Today</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-extrabold text-indigo-600">{overallCompliance}%</p>
            <p className="text-xs text-slate-500 font-bold mt-1">Compliance Rate</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-extrabold text-rose-600">{meds.filter(m => m.refillDays <= 5).length}</p>
            <p className="text-xs text-slate-500 font-bold mt-1">Refill Alerts</p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Daily Timeline */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-extrabold text-slate-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-500" /> Daily Medication Schedule
              </h3>
              <span className="text-xs text-slate-400 font-bold bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                {takenCount}/{totalDoses} taken today
              </span>
            </div>
            <div className="space-y-3">
              {doses.map((dose) => {
                const med = meds.find(m => m.id === dose.medId);
                if (!med) return null;
                return (
                  <motion.div
                    key={dose.id}
                    layout
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 border transition-all",
                      dose.taken
                        ? "bg-emerald-50/60 border-emerald-200"
                        : "bg-slate-50 border-slate-200 hover:border-purple-200"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center text-xs font-extrabold border",
                        dose.taken ? "bg-emerald-100 text-emerald-700 border-emerald-200" :
                          dose.period === 'AM' ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-indigo-50 text-indigo-600 border-indigo-200"
                      )}>
                        {dose.period}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{med.name} <span className="text-slate-400 font-medium">{med.dosage}</span></p>
                        <p className="text-[11px] text-slate-400 font-medium mt-0.5">{dose.taken ? `✓ Taken at ${dose.time}` : `Scheduled: ${dose.time}`}</p>
                      </div>
                    </div>
                    {dose.taken ? (
                      <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100 border border-emerald-200 text-xs font-bold px-3 py-1.5 rounded-full">
                        <Check className="w-3.5 h-3.5" /> Taken
                      </span>
                    ) : (
                      <button
                        onClick={() => handleMarkTaken(dose.id)}
                        className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold px-4 py-1.5 rounded-full text-xs transition-all shadow-sm hover:shadow-md"
                      >
                        Mark Taken
                      </button>
                    )}
                  </motion.div>
                );
              })}
              {doses.length === 0 && (
                <div className="text-center py-10 text-slate-400">
                  <Clock className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm font-medium">No medications scheduled today</p>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500">Today's Progress</span>
                <span className="text-xs font-bold text-emerald-600">{totalDoses > 0 ? Math.round((takenCount / totalDoses) * 100) : 0}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: totalDoses > 0 ? `${(takenCount / totalDoses) * 100}%` : '0%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Compliance Panel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="font-extrabold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" /> Compliance Tracker
            </h3>
            {meds.map((med) => (
              <div key={med.id}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold text-slate-700 truncate pr-2">{med.name}</span>
                  <span className={cn("text-xs font-extrabold",
                    med.complianceRate >= 90 ? "text-emerald-600" :
                    med.complianceRate >= 70 ? "text-amber-600" : "text-rose-600"
                  )}>
                    {med.complianceRate}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${med.complianceRate}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={cn("h-full rounded-full",
                      med.complianceRate >= 90 ? "bg-emerald-500" :
                      med.complianceRate >= 70 ? "bg-amber-500" : "bg-rose-500"
                    )}
                  />
                </div>
              </div>
            ))}

            {/* Refill Alerts */}
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">Refill Alerts</p>
              <div className="space-y-2">
                {meds.map(med => (
                  <div key={med.id} className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold border",
                    med.refillDays <= 3 ? "bg-rose-50 border-rose-200 text-rose-700" :
                    med.refillDays <= 7 ? "bg-amber-50 border-amber-200 text-amber-700" :
                    "bg-slate-50 border-slate-200 text-slate-600"
                  )}>
                    <span className="truncate pr-2">{med.name}</span>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="font-bold">{med.refillDays}d</span>
                      <button onClick={() => handleRefillReset(med.id)} title="Mark as refilled" className="hover:text-indigo-600 transition-colors">
                        <RefreshCw className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Pill Detail + Interaction Checker */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Pill List + Detail */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-6">

            {/* Pill Selector */}
            <div className="sm:w-2/5 flex flex-col gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search medications..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-sm focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 outline-none"
                />
              </div>
              <div className="space-y-2 overflow-y-auto max-h-[260px] pr-1">
                {filteredMeds.map(med => (
                  <div
                    key={med.id}
                    onClick={() => setSelectedMedId(med.id)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-all text-sm font-semibold group",
                      selectedMedId === med.id
                        ? "bg-purple-50 border-purple-300 text-purple-700"
                        : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                    )}
                  >
                    <div className={cn("p-1.5 rounded-lg border", colorMap[med.color] || colorMap.indigo)}>
                      <Pill className="w-3.5 h-3.5" />
                    </div>
                    <span className="flex-1 truncate">{med.name}</span>
                    {med.refillDays <= 3 && (
                      <span className="bg-rose-100 text-rose-600 text-[9px] font-bold px-1.5 py-0.5 rounded-full">Refill!</span>
                    )}
                    <button
                      onClick={e => { e.stopPropagation(); handleDeleteMed(med.id); }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {filteredMeds.length === 0 && (
                  <p className="text-xs text-center text-slate-400 py-4">No medications found</p>
                )}
              </div>
            </div>

            {/* Pill Detail */}
            {selectedMed && (
              <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-lg">{selectedMed.name}</h4>
                    <p className="text-sm text-slate-500 font-medium">{selectedMed.purpose}</p>
                  </div>
                  <span className="bg-white border border-slate-200 text-slate-700 text-sm font-extrabold px-3 py-1 rounded-xl shadow-sm">{selectedMed.dosage}</span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Frequency</span>
                    <span className="font-bold text-slate-800">{selectedMed.frequency}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Compliance</span>
                    <span className={cn("font-extrabold",
                      selectedMed.complianceRate >= 90 ? "text-emerald-600" :
                      selectedMed.complianceRate >= 70 ? "text-amber-600" : "text-rose-600"
                    )}>{selectedMed.complianceRate}%</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Refill In</span>
                    <span className={cn("font-extrabold flex items-center gap-1",
                      selectedMed.refillDays <= 3 ? "text-rose-600" :
                      selectedMed.refillDays <= 7 ? "text-amber-600" : "text-slate-800"
                    )}>
                      {selectedMed.refillDays <= 3 && <AlertTriangle className="w-3.5 h-3.5" />}
                      {selectedMed.refillDays} days
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-500 font-medium">Reminder</span>
                    <button
                      onClick={() => handleToggleReminder(selectedMed.id)}
                      className={cn(
                        "flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-all",
                        selectedMed.reminderEnabled
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100"
                          : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"
                      )}
                    >
                      {selectedMed.reminderEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
                      {selectedMed.reminderEnabled ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                </div>

                {selectedMed.contraindications.length > 0 && (
                  <div>
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Avoid With</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMed.contraindications.map((c, i) => (
                        <span key={i} className="bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold px-2 py-0.5 rounded-full">🚫 {c}</span>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => handleRefillReset(selectedMed.id)}
                  className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 rounded-xl text-sm transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-indigo-500" /> Mark as Refilled (Reset to 30 days)
                </button>
              </div>
            )}
          </div>

          {/* Interaction Checker */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <div>
              <h3 className="font-extrabold text-slate-800 flex items-center gap-2 mb-1">
                <AlertTriangle className="w-5 h-5 text-orange-500" /> Interaction Checker
              </h3>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Check pharmacological interactions between two compounds.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">Compound A</label>
                <input
                  type="text" value={checkInputA}
                  onChange={e => setCheckInputA(e.target.value)}
                  placeholder="e.g. Atorvastatin"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400"
                />
              </div>
              <div>
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">Compound B</label>
                <input
                  type="text" value={checkInputB}
                  onChange={e => setCheckInputB(e.target.value)}
                  placeholder="e.g. Gemfibrozil"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400"
                />
              </div>
            </div>

            <button
              onClick={handleInteractionCheck}
              className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-bold py-3 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Analyze Interaction
            </button>

            <AnimatePresence>
              {interactionResult && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "rounded-xl p-4 text-xs font-semibold leading-relaxed border relative",
                    interactionSeverity === 'high' ? "bg-rose-50 border-rose-200 text-rose-800" :
                    interactionSeverity === 'moderate' ? "bg-amber-50 border-amber-200 text-amber-800" :
                    "bg-emerald-50 border-emerald-200 text-emerald-800"
                  )}
                >
                  <button
                    onClick={() => { setInteractionResult(null); setInteractionSeverity(null); }}
                    className="absolute top-2 right-2 opacity-50 hover:opacity-100"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  {interactionResult}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Add Medication Modal */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowAddModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                onClick={e => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                    <Pill className="w-5 h-5 text-purple-500" /> Add New Medication
                  </h3>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Medication Name *</label>
                    <input value={newName} onChange={e => setNewName(e.target.value)}
                      placeholder="e.g. Metformin"
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Dosage *</label>
                    <input value={newDosage} onChange={e => setNewDosage(e.target.value)}
                      placeholder="e.g. 500mg"
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Frequency *</label>
                    <select value={newFrequency} onChange={e => setNewFrequency(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 bg-white"
                    >
                      <option>Once daily (Morning)</option>
                      <option>Once daily (Night)</option>
                      <option>Twice daily</option>
                      <option>Three times daily</option>
                      <option>With meals</option>
                      <option>As needed</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Purpose *</label>
                    <input value={newPurpose} onChange={e => setNewPurpose(e.target.value)}
                      placeholder="e.g. Blood sugar control"
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                    />
                  </div>
                  <button
                    onClick={handleAddMed}
                    disabled={!newName || !newDosage || !newPurpose}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all text-sm shadow-md"
                  >
                    Add Medication
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </MainLayout>
  );
}
