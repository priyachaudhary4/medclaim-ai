import { Calendar, Shield, HeartPulse, FileText, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const stats = [
  {
    title: 'Upcoming Appointment',
    value: '12 May 2025',
    subValue: 'Cardiology',
    icon: Calendar,
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-100',
    linkText: 'View Appointment',
    to: '/appointments'
  },
  {
    title: 'Active Claims',
    value: '2',
    subValue: 'In Progress',
    icon: Shield,
    iconColor: 'text-blue-500',
    iconBg: 'bg-blue-100',
    linkText: 'View Claims',
    to: '/insurance-claims'
  },
  {
    title: 'Health Score',
    value: (
      <span>
        82 <span className="text-sm text-slate-500 font-normal">/100</span>
      </span>
    ),
    subValue: (
      <span className="flex items-center gap-1 text-green-500">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Good
      </span>
    ),
    icon: HeartPulse,
    iconColor: 'text-emerald-500',
    iconBg: 'bg-emerald-100',
    linkText: 'View Insights',
    to: '/health-insights'
  },
  {
    title: 'Reports',
    value: '5',
    subValue: 'Total Reports',
    icon: FileText,
    iconColor: 'text-indigo-500',
    iconBg: 'bg-indigo-100',
    linkText: 'View Reports',
    to: '/medical-records'
  }
];

export function StatCards() {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div 
            key={index} 
            className="bg-white rounded-2xl p-4 flex flex-col justify-between shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 h-[110px] border border-slate-100"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl ${stat.iconBg}`}>
                <Icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <div>
                <h3 className="text-xs font-medium text-slate-500 mb-0.5">{stat.title}</h3>
                <div className="text-lg font-bold text-slate-800 mb-0.5 leading-none">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium leading-none">{stat.subValue}</div>
              </div>
            </div>
            <div className="mt-2">
              <button 
                onClick={() => navigate(stat.to)}
                className="text-med-primary text-xs font-medium flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
              >
                {stat.linkText} <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
