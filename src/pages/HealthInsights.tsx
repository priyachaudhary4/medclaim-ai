import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  Activity, Heart, Droplet, Weight, TrendingUp, TrendingDown,
  Bot, GlassWater, Moon, BrainCircuit, ActivitySquare, AlertCircle
} from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';

const trendData = [
  { name: 'May 7', bpSystolic: 120, bpDiastolic: 80, sugar: 95, heartRate: 71 },
  { name: 'May 8', bpSystolic: 122, bpDiastolic: 82, sugar: 98, heartRate: 72 },
  { name: 'May 9', bpSystolic: 118, bpDiastolic: 79, sugar: 92, heartRate: 70 },
  { name: 'May 10', bpSystolic: 119, bpDiastolic: 80, sugar: 96, heartRate: 73 },
  { name: 'May 11', bpSystolic: 121, bpDiastolic: 81, sugar: 94, heartRate: 71 },
  { name: 'May 12', bpSystolic: 117, bpDiastolic: 78, sugar: 91, heartRate: 69 },
  { name: 'May 13', bpSystolic: 120, bpDiastolic: 80, sugar: 98, heartRate: 72 },
];

const sparklineData1 = [{val: 70}, {val: 75}, {val: 72}, {val: 80}, {val: 78}, {val: 82}];
const sparklineData2 = [{val: 23}, {val: 22.8}, {val: 22.9}, {val: 22.6}, {val: 22.5}, {val: 22.5}];
const sparklineData3 = [{val: 125}, {val: 122}, {val: 118}, {val: 121}, {val: 117}, {val: 120}];
const sparklineData4 = [{val: 105}, {val: 102}, {val: 99}, {val: 95}, {val: 92}, {val: 98}];
const sparklineData5 = [{val: 75}, {val: 74}, {val: 71}, {val: 73}, {val: 70}, {val: 72}];

const scoreBreakdown = [
  { name: 'Lifestyle', value: 28, color: '#3B82F6' },
  { name: 'Nutrition', value: 18, color: '#8B5CF6' },
  { name: 'Activity', value: 16, color: '#10B981' },
  { name: 'Sleep', value: 12, color: '#34D399' },
  { name: 'Mindfulness', value: 8, color: '#F43F5E' },
];

const tabs = ['Overview', 'Trends', 'Compare', 'Risk Analysis', 'Goals'];

export function HealthInsights() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [activeMetric, setActiveMetric] = useState<'all' | 'bp' | 'sugar' | 'hr'>('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <MainLayout>
    <div className="max-w-[1600px] mx-auto pb-10">
      
      {/* Navigation Tabs & Date */}
      <div className="flex items-center justify-between border-b border-slate-200 mb-6 pb-3 pt-1">
        <div className="flex items-center gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-3 text-sm font-semibold transition-colors ${
                activeTab === tab ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-indigo-600 rounded-t-full"
                />
              )}
            </button>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
          <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          <span className="text-sm font-medium text-slate-700">Apr 29 - May 13, 2025</span>
        </div>
      </div>


      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col space-y-6"
      >
        {/* 5 Top Metrics Row (Full Width) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 xl:gap-6">
            <MetricCard 
              icon={<Heart className="w-5 h-5 text-emerald-500" />} iconBg="bg-emerald-50"
              title="Health Score" value="82" unit="/100" status="Good" statusColor="text-emerald-500"
              trend="12 points from last week" trendUp={true} sparkData={sparklineData1} sparkColor="#10B981"
            />
            <MetricCard 
              icon={<Weight className="w-5 h-5 text-blue-500" />} iconBg="bg-blue-50"
              title="Body Mass Index" value="22.5" unit="" status="Normal" statusColor="text-blue-500"
              trend="0.5 from last month" trendUp={false} sparkData={sparklineData2} sparkColor="#3B82F6"
            />
            <MetricCard 
              icon={<Activity className="w-5 h-5 text-rose-500" />} iconBg="bg-rose-50"
              title="Blood Pressure" value="120/80" unit=" mmHg" status="Normal" statusColor="text-emerald-500"
              trend="No change" trendUp={null} sparkData={sparklineData3} sparkColor="#F43F5E"
            />
            <MetricCard 
              icon={<Droplet className="w-5 h-5 text-purple-500" />} iconBg="bg-purple-50"
              title="Blood Sugar" value="98" unit=" mg/dL" status="Normal" statusColor="text-emerald-500"
              trend="5 from last week" trendUp={false} sparkData={sparklineData4} sparkColor="#A855F7"
            />
            <MetricCard 
              icon={<ActivitySquare className="w-5 h-5 text-orange-500" />} iconBg="bg-orange-50"
              title="Heart Rate" value="72" unit=" bpm" status="Normal" statusColor="text-emerald-500"
              trend="No change" trendUp={null} sparkData={sparklineData5} sparkColor="#F97316"
            />
          </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          
          {/* LEFT COLUMN (Spans 3) */}
          <div className="xl:col-span-3 space-y-6">

          {/* Health Trends & Score Breakdown Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <motion.div variants={itemVariants} className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-800">Health Trends <span className="text-slate-400 font-medium text-sm">(Last 7 Days)</span></h3>
                <select className="text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none text-slate-600 font-medium cursor-pointer">
                  <option>7 Days</option>
                  <option>30 Days</option>
                </select>
              </div>
              {/* Metric Toggle Buttons */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <button
                  onClick={() => setActiveMetric('all')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeMetric === 'all'
                      ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  All Metrics
                </button>
                <button
                  onClick={() => setActiveMetric('bp')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeMetric === 'bp'
                      ? 'bg-blue-500 text-white border-blue-500 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-blue-500" style={{ opacity: activeMetric === 'bp' ? 0.4 : 1 }}></div>
                  BP (Systolic + Diastolic)
                </button>
                <button
                  onClick={() => setActiveMetric('sugar')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeMetric === 'sugar'
                      ? 'bg-purple-500 text-white border-purple-500 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-purple-500" style={{ opacity: activeMetric === 'sugar' ? 0.4 : 1 }}></div>
                  Blood Sugar
                </button>
                <button
                  onClick={() => setActiveMetric('hr')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeMetric === 'hr'
                      ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-rose-300'
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-rose-500" style={{ opacity: activeMetric === 'hr' ? 0.4 : 1 }}></div>
                  Heart Rate
                </button>
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} domain={[0, 200]} ticks={[0, 50, 100, 150, 200]} />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                    />
                    {(activeMetric === 'all' || activeMetric === 'bp') && (
                      <Line type="monotone" dataKey="bpSystolic" name="BP Systolic (mmHg)" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                    )}
                    {(activeMetric === 'all' || activeMetric === 'bp') && (
                      <Line type="monotone" dataKey="bpDiastolic" name="BP Diastolic (mmHg)" stroke="#93C5FD" strokeWidth={2} strokeDasharray="5 3" dot={{ r: 3, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 5 }} />
                    )}
                    {(activeMetric === 'all' || activeMetric === 'sugar') && (
                      <Line type="monotone" dataKey="sugar" name="Blood Sugar (mg/dL)" stroke="#A855F7" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                    )}
                    {(activeMetric === 'all' || activeMetric === 'hr') && (
                      <Line type="monotone" dataKey="heartRate" name="Heart Rate (bpm)" stroke="#F43F5E" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Health Score Breakdown */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative">
              <h3 className="font-bold text-slate-800 mb-4">Health Score Breakdown</h3>
              <div className="flex flex-col items-center justify-center relative h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={scoreBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                      {scoreBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-bold text-slate-800">82</span>
                  <span className="text-xs text-slate-500 font-medium">/100</span>
                </div>
              </div>
              <div className="mt-2 space-y-2">
                {scoreBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-slate-800">{item.value}/{item.name==='Lifestyle'?30:item.name==='Nutrition'?20:item.name==='Activity'?20:15}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Activity, Sleep, Stress Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Activity Overview */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-6">Activity Overview</h3>
              <div className="flex items-center justify-between">
                <div className="relative w-[120px] h-[120px]">
                  <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                    <path className="text-slate-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-blue-500" strokeDasharray="72, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <ActivitySquare className="w-5 h-5 text-blue-500 mb-1" />
                    <span className="text-xl font-bold text-slate-800">7,236</span>
                    <span className="text-[10px] text-slate-500 font-medium">Goal: 10,000</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-50 p-2 rounded-lg"><GlassWater className="w-4 h-4 text-purple-500"/></div>
                    <div><p className="text-xs text-slate-500">Distance</p><p className="text-sm font-bold text-slate-800">5.2 km</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-rose-50 p-2 rounded-lg"><Activity className="w-4 h-4 text-rose-500"/></div>
                    <div><p className="text-xs text-slate-500">Calories</p><p className="text-sm font-bold text-slate-800">320 kcal</p></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sleep Analysis */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-6">Sleep Analysis</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-indigo-100 p-4 rounded-2xl"><Moon className="w-8 h-8 text-indigo-600"/></div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-800">6h 45m</h4>
                  <p className="text-sm text-slate-500 font-medium">Sleep Duration</p>
                </div>
              </div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold text-slate-600">Sleep Quality</span>
                <span className="text-xs font-bold text-indigo-600">Good</span>
              </div>
              {/* Stacked bar representing sleep stages */}
              <div className="h-3 w-full rounded-full flex overflow-hidden mb-4">
                <div className="bg-indigo-800 h-full w-[33%]" title="Deep Sleep"></div>
                <div className="bg-indigo-400 h-full w-[55%]" title="Light Sleep"></div>
                <div className="bg-rose-400 h-full w-[12%]" title="Awake"></div>
              </div>
              <div className="flex justify-between text-xs font-medium">
                <div><p className="text-slate-800 font-bold">Deep Sleep</p><p className="text-slate-500">2h 15m</p></div>
                <div><p className="text-slate-800 font-bold">Light Sleep</p><p className="text-slate-500">3h 45m</p></div>
                <div><p className="text-slate-800 font-bold text-right">Awake</p><p className="text-slate-500 text-right">45m</p></div>
              </div>
            </motion.div>

            {/* Stress Level */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-2">Stress Level</h3>
              <div className="flex flex-col items-center justify-center relative h-[120px] mb-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={[{value: 45}, {value: 55}]} 
                      cx="50%" cy="100%" 
                      startAngle={180} endAngle={0} 
                      innerRadius={60} outerRadius={80} 
                      paddingAngle={0} dataKey="value" stroke="none"
                    >
                      <Cell fill="#F59E0B" />
                      <Cell fill="#F1F5F9" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute bottom-2 flex flex-col items-center">
                  <span className="text-xl font-bold text-slate-800">Moderate</span>
                  <span className="text-xs text-slate-500 font-medium">45/100 😐</span>
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-xs font-medium"><span className="text-slate-600">Work Pressure</span><span className="text-rose-500 font-bold">High</span></div>
                <div className="flex justify-between text-xs font-medium"><span className="text-slate-600">Sleep</span><span className="text-amber-500 font-bold">Medium</span></div>
                <div className="flex justify-between text-xs font-medium"><span className="text-slate-600">Physical Activity</span><span className="text-emerald-500 font-bold">Low</span></div>
              </div>
            </motion.div>
          </div>

          {/* Health Insights Timeline */}
          <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-hidden">
            <h3 className="font-bold text-slate-800 mb-6">Health Insights Timeline</h3>
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-5 h-[2px] bg-slate-100 z-0"></div>
              
              <div className="relative z-10 flex flex-col items-start w-1/4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border-4 border-white flex items-center justify-center shadow-sm mb-3">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">May 13</p>
                <p className="text-xs font-bold text-slate-800 mb-1">Health Score improved</p>
                <p className="text-[10px] text-slate-500 leading-tight pr-4">Great job! Your score increased by 5 points.</p>
              </div>

              <div className="relative z-10 flex flex-col items-start w-1/4">
                <div className="w-10 h-10 rounded-full bg-blue-50 border-4 border-white flex items-center justify-center shadow-sm mb-3">
                  <Moon className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">May 11</p>
                <p className="text-xs font-bold text-slate-800 mb-1">Good Sleep Pattern</p>
                <p className="text-[10px] text-slate-500 leading-tight pr-4">Your sleep quality has been consistent.</p>
              </div>

              <div className="relative z-10 flex flex-col items-start w-1/4">
                <div className="w-10 h-10 rounded-full bg-rose-50 border-4 border-white flex items-center justify-center shadow-sm mb-3">
                  <AlertCircle className="w-4 h-4 text-rose-500" />
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">May 9</p>
                <p className="text-xs font-bold text-slate-800 mb-1">High Stress Detected</p>
                <p className="text-[10px] text-slate-500 leading-tight pr-4">Try relaxation techniques to reduce stress.</p>
              </div>

              <div className="relative z-10 flex flex-col items-start w-1/4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border-4 border-white flex items-center justify-center shadow-sm mb-3">
                  <Activity className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">May 7</p>
                <p className="text-xs font-bold text-slate-800 mb-1">Activity Goal Achieved</p>
                <p className="text-[10px] text-slate-500 leading-tight pr-4">You reached your daily step goal! 🎉</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN (Spans 1) */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* AI Health Summary */}
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9] rounded-3xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100/80 p-2.5 rounded-xl border border-blue-200">
                <Bot className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">AI Health Summary</h3>
                <p className="text-[10px] text-slate-500 font-medium">Based on your health data</p>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              Your overall health is good! 👍<br/><br/>
              You are consistent with your activity and hydration. Focus on improving sleep duration and reducing stress levels for better well-being.
            </p>
          </motion.div>

          {/* Top Health Recommendations */}
          <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-6">Top Health Recommendations</h3>
            <div className="space-y-5">
              <RecommendationItem 
                icon={<GlassWater className="w-4 h-4 text-blue-500" />} bg="bg-blue-50"
                title="Increase daily water intake" desc="6-8 glasses recommended"
              />
              <RecommendationItem 
                icon={<Moon className="w-4 h-4 text-purple-500" />} bg="bg-purple-50"
                title="Improve sleep duration" desc="Aim for 7-8 hours"
              />
              <RecommendationItem 
                icon={<BrainCircuit className="w-4 h-4 text-emerald-500" />} bg="bg-emerald-50"
                title="Manage stress levels" desc="Try meditation or breathing"
              />
              <RecommendationItem 
                icon={<ActivitySquare className="w-4 h-4 text-orange-500" />} bg="bg-orange-50"
                title="Maintain regular exercise" desc="30 mins daily activity"
              />
            </div>
          </motion.div>

          {/* Health Goals */}
          <motion.div variants={itemVariants} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800">Health Goals</h3>
              <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">View All</button>
            </div>
            <div className="space-y-5">
              <GoalItem 
                icon={<Activity className="w-4 h-4 text-purple-500" />} bg="bg-purple-50"
                title="Walk 10,000 steps daily" progress={72} color="bg-purple-500"
              />
              <GoalItem 
                icon={<GlassWater className="w-4 h-4 text-blue-500" />} bg="bg-blue-50"
                title="Drink 8 glasses of water" progress={85} color="bg-emerald-500"
              />
              <GoalItem 
                icon={<Moon className="w-4 h-4 text-indigo-500" />} bg="bg-indigo-50"
                title="Sleep 7-8 hours" progress={61} color="bg-indigo-500"
              />
              <GoalItem 
                icon={<Weight className="w-4 h-4 text-slate-500" />} bg="bg-slate-100"
                title="Exercise 30 mins daily" progress={90} color="bg-emerald-500"
              />
            </div>
          </motion.div>

        </div>
        </div>
      </motion.div>
    </div>
    </MainLayout>
  );
}

// Subcomponents for cleaner code
function MetricCard({ icon, iconBg, title, value, unit, status, statusColor, trend, trendUp, sparkData, sparkColor }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col justify-between h-[160px]"
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <div>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{title}</p>
        </div>
      </div>
      
      <div className="mt-2 text-center">
        <h4 className="text-3xl font-extrabold text-slate-800 flex items-baseline justify-center">
          {value}<span className="text-xs font-medium text-slate-500 ml-1">{unit}</span>
        </h4>
        <p className={`text-xs font-bold mt-1 ${statusColor}`}>{status}</p>
      </div>

      <div className="mt-2 flex items-center justify-between text-[10px] font-medium text-slate-500">
        <div className="flex items-center gap-1">
          {trendUp === true && <TrendingUp className="w-3 h-3 text-emerald-500" />}
          {trendUp === false && <TrendingDown className="w-3 h-3 text-rose-500" />}
          {trendUp === null && <span className="text-slate-300">-</span>}
          {trend}
        </div>
        <div className="w-[40px] h-[20px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData}>
              <defs>
                <linearGradient id={`grad-${sparkColor}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={sparkColor} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={sparkColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="val" stroke={sparkColor} fill={`url(#grad-${sparkColor})`} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

function RecommendationItem({ icon, bg, title, desc }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${bg}`}>
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-slate-800">{title}</h4>
        <p className="text-xs text-slate-500 font-medium">{desc}</p>
      </div>
    </div>
  );
}

function GoalItem({ icon, bg, title, progress, color }: any) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${bg}`}>
          {icon}
        </div>
        <h4 className="text-xs font-bold text-slate-800 flex-1">{title}</h4>
        <span className="text-xs font-bold text-slate-500">{progress}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex justify-end flex-col">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`} 
        />
      </div>
    </div>
  );
}
