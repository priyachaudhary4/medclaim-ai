import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  Settings as SettingsIcon, User, Bell, Shield, Globe, 
  CheckCircle, Save
} from 'lucide-react';

export function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricsSync, setBiometricsSync] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const handleSaveSettings = () => {
    setProfileSaved(true);
    setTimeout(() => {
      setProfileSaved(false);
    }, 2000);
  };

  return (
    <MainLayout>
      <div className="space-y-6 pb-10 max-w-4xl mx-auto">
        
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-blue-500" />
            Account Settings
          </h2>
          <p className="text-xs text-slate-500 font-medium">Manage your profile, preferences, notifications, and security protocols.</p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Settings Tabs Left */}
          <div className="space-y-3 bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm h-fit">
            <div className="flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-xl font-bold text-xs">
              <User className="w-4 h-4" />
              <span>Profile & Account Info</span>
            </div>
            <div className="flex items-center gap-3 p-3 text-slate-600 hover:bg-slate-50 rounded-xl font-semibold text-xs cursor-pointer">
              <Bell className="w-4 h-4 text-slate-400" />
              <span>Alert Preferences</span>
            </div>
            <div className="flex items-center gap-3 p-3 text-slate-600 hover:bg-slate-50 rounded-xl font-semibold text-xs cursor-pointer">
              <Shield className="w-4 h-4 text-slate-400" />
              <span>Security & Verification</span>
            </div>
            <div className="flex items-center gap-3 p-3 text-slate-600 hover:bg-slate-50 rounded-xl font-semibold text-xs cursor-pointer">
              <Globe className="w-4 h-4 text-slate-400" />
              <span>Language & Region</span>
            </div>
          </div>

          {/* Settings details Right */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Profile Panel */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-5">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Profile Details</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue="Priya Sharma" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue="priya.sharma@medclaim-ai.com" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Phone Number</label>
                  <input 
                    type="tel" 
                    defaultValue="+91 98765 43210" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Blood Group</label>
                  <input 
                    type="text" 
                    defaultValue="O+" 
                    disabled
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs outline-none font-medium cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Preferences Panel */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-5">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">App Preferences</h3>
              
              <div className="space-y-4">
                
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-slate-700">Push Notifications</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Receive alert notifications for upcoming consultations and medication timings.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={notificationsEnabled}
                    onChange={(e) => setNotificationsEnabled(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-350 focus:ring-blue-500 rounded"
                  />
                </div>

                <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-4">
                  <div>
                    <h4 className="font-bold text-slate-700">Wearable Biometrics Synching</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Allow MedClaim AI to query fitness logs, daily steps, and sleep cycles automatically.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={biometricsSync}
                    onChange={(e) => setBiometricsSync(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-350 focus:ring-blue-500 rounded"
                  />
                </div>

                <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-4">
                  <div>
                    <h4 className="font-bold text-slate-700">Marketing & Research Reports</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Receive general health newsletters and clinical diagnostic findings.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={marketingEmails}
                    onChange={(e) => setMarketingEmails(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-350 focus:ring-blue-500 rounded"
                  />
                </div>

              </div>
            </div>

            {/* Profile Action Bar */}
            <div className="flex items-center justify-end gap-3">
              {profileSaved && (
                <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Settings saved successfully!
                </span>
              )}
              
              <button 
                onClick={handleSaveSettings}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-xs hover:from-blue-700 hover:to-indigo-700 shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                Save Preferences
              </button>
            </div>

          </div>

        </div>

      </div>
    </MainLayout>
  );
}
