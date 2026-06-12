import { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface BookingModalProps {
  doctor: any;
  onClose: () => void;
  onConfirm: (date: string, time: string) => void;
}

export function BookingModal({ doctor, onClose, onConfirm }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  // Generate next 7 days for the date picker
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      dateStr: d.toISOString().split('T')[0],
      display: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 flex items-center justify-between">
          <h3 className="text-white font-bold text-lg">Book Appointment</h3>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Doctor Info */}
          <div className="flex gap-4 items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <img src={doctor.photo} alt={doctor.name} className="w-14 h-14 rounded-xl object-cover border border-slate-200" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">{doctor.name}</h4>
              <p className="text-xs text-blue-600 font-semibold">{doctor.specialization}</p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">{doctor.hospital}</p>
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4 text-blue-500" />
              Select Date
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
              Select Time
            </h5>
            <div className="grid grid-cols-3 gap-2">
              {doctor.slots.map((slot: string, i: number) => (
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
            {doctor.slots.length === 0 && (
               <p className="text-xs text-slate-500 text-center py-2">No slots available</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button
            disabled={!selectedDate || !selectedTime}
            onClick={() => onConfirm(selectedDate, selectedTime)}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            Confirm & Proceed to Pay (₹{doctor.fee})
          </button>
        </div>

      </div>
    </div>
  );
}
