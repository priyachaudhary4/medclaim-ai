import { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Settings, Users, MessageSquare } from 'lucide-react';

interface VideoConsultationModalProps {
  doctorName: string;
  doctorPhoto: string;
  onEndCall: () => void;
}

export function VideoConsultationModal({ doctorName, doctorPhoto, onEndCall }: VideoConsultationModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-xl">
      <div className="w-full max-w-5xl h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 text-white">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="font-bold text-lg">{formatTime(callDuration)}</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md">Secure E2E Encrypted</span>
          </div>
          <button className="text-white hover:text-blue-400 transition-colors p-2 cursor-pointer">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Video Area */}
        <div className="flex-1 p-4 flex gap-4 overflow-hidden">
          
          {/* Main Video (Doctor) */}
          <div className="flex-1 bg-slate-800 rounded-3xl relative overflow-hidden border border-slate-700 shadow-2xl flex items-center justify-center">
            {/* Blurred background */}
            <div 
              className="absolute inset-0 bg-cover bg-center blur-xl opacity-40 scale-110" 
              style={{ backgroundImage: `url(${doctorPhoto})` }}
            ></div>
            
            {/* Main Image */}
            <img 
              src={doctorPhoto} 
              alt={doctorName} 
              className="relative z-10 h-full max-w-full object-contain drop-shadow-2xl"
            />
            
            <div className="absolute bottom-6 left-6 z-20 bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-white flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="font-bold">{doctorName}</span>
            </div>
          </div>

          {/* Self Video (PiP) & Chat Sidebar */}
          <div className="w-80 flex flex-col gap-4">
            
            <div className="h-48 bg-slate-800 rounded-3xl border border-slate-700 relative overflow-hidden shadow-lg flex items-center justify-center">
              {isVideoOff ? (
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                  <VideoOff className="w-8 h-8 text-slate-400" />
                </div>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-900 opacity-60"></div>
              )}
              <span className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs font-bold border border-white/10">You</span>
            </div>

            <div className="flex-1 bg-slate-800 rounded-3xl border border-slate-700 p-4 flex flex-col">
              <div className="flex items-center justify-between text-white border-b border-slate-700 pb-3 mb-3">
                <h4 className="font-bold flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Meeting Chat
                </h4>
                <Users className="w-4 h-4 text-slate-400" />
              </div>
              <div className="flex-1 flex items-center justify-center text-slate-500 text-sm text-center px-4">
                No messages yet. Send a message to start chatting with {doctorName}.
              </div>
              <div className="mt-3 relative">
                <input type="text" placeholder="Type a message..." className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
            </div>

          </div>
        </div>

        {/* Controls Footer */}
        <div className="p-6 flex justify-center items-center gap-6">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg border cursor-pointer ${
              isMuted ? 'bg-slate-700 border-slate-600 text-red-500 hover:bg-slate-600' : 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700 hover:border-slate-500'
            }`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>
          
          <button 
            onClick={onEndCall}
            className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-all shadow-red-500/30 shadow-xl cursor-pointer hover:scale-105"
          >
            <PhoneOff className="w-7 h-7" />
          </button>

          <button 
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg border cursor-pointer ${
              isVideoOff ? 'bg-slate-700 border-slate-600 text-red-500 hover:bg-slate-600' : 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700 hover:border-slate-500'
            }`}
          >
            {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
          </button>
        </div>

      </div>
    </div>
  );
}
