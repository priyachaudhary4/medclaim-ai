import { useState, useEffect, useRef } from 'react';
import { X, Send, CreditCard, Stethoscope, CheckCircle2 } from 'lucide-react';

interface ChatModalProps {
  doctor: any;
  onClose: () => void;
  onProceedToPay: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'doctor' | 'system';
  timestamp: Date;
}

export function ChatModal({ doctor, onClose, onProceedToPay }: ChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello! I am Dr. ${doctor.name}. How can I help you today?`,
      sender: 'doctor',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [consultationEnded, setConsultationEnded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getDoctorReply = (input: string) => {
    const text = input.toLowerCase();
    
    if (text.includes('medicine') || text.includes('medication') || text.includes('pill')) {
      return "For now, you can take Paracetamol 500mg after meals for the fever, but avoid any strong antibiotics until I see your reports.";
    }
    if (text.includes('pain') || text.includes('headache') || text.includes('stomach')) {
      return "I see. On a scale of 1 to 10, how severe is the pain? In the meantime, try to rest and apply a warm compress if it helps.";
    }
    if (text.includes('fever') || text.includes('temperature') || text.includes('hot')) {
      return "Keep monitoring your temperature every 4 hours. Make sure you stay very hydrated and get plenty of rest.";
    }
    if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
      return "Hello! Please go ahead and describe the symptoms you've been experiencing lately.";
    }
    if (text.includes('thank') || text.includes('ok') || text.includes('sure')) {
      return "You're welcome. Let me know if you have any other questions, or you can end the session and proceed to payment.";
    }
    if (text.includes('appointment') || text.includes('visit') || text.includes('meet')) {
      return "We can definitely schedule an in-person visit. You can book a slot through my profile page.";
    }

    // Default fallback
    return "Could you provide a little more detail about that? I want to make sure I fully understand your situation.";
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);

    // Simulate doctor reply
    setTimeout(() => {
      setIsTyping(false);
      
      const reply = getDoctorReply(currentInput);
      
      const docMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: reply,
        sender: 'doctor',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, docMsg]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg h-[600px] max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={doctor.photo} alt={doctor.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Dr. {doctor.name}</h3>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!consultationEnded && (
              <button 
                onClick={() => setConsultationEnded(true)}
                className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-lg transition-colors cursor-pointer"
              >
                End Session
              </button>
            )}
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50 space-y-4">
          <div className="flex justify-center mb-6">
            <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1.5">
              <Stethoscope className="w-3 h-3" />
              Secure Consultation Started
            </span>
          </div>

          {messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div key={msg.id} className="flex justify-center my-4">
                  <div className="bg-slate-100 text-slate-600 text-xs font-medium px-4 py-2 rounded-full border border-slate-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    {msg.text}
                  </div>
                </div>
              );
            }

            const isUser = msg.sender === 'user';
            return (
              <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                  isUser 
                  ? 'bg-blue-600 text-white rounded-br-sm shadow-sm' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm shadow-sm'
                }`}>
                  <p>{msg.text}</p>
                  <span className={`text-[9px] mt-1 block ${isUser ? 'text-blue-200' : 'text-slate-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Footer / Input Area */}
        <div className="bg-white p-4 border-t border-slate-100">
          {consultationEnded ? (
            <button
              onClick={onProceedToPay}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3.5 rounded-xl hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-5 h-5" />
              Pay Consultation Fee (₹{doctor.fee})
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer flex-shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
