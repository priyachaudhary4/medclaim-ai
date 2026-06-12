import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Search, Mic, Volume2, Globe, ShieldAlert, FileText, Calendar, Send, Activity, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: string;
}

export function AIHealthAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Hello Priya! I'm your AI health assistant MediBot. How can I help you today?", sender: 'bot', timestamp: '10:00 AM' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState('English');
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const suggestedPrompts = [
    "I have fever and headache",
    "Explain my blood report",
    "Find a cardiologist",
    "Check my claim status"
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const newMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate Bot response
    setTimeout(() => {
      let botResponse = "I'm analyzing your request. Based on my medical intelligence, please ensure you consult with a specialist for a definitive diagnosis. How else can I assist?";
      if (text.toLowerCase().includes('fever')) {
        botResponse = "Fever and headache can indicate a viral infection or dehydration. Please monitor your temperature, rest, and drink plenty of fluids. If symptoms worsen or exceed 102°F, contact general medicine immediately.";
      } else if (text.toLowerCase().includes('report')) {
        botResponse = "I can help you review reports. Your latest blood test shows healthy cholesterol levels, but slightly low iron. I recommend uploading the full document in the 'Report Analyzer' tab.";
      } else if (text.toLowerCase().includes('cardiologist')) {
        botResponse = "I found Dr. Rajesh Mehta, a top Cardiologist at Fortis Hospital (4.9 rating, 15+ years experience) available today. Would you like me to schedule a consultation?";
      } else if (text.toLowerCase().includes('claim')) {
        botResponse = "Your insurance claim CLM8001 for $45,000 has a 92% approval probability and is currently in final review. It should be processed within 24 hours.";
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <MainLayout>
      <div className="flex flex-col h-[calc(100vh-100px)] min-h-[500px]">
        {/* Top Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm mb-4">
          <div className="flex items-center gap-3 flex-1 max-w-md relative">
            <Search className="w-4 h-4 absolute left-3 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search conversations, medical references..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-600 font-medium">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)} 
                className="bg-transparent border-none outline-none cursor-pointer"
              >
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="Hindi">Hindi</option>
                <option value="French">French</option>
              </select>
            </div>

            {/* Voice Assistant Toggle */}
            <button 
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`flex items-center gap-2 border rounded-xl px-3 py-2 text-xs font-medium transition-all shadow-sm ${
                voiceEnabled 
                  ? 'bg-blue-50 text-blue-600 border-blue-200' 
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
            </button>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
          
          {/* Left Side: Conversation Area */}
          <div className="flex-1 flex flex-col bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden relative">
            
            {/* Chat Header */}
            <div className="border-b border-slate-100 p-4 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                    MB
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm">MediBot</h3>
                  <p className="text-[10px] text-green-500 font-medium flex items-center gap-1">
                    <span className="w-1 h-1 bg-green-500 rounded-full animate-ping"></span>
                    Online | AI Consultant
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Body (Messages) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-start gap-2.5 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    {/* Icon/Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs border ${
                      msg.sender === 'user' ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-blue-50 border-blue-100 text-blue-600'
                    }`}>
                      {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                    </div>

                    {/* Message Bubble */}
                    <div className="space-y-1">
                      <div className={`p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-tr-none'
                          : 'bg-slate-50 text-slate-700 rounded-tl-none border border-slate-100'
                      }`}>
                        {msg.text}
                      </div>
                      <span className={`text-[9px] text-slate-400 block px-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                        {msg.timestamp}
                      </span>
                    </div>

                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2.5 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Prompts & Chat Footer */}
            <div className="p-4 border-t border-slate-100 space-y-3">
              {/* Prompt Pills */}
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {suggestedPrompts.map((p, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSend(p)}
                    className="flex-shrink-0 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 border border-slate-200 rounded-full px-3 py-1.5 text-xs text-slate-600 transition-all cursor-pointer font-medium"
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Message Box */}
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-slate-600 relative">
                  <input 
                    type="text" 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
                    placeholder="Describe your symptoms or ask a question..." 
                    className="w-full bg-transparent border-none outline-none text-xs text-slate-700 placeholder-slate-400 py-1"
                  />
                  {/* Voice Input Button */}
                  <button className="p-1 hover:bg-slate-200/50 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
                {/* Send Button */}
                <button 
                  onClick={() => handleSend(inputText)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full p-2.5 hover:from-blue-700 hover:to-indigo-700 shadow-md transition-all cursor-pointer flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Right Side: Patient Health Summary Panel */}
          <div className="w-full lg:w-[320px] xl:w-[350px] flex flex-col gap-4">
            
            {/* Waving Robot Card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-4 text-white shadow-md relative overflow-hidden flex items-center gap-4">
              <div className="flex-1 z-10">
                <h4 className="font-semibold text-sm">Hello Priya!</h4>
                <p className="text-[10px] text-blue-100 mt-1 leading-relaxed">
                  I monitor your biometrics 24/7. Ask me anything about your symptoms or medical records!
                </p>
              </div>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 relative overflow-hidden border border-white/20">
                {/* Animated Robot Avatar */}
                <img 
                  src="/medibot-transparent.png" 
                  alt="Robot avatar" 
                  className="w-12 h-12 object-contain animate-bounce"
                />
              </div>
            </div>

            {/* Health Stats Panel */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm space-y-4 flex-1 overflow-y-auto scrollbar-hide">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Patient Health Vault</h4>
                <span className="text-[10px] bg-green-50 text-green-600 border border-green-200 rounded-full px-2 py-0.5 font-medium">Regular</span>
              </div>

              {/* Health Score Gauge */}
              <div className="flex items-center gap-4 bg-slate-50 border border-slate-150 rounded-xl p-3">
                <div className="w-11 h-11 rounded-full border-4 border-blue-500 border-t-slate-200 flex items-center justify-center font-bold text-xs text-slate-800 flex-shrink-0">
                  82%
                </div>
                <div>
                  <h5 className="font-semibold text-slate-700 text-xs">Overall Health Score</h5>
                  <p className="text-[10px] text-slate-400">Excellent condition (Normal limits)</p>
                </div>
              </div>

              {/* Latest Reports */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-700">Latest Reports</span>
                  <span className="text-[10px] text-slate-400 hover:text-blue-500 cursor-pointer">View All</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2 text-xs">
                    <FileText className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                    <span className="text-slate-600 flex-1 truncate font-medium">Blood Test Report</span>
                    <span className="text-[10px] text-slate-400">02 Jun</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2 text-xs">
                    <FileText className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                    <span className="text-slate-600 flex-1 truncate font-medium">Chest X-Ray</span>
                    <span className="text-[10px] text-slate-400">28 May</span>
                  </div>
                </div>
              </div>

              {/* Current Medications */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-700">Current Medications</span>
                  <span className="text-[10px] text-slate-400 font-medium">Refill Alert</span>
                </div>
                <div className="space-y-1 bg-slate-50 rounded-xl p-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Atorvastatin - 10mg</span>
                    <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-mono">1x Daily</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-slate-600 font-medium">Lisinopril - 5mg</span>
                    <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-mono">1x Daily</span>
                  </div>
                </div>
              </div>

              {/* Upcoming Appointment */}
              <div className="space-y-2">
                <h5 className="font-semibold text-slate-700 text-[11px]">Upcoming Appointment</h5>
                <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h6 className="font-bold text-slate-700 text-xs">Dr. Rajesh Mehta</h6>
                    <p className="text-[10px] text-slate-400">Cardiology - 12 May 2025 at 10:00 AM</p>
                  </div>
                </div>
              </div>

              {/* Recent Symptoms */}
              <div className="space-y-2">
                <h5 className="font-semibold text-slate-700 text-[11px]">Recent Symptoms</h5>
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-orange-50 border border-orange-100 text-orange-600 rounded-full px-2.5 py-0.5 text-[10px] font-medium">Mild Headache</span>
                  <span className="bg-orange-50 border border-orange-100 text-orange-600 rounded-full px-2.5 py-0.5 text-[10px] font-medium">Fatigue</span>
                </div>
              </div>

              {/* Emergency Alert Section */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-3 mt-4">
                <ShieldAlert className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h6 className="font-bold text-red-700 text-xs">Emergency Quick Help</h6>
                  <p className="text-[10px] text-red-600 mt-0.5 leading-relaxed">
                    Experiencing severe chest pain, shortness of breath, or numbness? Use emergency help immediately.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}
