import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  Building2, Search, ArrowRight, ShieldCheck, Heart, Brain, Sparkles, Activity, Eye, Wind, Target, User, Baby, Smile
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getDoctors } from '../lib/doctors';

interface Department {
  name: string;
  category: 'Medical' | 'Surgical' | 'Diagnostics' | 'Specialized Care';
  icon: any;
  emoji: string;
  doctors: number;
  description: string;
  image: string;
}

export function Departments() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Medical', 'Surgical', 'Diagnostics', 'Specialized Care'];

  const doctorsList = getDoctors();

  const departmentsData: Department[] = [
    { name: 'Cardiology', category: 'Medical', icon: Heart, emoji: '❤️', doctors: doctorsList.filter(d => d.specialization === 'Cardiology').length, description: 'Comprehensive heart care, cardiovascular therapies, and arterial health.', image: 'https://images.unsplash.com/photo-1530026341218-8e3d0b803ca6?w=300&h=200&fit=crop' },
    { name: 'Neurology', category: 'Medical', icon: Brain, emoji: '🧠', doctors: doctorsList.filter(d => d.specialization === 'Neurology').length, description: 'Treatment of nervous system disorders, brain injuries, and spine conditions.', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=300&h=200&fit=crop' },
    { name: 'Orthopedics', category: 'Surgical', icon: ShieldCheck, emoji: '🦴', doctors: doctorsList.filter(d => d.specialization === 'Orthopedics').length, description: 'Bone and joint surgeries, musculoskeletal trauma rehabilitation, and implants.', image: 'https://images.unsplash.com/photo-1748407407936-2aeffd8428dd?w=300&h=200&fit=crop' },
    { name: 'Dermatology', category: 'Medical', icon: Sparkles, emoji: '✨', doctors: doctorsList.filter(d => d.specialization === 'Dermatology').length, description: 'Clinical skin treatments, allergy control, eczema remedies, and laser procedures.', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=200&fit=crop' },
    { name: 'ENT', category: 'Surgical', icon: Activity, emoji: '👂', doctors: doctorsList.filter(d => d.specialization === 'ENT').length, description: 'Surgical care for Ear, Nose, Throat, hearing aids, and sinus infections.', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=200&fit=crop' },
    { name: 'Ophthalmology', category: 'Surgical', icon: Eye, emoji: '👁️', doctors: doctorsList.filter(d => d.specialization === 'Ophthalmology').length, description: 'Laser eye correction, cataract removals, vision therapy, and prescription lenses.', image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?w=300&h=200&fit=crop' },
    { name: 'Pulmonology', category: 'Diagnostics', icon: Wind, emoji: '🫁', doctors: doctorsList.filter(d => d.specialization === 'Pulmonology').length, description: 'Chronic respiratory diseases management, asthma care, and sleep medicine.', image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=300&h=200&fit=crop' },
    { name: 'Gastroenterology', category: 'Diagnostics', icon: ShieldCheck, emoji: '🩺', doctors: doctorsList.filter(d => d.specialization === 'Gastroenterology').length, description: 'Stomach diagnostics, acid reflux treatments, colonoscopy, and digestive therapy.', image: 'https://images.unsplash.com/photo-1743767587835-7a80fe384236?w=300&h=200&fit=crop' },
    { name: 'Nephrology', category: 'Diagnostics', icon: Activity, emoji: '💧', doctors: doctorsList.filter(d => d.specialization === 'Nephrology').length, description: 'Dialysis, kidney disease management, fluid regulation, and transplants.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&h=200&fit=crop' },
    { name: 'Urology', category: 'Surgical', icon: Target, emoji: '🔬', doctors: doctorsList.filter(d => d.specialization === 'Urology').length, description: 'Urinary tract treatments, kidney stone removal, and prostate surgeries.', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=300&h=200&fit=crop' },
    { name: 'Endocrinology', category: 'Medical', icon: Sparkles, emoji: '🧬', doctors: doctorsList.filter(d => d.specialization === 'Endocrinology').length, description: 'Hormonal imbalance corrections, diabetes management, and thyroid care.', image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=300&h=200&fit=crop' },
    { name: 'Gynecology', category: 'Surgical', icon: User, emoji: '🤰', doctors: doctorsList.filter(d => d.specialization === 'Gynecology').length, description: 'Maternal health, prenatal care, women wellness checks, and family planning.', image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=300&h=200&fit=crop' },
    { name: 'Pediatrics', category: 'Medical', icon: Baby, emoji: '👶', doctors: doctorsList.filter(d => d.specialization === 'Pediatrics').length, description: 'Neonatal therapies, children immunization records, and growth assessments.', image: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=300&h=200&fit=crop' },
    { name: 'Psychiatry', category: 'Specialized Care', icon: Smile, emoji: '🧩', doctors: doctorsList.filter(d => d.specialization === 'Psychiatry').length, description: 'Mental wellness consultation, clinical therapy, depression, and ADHD care.', image: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=300&h=200&fit=crop' },
    { name: 'Oncology', category: 'Specialized Care', icon: Target, emoji: '🎗️', doctors: doctorsList.filter(d => d.specialization === 'Oncology').length, description: 'Chemotherapy, tumor removals, radiation treatments, and cancer screenings.', image: 'https://images.unsplash.com/photo-1631815587646-b85a1bb027e1?w=300&h=200&fit=crop' },
    { name: 'Dentistry', category: 'Specialized Care', icon: Smile, emoji: '🦷', doctors: doctorsList.filter(d => d.specialization === 'Dentistry').length, description: 'Orthodontics, cosmetic dental operations, root canal treatments, and cleanings.', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=300&h=200&fit=crop' }
  ];

  const filteredDepartments = departmentsData.filter(dept => {
    const matchesSearch = dept.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dept.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || dept.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <MainLayout>
      <div className="space-y-6 pb-10">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-500" />
              Medical Departments
            </h2>
            <p className="text-xs text-slate-500 font-medium">Explore specialists across all medical disciplines.</p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-[300px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search departments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-9 pr-4 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none shadow-sm font-medium"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide border-b border-slate-200/50">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDepartments.map((dept, idx) => {
            return (
              <div 
                key={idx}
                className="group bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                {/* Department Image */}
                <div className="h-40 overflow-hidden relative">
                  <img 
                    src={dept.image} 
                    alt={dept.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <span className="text-xl">{dept.emoji}</span>
                    <span className="bg-white/90 backdrop-blur-sm text-[10px] text-slate-800 font-bold px-2 py-0.5 rounded-full">
                      {dept.doctors} Doctors
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex flex-col flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-sm">{dept.name}</h3>
                    <span className="text-[9px] bg-slate-100 border border-slate-250 text-slate-500 font-bold rounded px-1.5 py-0.5 uppercase tracking-wide">
                      {dept.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-3">
                    {dept.description}
                  </p>
                  
                  {/* Card Actions */}
                  <div className="pt-4 mt-auto border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Fortis & BLK</span>
                    <Link
                      to={`/doctors?department=${dept.name}`}
                      className="text-xs text-blue-600 font-bold flex items-center gap-1 hover:text-blue-700 transition-colors"
                    >
                      View Specialists
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredDepartments.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/60">
            <p className="text-sm text-slate-400 font-medium">No departments found matching "{searchQuery}"</p>
          </div>
        )}

      </div>
    </MainLayout>
  );
}
