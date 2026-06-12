import { Search, Bell, Menu, Calendar } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export function TopNavbar() {
  const location = useLocation();
  const isHealthInsights = location.pathname === '/health-insights';

  return (
    <div className="h-[80px] bg-white/80 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-6 border-b border-slate-200/50 shadow-sm">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-lg lg:hidden">
          <Menu className="w-6 h-6 text-slate-600" />
        </button>
        {isHealthInsights ? (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
              Health Insights
            </h2>
            <p className="text-sm text-slate-500 font-medium">Track, analyze and improve your health with AI-powered insights</p>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              Welcome back, Priya Sharma! <span className="text-xl">👋</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">Here's your health overview for today.</p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search symptoms, doctors, reports..." 
            className="w-[320px] bg-slate-50 border border-slate-200 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative p-2.5 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm text-slate-600">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>

          {/* Messages */}
          <button className="relative p-2.5 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm text-slate-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          
          {/* Profile Picture */}
          <div className="flex items-center gap-2 ml-2 pl-4 border-l border-slate-200">
            <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" 
                alt="User" 
                className="w-10 h-10 rounded-full border border-slate-200 object-cover"
            />
            <div className="hidden xl:block">
              <p className="text-sm font-semibold text-slate-800 leading-tight">Priya Sharma</p>
              <p className="text-xs text-slate-500 font-medium">View Profile</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
