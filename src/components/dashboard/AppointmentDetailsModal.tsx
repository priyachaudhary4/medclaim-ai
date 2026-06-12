import { X, Calendar, Clock, MapPin, Stethoscope, FileText, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AppointmentDetailsModalProps {
  appointment: any;
  onClose: () => void;
}

export function AppointmentDetailsModal({ appointment, onClose }: AppointmentDetailsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 flex items-center justify-between border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-500" />
            Appointment Details
          </h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Status Banner */}
          <div className={cn("p-4 rounded-2xl border flex items-center gap-3", 
            appointment.status === 'Completed' ? 'bg-green-50 border-green-200 text-green-800' :
            appointment.status === 'Cancelled' ? 'bg-red-50 border-red-200 text-red-800' :
            'bg-blue-50 border-blue-200 text-blue-800'
          )}>
            <CheckCircle2 className={cn("w-6 h-6", 
              appointment.status === 'Completed' ? 'text-green-500' :
              appointment.status === 'Cancelled' ? 'text-red-500' :
              'text-blue-500'
            )} />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Current Status</p>
              <p className="font-extrabold text-lg">{appointment.status}</p>
            </div>
          </div>

          {/* Doctor Info */}
          <div className="flex gap-4 items-center">
            <img src={appointment.photo} alt={appointment.doctorName} className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-sm" />
            <div>
              <h4 className="font-bold text-slate-800">{appointment.doctorName}</h4>
              <p className="text-xs text-blue-600 font-semibold">{appointment.specialization}</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
              <Calendar className="w-4 h-4 text-slate-400 mb-2" />
              <p className="text-[10px] text-slate-400 font-bold uppercase">Date</p>
              <p className="text-sm font-bold text-slate-800">{appointment.date}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
              <Clock className="w-4 h-4 text-slate-400 mb-2" />
              <p className="text-[10px] text-slate-400 font-bold uppercase">Time</p>
              <p className="text-sm font-bold text-slate-800">{appointment.time}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1 col-span-2">
              <MapPin className="w-4 h-4 text-slate-400 mb-2" />
              <p className="text-[10px] text-slate-400 font-bold uppercase">Location / Type</p>
              <p className="text-sm font-bold text-slate-800">{appointment.hospital}</p>
              <p className="text-xs text-slate-500 mt-1">Type: {appointment.type}</p>
            </div>
          </div>

          {appointment.status === 'Completed' && (
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
              <h5 className="text-xs font-bold text-blue-800 flex items-center gap-2 mb-2">
                <Stethoscope className="w-4 h-4" />
                Clinical Notes Available
              </h5>
              <p className="text-xs text-blue-600">The doctor has uploaded the consultation summary and prescriptions to your Medical Records.</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
