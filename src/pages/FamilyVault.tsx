import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Plus, FileText, Calendar, Clock, Activity, Heart,
  Shield, Pill, Phone, Mail, Edit3, Trash2, Upload, Download,
  ChevronRight, Star, AlertCircle, CheckCircle, X, User
} from 'lucide-react';
import { cn } from '../lib/utils';

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  gender: string;
  bloodGroup: string;
  photo: string;
  phone: string;
  email: string;
  healthScore: number;
  conditions: string[];
  allergies: string[];
  recordsCount: number;
  activeClaims: number;
  lastCheckup: string;
  meds: { name: string; dose: string; frequency: string; status: 'active' | 'completed' }[];
  records: { name: string; date: string; type: string; size: string }[];
  appointments: { doctor: string; spec: string; date: string; status: 'upcoming' | 'completed' | 'cancelled' }[];
}

const initialMembers: FamilyMember[] = [
  {
    id: 'm1',
    name: 'Priya Sharma',
    relation: 'Self',
    age: 28,
    gender: 'Female',
    bloodGroup: 'O+',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    phone: '+91 98765 43210',
    email: 'priya.sharma@email.com',
    healthScore: 82,
    conditions: ['Mild Hypertension'],
    allergies: ['Penicillin'],
    recordsCount: 5,
    activeClaims: 2,
    lastCheckup: '02 Jun 2025',
    meds: [
      { name: 'Atorvastatin', dose: '10mg', frequency: 'Once daily', status: 'active' },
      { name: 'Lisinopril', dose: '5mg', frequency: 'Once daily', status: 'active' },
    ],
    records: [
      { name: 'Blood Test Report', date: '02 Jun 2025', type: 'Lab Report', size: '2.4 MB' },
      { name: 'Chest X-Ray Diagnostic', date: '28 May 2025', type: 'Imaging', size: '5.1 MB' },
      { name: 'ECG Report', date: '10 May 2025', type: 'Cardiology', size: '1.2 MB' },
    ],
    appointments: [
      { doctor: 'Dr. Rajesh Mehta', spec: 'Cardiology', date: '12 Jun 2025', status: 'upcoming' },
      { doctor: 'Dr. Anita Verma', spec: 'General Medicine', date: '28 May 2025', status: 'completed' },
    ],
  },
  {
    id: 'm2',
    name: 'Ramesh Sharma',
    relation: 'Father',
    age: 58,
    gender: 'Male',
    bloodGroup: 'B+',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    phone: '+91 98123 45678',
    email: 'ramesh.sharma@email.com',
    healthScore: 68,
    conditions: ['Type 2 Diabetes', 'Hypertension'],
    allergies: ['Sulfa drugs'],
    recordsCount: 12,
    activeClaims: 1,
    lastCheckup: '08 Jun 2025',
    meds: [
      { name: 'Metformin', dose: '500mg', frequency: 'Twice daily', status: 'active' },
      { name: 'Amlodipine', dose: '5mg', frequency: 'Once daily', status: 'active' },
      { name: 'Aspirin', dose: '75mg', frequency: 'Once daily', status: 'active' },
    ],
    records: [
      { name: 'Lipid Profile Report', date: '22 May 2025', type: 'Lab Report', size: '1.9 MB' },
      { name: 'HbA1c Diabetes Ledger', date: '10 May 2025', type: 'Lab Report', size: '2.1 MB' },
    ],
    appointments: [
      { doctor: 'Dr. Vikram Singh', spec: 'General Medicine', date: '20 Jun 2025', status: 'upcoming' },
      { doctor: 'Dr. Pradeep Nair', spec: 'Endocrinology', date: '10 May 2025', status: 'completed' },
    ],
  },
  {
    id: 'm3',
    name: 'Sunita Sharma',
    relation: 'Mother',
    age: 54,
    gender: 'Female',
    bloodGroup: 'A+',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    phone: '+91 97654 32109',
    email: 'sunita.sharma@email.com',
    healthScore: 75,
    conditions: ['Hypothyroidism'],
    allergies: [],
    recordsCount: 8,
    activeClaims: 0,
    lastCheckup: '15 Apr 2025',
    meds: [
      { name: 'Levothyroxine', dose: '50mcg', frequency: 'Once morning', status: 'active' },
    ],
    records: [
      { name: 'Thyroid Assessment Slip', date: '15 Apr 2025', type: 'Lab Report', size: '1.4 MB' },
    ],
    appointments: [
      { doctor: 'Dr. Seema Joshi', spec: 'Endocrinology', date: '15 Jul 2025', status: 'upcoming' },
    ],
  },
  {
    id: 'm4',
    name: 'Aarav Sharma',
    relation: 'Son',
    age: 6,
    gender: 'Male',
    bloodGroup: 'O+',
    photo: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&h=150&fit=crop&crop=face',
    phone: 'N/A',
    email: 'N/A',
    healthScore: 94,
    conditions: [],
    allergies: ['Peanuts'],
    recordsCount: 4,
    activeClaims: 0,
    lastCheckup: '12 May 2025',
    meds: [
      { name: 'Multivitamin Syrup', dose: '5ml', frequency: 'Once daily', status: 'active' },
    ],
    records: [
      { name: 'Immunization Record', date: '12 May 2025', type: 'Vaccination', size: '0.5 MB' },
      { name: 'Pediatric Growth Chart', date: '12 May 2025', type: 'Report', size: '0.8 MB' },
    ],
    appointments: [
      { doctor: 'Dr. Kavita Rao', spec: 'Pediatrics', date: '12 Aug 2025', status: 'upcoming' },
    ],
  },
];

type TabType = 'overview' | 'records' | 'appointments' | 'medications';

export function FamilyVault() {
  const [members, setMembers] = useState<FamilyMember[]>(initialMembers);
  const [selectedId, setSelectedId] = useState('m1');
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRelation, setNewMemberRelation] = useState('');
  const [newMemberAge, setNewMemberAge] = useState('');

  const activeMember = members.find(m => m.id === selectedId) || members[0];

  const handleAddMember = () => {
    if (!newMemberName || !newMemberRelation || !newMemberAge) return;
    const newMember: FamilyMember = {
      id: `m${Date.now()}`,
      name: newMemberName,
      relation: newMemberRelation,
      age: parseInt(newMemberAge),
      gender: 'Unknown',
      bloodGroup: 'Unknown',
      photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(newMemberName)}&background=6366f1&color=fff&size=150`,
      phone: 'N/A',
      email: 'N/A',
      healthScore: 85,
      conditions: [],
      allergies: [],
      recordsCount: 0,
      activeClaims: 0,
      lastCheckup: 'Not recorded',
      meds: [],
      records: [],
      appointments: [],
    };
    setMembers(prev => [...prev, newMember]);
    setSelectedId(newMember.id);
    setNewMemberName('');
    setNewMemberRelation('');
    setNewMemberAge('');
    setShowAddModal(false);
  };

  const handleDeleteMember = (id: string) => {
    if (members.length <= 1) return;
    setMembers(prev => prev.filter(m => m.id !== id));
    if (selectedId === id) setSelectedId(members[0].id);
  };

  const scoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const scoreBarColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const tabs: { id: TabType; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'records', label: `Records (${activeMember.records.length})` },
    { id: 'appointments', label: `Appointments (${activeMember.appointments.length})` },
    { id: 'medications', label: `Medications (${activeMember.meds.length})` },
  ];

  return (
    <MainLayout>
      <div className="space-y-6 pb-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
              <div className="bg-indigo-100 p-2 rounded-xl"><Users className="w-6 h-6 text-indigo-600" /></div>
              Family Health Vault
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Manage health records, appointments and medications for your entire family.</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm cursor-pointer shadow-md transition-all hover:shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Add Member
          </button>
        </div>

        {/* Member Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {members.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => { setSelectedId(member.id); setActiveTab('overview'); }}
              className={cn(
                "bg-white border rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group",
                selectedId === member.id
                  ? "border-indigo-500 shadow-lg ring-2 ring-indigo-500/20"
                  : "border-slate-200 hover:border-indigo-300 hover:shadow-md"
              )}
            >
              {selectedId === member.id && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-t-2xl" />
              )}
              <div className="relative">
                <img src={member.photo} alt={member.name} className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shadow-sm" />
                <div className={cn(
                  "absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white",
                  scoreBarColor(member.healthScore)
                )}>
                  ✓
                </div>
              </div>
              <div className="mt-3">
                <h4 className="font-bold text-slate-800 text-xs truncate max-w-[120px]">{member.name.split(' ')[0]}</h4>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">{member.relation} · {member.age}y</p>
                <p className={cn("text-xs font-extrabold mt-1", scoreColor(member.healthScore))}>{member.healthScore}/100</p>
              </div>
              {/* Delete button */}
              {member.relation !== 'Self' && (
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteMember(member.id); }}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-rose-50 hover:bg-rose-100 rounded-full"
                >
                  <X className="w-3 h-3 text-rose-500" />
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-4 gap-6"
          >
            {/* Left: Profile card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <img src={activeMember.photo} alt={activeMember.name} className="w-20 h-20 rounded-full object-cover border-4 border-indigo-100 shadow" />
                  <div className="absolute -bottom-1 -right-1 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow">
                    {activeMember.bloodGroup}
                  </div>
                </div>
                <h3 className="font-extrabold text-slate-800 text-lg mt-3">{activeMember.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{activeMember.relation} · {activeMember.gender} · {activeMember.age} yrs</p>
              </div>

              {/* Health Score */}
              <div className="bg-slate-50 rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-600">Health Score</span>
                  <span className={cn("text-sm font-extrabold", scoreColor(activeMember.healthScore))}>{activeMember.healthScore}/100</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeMember.healthScore}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={cn("h-full rounded-full", scoreBarColor(activeMember.healthScore))}
                  />
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-medium">{activeMember.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-medium truncate">{activeMember.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-medium">Last Checkup: {activeMember.lastCheckup}</span>
                </div>
              </div>

              {/* Conditions */}
              {activeMember.conditions.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Conditions</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeMember.conditions.map((c, i) => (
                      <span key={i} className="bg-rose-50 text-rose-600 border border-rose-100 text-[10px] font-bold px-2 py-0.5 rounded-full">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Allergies */}
              {activeMember.allergies.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Allergies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeMember.allergies.map((a, i) => (
                      <span key={i} className="bg-amber-50 text-amber-700 border border-amber-100 text-[10px] font-bold px-2 py-0.5 rounded-full">⚠ {a}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <div className="text-center bg-slate-50 rounded-xl p-2">
                  <p className="text-lg font-extrabold text-indigo-600">{activeMember.recordsCount}</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Records</p>
                </div>
                <div className="text-center bg-slate-50 rounded-xl p-2">
                  <p className="text-lg font-extrabold text-emerald-600">{activeMember.activeClaims}</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Claims</p>
                </div>
              </div>
            </div>

            {/* Right: Tabbed Content */}
            <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              {/* Tab Header */}
              <div className="border-b border-slate-100 px-6 pt-4">
                <div className="flex items-center gap-6">
                  {tabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "relative pb-3 text-xs font-bold transition-colors whitespace-nowrap",
                        activeTab === tab.id ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                      )}
                    >
                      {tab.label}
                      {activeTab === tab.id && (
                        <motion.div layoutId="familyTabLine" className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-600 rounded-t-full" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">

                  {/* OVERVIEW TAB */}
                  {activeTab === 'overview' && (
                    <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 text-center">
                          <FileText className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
                          <p className="text-2xl font-extrabold text-indigo-700">{activeMember.records.length}</p>
                          <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">Health Records</p>
                        </div>
                        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center">
                          <Calendar className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
                          <p className="text-2xl font-extrabold text-emerald-700">{activeMember.appointments.filter(a => a.status === 'upcoming').length}</p>
                          <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wide">Upcoming Visits</p>
                        </div>
                        <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 text-center">
                          <Pill className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                          <p className="text-2xl font-extrabold text-purple-700">{activeMember.meds.filter(m => m.status === 'active').length}</p>
                          <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wide">Active Meds</p>
                        </div>
                      </div>

                      {/* Recent Records */}
                      <div>
                        <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">Recent Records</p>
                        <div className="space-y-2">
                          {activeMember.records.slice(0, 2).map((rec, i) => (
                            <div key={i} className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="bg-blue-100 p-2 rounded-lg"><FileText className="w-4 h-4 text-blue-500" /></div>
                                <div>
                                  <p className="text-xs font-bold text-slate-800">{rec.name}</p>
                                  <p className="text-[10px] text-slate-400">{rec.type} · {rec.date}</p>
                                </div>
                              </div>
                              <button className="text-indigo-500 hover:text-indigo-700 transition-colors"><Download className="w-4 h-4" /></button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Next Appointment */}
                      {activeMember.appointments.find(a => a.status === 'upcoming') && (
                        <div>
                          <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">Next Appointment</p>
                          {(() => {
                            const next = activeMember.appointments.find(a => a.status === 'upcoming')!;
                            return (
                              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl px-4 py-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="bg-indigo-100 p-2 rounded-lg"><Calendar className="w-4 h-4 text-indigo-600" /></div>
                                  <div>
                                    <p className="text-xs font-bold text-slate-800">{next.doctor}</p>
                                    <p className="text-[10px] text-slate-500">{next.spec} · {next.date}</p>
                                  </div>
                                </div>
                                <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded-full">Upcoming</span>
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      {/* Conditions and Allergies if any */}
                      {(activeMember.conditions.length > 0 || activeMember.allergies.length > 0) && (
                        <div className="grid grid-cols-2 gap-4">
                          {activeMember.conditions.length > 0 && (
                            <div className="bg-rose-50 border border-rose-100 rounded-xl p-4">
                              <p className="text-[10px] font-extrabold uppercase tracking-wider text-rose-400 mb-2 flex items-center gap-1"><Heart className="w-3 h-3" /> Conditions</p>
                              {activeMember.conditions.map((c, i) => <p key={i} className="text-xs font-bold text-rose-700 mt-1">· {c}</p>)}
                            </div>
                          )}
                          {activeMember.allergies.length > 0 && (
                            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                              <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500 mb-2 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Allergies</p>
                              {activeMember.allergies.map((a, i) => <p key={i} className="text-xs font-bold text-amber-700 mt-1">⚠ {a}</p>)}
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* RECORDS TAB */}
                  {activeTab === 'records' && (
                    <motion.div key="records" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-700">{activeMember.records.length} Health Record{activeMember.records.length !== 1 ? 's' : ''}</p>
                        <button className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors border border-indigo-100">
                          <Upload className="w-3.5 h-3.5" /> Upload Record
                        </button>
                      </div>
                      {activeMember.records.length === 0 ? (
                        <div className="text-center py-12 text-slate-400">
                          <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
                          <p className="text-sm font-medium">No records uploaded yet</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {activeMember.records.map((rec, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                              className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 hover:border-indigo-200 transition-colors group"
                            >
                              <div className="flex items-center gap-3">
                                <div className="bg-blue-100 p-2 rounded-lg"><FileText className="w-5 h-5 text-blue-500" /></div>
                                <div>
                                  <p className="text-sm font-bold text-slate-800">{rec.name}</p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">{rec.type} · {rec.date} · {rec.size}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 text-indigo-500"><Download className="w-3.5 h-3.5" /></button>
                                <button className="p-1.5 bg-white border border-slate-200 rounded-lg hover:border-rose-300 text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* APPOINTMENTS TAB */}
                  {activeTab === 'appointments' && (
                    <motion.div key="appointments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                      <p className="text-sm font-bold text-slate-700">{activeMember.appointments.length} Appointment{activeMember.appointments.length !== 1 ? 's' : ''}</p>
                      {activeMember.appointments.length === 0 ? (
                        <div className="text-center py-12 text-slate-400">
                          <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
                          <p className="text-sm font-medium">No appointments found</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {activeMember.appointments.map((apt, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                              className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
                            >
                              <div className="flex items-center gap-3">
                                <div className={cn("p-2 rounded-lg", apt.status === 'upcoming' ? 'bg-indigo-100' : apt.status === 'completed' ? 'bg-emerald-100' : 'bg-rose-100')}>
                                  <Calendar className={cn("w-5 h-5", apt.status === 'upcoming' ? 'text-indigo-500' : apt.status === 'completed' ? 'text-emerald-500' : 'text-rose-500')} />
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-slate-800">{apt.doctor}</p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">{apt.spec} · {apt.date}</p>
                                </div>
                              </div>
                              <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full",
                                apt.status === 'upcoming' ? 'bg-indigo-100 text-indigo-700' :
                                apt.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                'bg-rose-100 text-rose-700'
                              )}>
                                {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* MEDICATIONS TAB */}
                  {activeTab === 'medications' && (
                    <motion.div key="medications" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                      <p className="text-sm font-bold text-slate-700">{activeMember.meds.length} Medication{activeMember.meds.length !== 1 ? 's' : ''}</p>
                      {activeMember.meds.length === 0 ? (
                        <div className="text-center py-12 text-slate-400">
                          <Pill className="w-10 h-10 mx-auto mb-3 opacity-30" />
                          <p className="text-sm font-medium">No medications recorded</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {activeMember.meds.map((med, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                              className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
                            >
                              <div className="flex items-center gap-3">
                                <div className="bg-purple-100 p-2 rounded-lg"><Pill className="w-5 h-5 text-purple-500" /></div>
                                <div>
                                  <p className="text-sm font-bold text-slate-800">{med.name} <span className="text-slate-400 font-medium">{med.dose}</span></p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">{med.frequency}</p>
                                </div>
                              </div>
                              <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full",
                                med.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                              )}>
                                {med.status === 'active' ? '● Active' : 'Completed'}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Add Member Modal */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowAddModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={e => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                    <User className="w-5 h-5 text-indigo-500" /> Add Family Member
                  </h3>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Full Name *</label>
                    <input
                      value={newMemberName}
                      onChange={e => setNewMemberName(e.target.value)}
                      placeholder="e.g. Rohit Sharma"
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Relation *</label>
                    <select
                      value={newMemberRelation}
                      onChange={e => setNewMemberRelation(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 bg-white"
                    >
                      <option value="">Select relation</option>
                      <option>Spouse</option>
                      <option>Father</option>
                      <option>Mother</option>
                      <option>Son</option>
                      <option>Daughter</option>
                      <option>Sibling</option>
                      <option>Grandparent</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1.5">Age *</label>
                    <input
                      type="number"
                      value={newMemberAge}
                      onChange={e => setNewMemberAge(e.target.value)}
                      placeholder="e.g. 45"
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
                    />
                  </div>
                  <button
                    onClick={handleAddMember}
                    disabled={!newMemberName || !newMemberRelation || !newMemberAge}
                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all text-sm shadow-md"
                  >
                    Add to Family Vault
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
