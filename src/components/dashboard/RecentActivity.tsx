import { FileText, Stethoscope, Shield, Activity, Pill } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const activities = [
  {
    title: 'Blood Test Report',
    date: '12 Apr 2025',
    icon: FileText,
    iconColor: 'text-blue-500',
    iconBg: 'bg-blue-50',
    badge: 'PDF',
    badgeColor: 'text-red-500 bg-red-50',
    to: '/report-analyzer'
  },
  {
    title: 'Consultation with Dr. Mehta',
    date: '10 Apr 2025',
    icon: Stethoscope,
    iconColor: 'text-emerald-500',
    iconBg: 'bg-emerald-50',
    badge: 'Completed',
    badgeColor: 'text-emerald-600 bg-emerald-100',
    to: '/medical-records'
  },
  {
    title: 'Claim Submitted',
    date: '08 Apr 2025',
    icon: Shield,
    iconColor: 'text-indigo-500',
    iconBg: 'bg-indigo-50',
    badge: 'In Review',
    badgeColor: 'text-amber-600 bg-amber-100',
    to: '/insurance-claims'
  },
  {
    title: 'X-Ray Report',
    date: '05 Apr 2025',
    icon: Activity,
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-50',
    badge: 'PDF',
    badgeColor: 'text-red-500 bg-red-50',
    to: '/report-analyzer'
  },
  {
    title: 'Prescription Uploaded',
    date: '02 Apr 2025',
    icon: Pill,
    iconColor: 'text-blue-500',
    iconBg: 'bg-blue-50',
    badge: 'PDF',
    badgeColor: 'text-red-500 bg-red-50',
    to: '/medications'
  }
];

export function RecentActivity() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 h-[240px] flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-bold text-slate-800">Recent Activity</h3>
        <button onClick={() => navigate('/medical-records')} className="text-med-primary text-[11px] font-bold hover:underline cursor-pointer">View All</button>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {activities.slice(0, 4).map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div key={index} onClick={() => navigate(activity.to)} className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1 -mx-1 rounded-lg transition-colors">
              <div className={`p-2 rounded-xl ${activity.iconBg}`}>
                <Icon className={`w-4 h-4 ${activity.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[11px] font-bold text-slate-800 truncate">{activity.title}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">{activity.date}</p>
              </div>
              <div>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${activity.badgeColor}`}>
                  {activity.badge}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
