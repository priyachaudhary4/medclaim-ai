import { Stethoscope, CalendarPlus, Upload, ShieldCheck, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const actions = [
  {
    label: 'Symptom Checker',
    icon: Stethoscope,
    iconColor: 'text-med-primary',
    iconBg: 'bg-blue-50',
    to: '/symptom-checker'
  },
  {
    label: 'Book Appointment',
    icon: CalendarPlus,
    iconColor: 'text-indigo-500',
    iconBg: 'bg-indigo-50',
    to: '/appointments'
  },
  {
    label: 'Upload Report',
    icon: Upload,
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-50',
    to: '/medical-records'
  },
  {
    label: 'Check Claim Status',
    icon: ShieldCheck,
    iconColor: 'text-emerald-500',
    iconBg: 'bg-emerald-50',
    to: '/insurance-claims'
  },
  {
    label: 'Find Hospital',
    icon: Building2,
    iconColor: 'text-blue-500',
    iconBg: 'bg-blue-50',
    to: '/hospital-finder'
  },
  {
    label: 'Emergency Help',
    icon: () => <span className="text-red-500 font-bold text-lg leading-none">SOS</span>,
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50',
    danger: true,
    to: '/emergency-help'
  }
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div>
      <h3 className="text-base font-bold text-slate-800 mb-2 px-1">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {actions.map((action, index) => {
          const Icon = typeof action.icon === 'function' && action.icon.name !== 'LucideIcon' 
            ? action.icon 
            : action.icon as React.ElementType;
            
          return (
            <button 
              key={index}
              onClick={() => navigate(action.to)}
              className={`bg-white rounded-2xl p-3 flex flex-col items-center justify-center gap-2 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] cursor-pointer ${action.danger ? 'hover:border-red-200' : 'hover:border-blue-200'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${action.iconBg}`}>
                {typeof Icon === 'function' && Icon.name !== 'LucideIcon' ? (
                  <Icon />
                ) : (
                  <Icon className={`w-5 h-5 ${action.iconColor}`} />
                )}
              </div>
              <span className="text-[10px] font-semibold text-slate-700 text-center leading-tight">{action.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 bg-white rounded-2xl p-4 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex flex-col justify-between h-[110px]">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-[12px] font-bold text-slate-800">Health Tips for You</h4>
            <p className="text-[10px] text-slate-500 mt-0.5 mb-2">Daily tip to keep you healthy</p>
            <p className="text-[11px] font-bold text-slate-800 leading-tight">Drink at least 8 glasses of water daily</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Stay hydrated and healthy!</p>
          </div>
          <div className="w-8 h-10 flex-shrink-0 mt-2">
             <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-400">
               <path d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V16.5118C20 18.847 18.2323 20.7818 15.9189 20.9757L15 21H9L8.08107 20.9757C5.76767 20.7818 4 18.847 4 16.5118V6Z" fill="#3B82F6" fillOpacity="0.2"/>
               <path d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V11H4V6Z" fill="white" fillOpacity="0.8"/>
               <path d="M5 4L5 20M19 4L19 20" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/>
               <path d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/>
               <path d="M4 16.5C4 18.9853 6.01472 21 8.5 21H15.5C17.9853 21 20 18.9853 20 16.5" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/>
             </svg>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-3 mt-2">
          <button className="text-slate-400 hover:text-slate-600">&lt;</button>
          <div className="flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
          </div>
          <button className="text-slate-400 hover:text-slate-600">&gt;</button>
        </div>
      </div>
    </div>
  );
}
