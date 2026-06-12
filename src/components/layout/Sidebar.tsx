import { 
  LayoutDashboard, 
  Bot, 
  Stethoscope, 
  Building2, 
  UserRound, 
  CalendarCheck, 
  FileText, 
  ShieldCheck, 
  FileSearch, 
  LineChart, 
  Brain,
  Users, 
  Pill, 
  MapPin, 
  PhoneCall, 
  Settings,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Bot, label: 'AI Health Assistant', path: '/ai-health-assistant' },
  { icon: Stethoscope, label: 'Symptom Checker', path: '/symptom-checker' },
  { icon: Building2, label: 'Departments', path: '/departments' },
  { icon: UserRound, label: 'Doctors', path: '/doctors' },
  { icon: CalendarCheck, label: 'Appointments', path: '/appointments' },
  { icon: FileText, label: 'Medical Records', path: '/medical-records' },
  { icon: ShieldCheck, label: 'Insurance & Claims', path: '/insurance-claims' },
  { icon: FileSearch, label: 'Report Analyzer', path: '/report-analyzer' },
  { icon: LineChart, label: 'Health Insights', path: '/health-insights' },
  { icon: Users, label: 'Family Health Vault', path: '/family-vault' },
  { icon: Pill, label: 'Medications', path: '/medications' },
  { icon: MapPin, label: 'Hospital Finder', path: '/hospital-finder' },
  { icon: PhoneCall, label: 'Emergency Help', path: '/emergency-help', danger: true },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-[250px] min-w-[250px] flex-shrink-0 bg-gradient-to-b from-med-primary to-med-secondary h-screen flex flex-col text-white shadow-[10px_0_30px_rgba(11,31,109,0.15)] z-50 border-r border-white/5">
      {/* Logo Area */}
      <div className="p-4 flex items-center gap-3">
        <div className="bg-blue-500 rounded-lg p-2 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-xl tracking-tight">MedClaim AI</h1>
          <p className="text-xs text-blue-200">Your Health, Our Priority</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1 scrollbar-hide">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                isActive 
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)] text-white font-semibold" 
                  : "text-slate-300 hover:bg-white/10 hover:text-white",
                item.danger && !isActive ? "text-red-400 hover:bg-red-500/20 hover:text-red-300" : ""
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-white" : item.danger ? "" : "text-slate-400")} />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* User Profile */}
      <div className="p-4 mt-auto">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-colors mb-3">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" 
            alt="User Profile" 
            className="w-10 h-10 rounded-full border-2 border-white/20 object-cover"
          />
          <div className="flex-1 overflow-hidden">
            <h4 className="font-semibold text-sm truncate">Priya Sharma</h4>
            <p className="text-xs text-slate-400 truncate">View Profile</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
        
        <Link 
          to="/login"
          className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Link>
      </div>
    </div>
  );
}
