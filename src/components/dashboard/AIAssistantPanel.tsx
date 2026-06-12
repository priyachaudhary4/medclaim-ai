import { Send, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const suggestedQuestions = [
  "I have a headache and fever",
  "Suggest a cardiologist near me",
  "Help me check claim status",
  "Explain my blood report"
];

export function AIAssistantPanel() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');

  const handleSend = () => {
    navigate('/ai-health-assistant');
  };

  const handleQuestionClick = () => {
    navigate('/ai-health-assistant');
  };

  return (
    <div className="w-full bg-gradient-to-b from-blue-600 to-indigo-700 rounded-[28px] p-5 text-white shadow-[0_8px_30px_rgba(37,99,235,0.2)] flex flex-col relative shrink-0 overflow-hidden">
      
      {/* Background Heartbeat Line */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none translate-y-10">
        <svg viewBox="0 0 400 100" className="w-full h-full stroke-white fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0 50 L 150 50 L 170 20 L 200 80 L 230 10 L 260 70 L 280 50 L 400 50" />
        </svg>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-4 z-10 relative">
        <h3 className="font-bold text-base">AI Health Assistant</h3>
        <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-[10px] font-medium text-emerald-100">Online</span>
        </div>
      </div>

      {/* Greeting */}
      <div className="mb-4 z-10 relative">
        <h2 className="text-xl font-bold mb-0.5">Hello Priya! 👋</h2>
        <p className="text-blue-100 text-[11px]">How can I help you today?</p>
      </div>

      {/* Robot Illustration Area */}
      <div className="absolute right-[-10px] top-[70px] w-48 h-48 pointer-events-none z-10">
        <img 
          src="/medibot-transparent.png" 
          alt="MediBot" 
          className="w-full h-full object-contain drop-shadow-2xl animate-float opacity-90"
        />
      </div>

      {/* Suggested Questions */}
      <div className="flex-1 z-10 relative mt-4 mb-6">
        <div className="space-y-3">
          {suggestedQuestions.map((q, i) => (
            <button 
              key={i}
              onClick={handleQuestionClick}
              className="block w-[80%] text-left bg-white/95 hover:bg-white text-slate-700 font-medium rounded-full px-4 py-2.5 text-[10px] sm:text-[11px] transition-all duration-300 shadow-sm cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="z-10 relative mt-auto">
        <div className="flex items-center bg-white p-1.5 rounded-2xl shadow-lg">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..." 
            className="flex-1 bg-transparent px-3 text-slate-800 text-xs focus:outline-none"
          />
          <div className="flex items-center gap-1.5 pr-0.5">
            <button onClick={handleSend} className="w-8 h-8 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm cursor-pointer">
              <Send className="w-3.5 h-3.5 ml-0.5" />
            </button>
            <button className="w-8 h-8 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl flex items-center justify-center transition-colors">
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
