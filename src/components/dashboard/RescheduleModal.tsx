import { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface RescheduleModalProps {
  doctorName: string;
  currentDate: string;
  currentTime: string;
  onClose: () => void;
  onConfirm: (newDate: string, newTime: string) => void;
}

export function RescheduleModal({ doctorName, currentDate, currentTime, onClose, onConfirm }: RescheduleModalProps) {
  const [selectedDate, setSelectedDate] = useState<string>(currentDate);
  const [selectedTime, setSelectedTime] = useState<string>(currentTime);

  // Generate next 7 days
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1); // Start from tomorrow
    const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' ');
    return {
      dateStr,
      display: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    };
  });

  const timeSlots = ['09:00 AM', '10:30 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 flex items-center justify-between">
          <h3 className="text-white font-bold text-lg">Reschedule Appointment</h3>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 p-3 rounded-2xl border border-blue-100 text-sm text-blue-800 font-medium">
            Rescheduling your visit with <span className="font-bold">{doctorName}</span>.
          </div>

          {/* Date Picker */}
          <div>
            <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4 text-blue-500" />
              Select New Date
            </h5>
            <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
              {dates.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedDate(d.dateStr)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                    selectedDate === d.dateStr 
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  {d.display}
                </button>
              ))}
            </div>
          </div>

          {/* Time Picker */}
          <div>
            <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-500" />
              Select New Time
            </h5>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedTime(slot)}
                  className={`py-2 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                    selectedTime === slot 
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
          >
            Keep Original
          </button>
          <button
            onClick={() => onConfirm(selectedDate, selectedTime)}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:shadow-md transition-all cursor-pointer"
          >
            Confirm Changes
          </button>
        </div>

      </div>
    </div>
  );
}
