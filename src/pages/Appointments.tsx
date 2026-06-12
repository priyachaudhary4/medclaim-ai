import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  CalendarCheck, Clock, Video, Building, 
  Calendar, ChevronLeft, ChevronRight, XCircle, RefreshCw, Eye
} from 'lucide-react';
import { cn } from '../lib/utils';
import { VideoConsultationModal } from '../components/dashboard/VideoConsultationModal';
import { RescheduleModal } from '../components/dashboard/RescheduleModal';
import { AppointmentDetailsModal } from '../components/dashboard/AppointmentDetailsModal';

interface Appointment {
  id: string;
  doctorName: string;
  specialization: string;
  photo: string;
  date: string;
  time: string;
  hospital: string;
  type: 'Video' | 'In-Person';
  status: 'Confirmed' | 'Upcoming' | 'Completed' | 'Cancelled' | 'In-Progress';
  statusColor: string;
}

const initialAppointments: Appointment[] = [
  {
    id: 'apt1',
    doctorName: 'Dr. Rajesh Mehta',
    specialization: 'Cardiology',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop&crop=face',
    date: '12 May 2025',
    time: '10:00 AM',
    hospital: 'Fortis Hospital, Delhi NCR',
    type: 'Video',
    status: 'Confirmed',
    statusColor: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    id: 'apt2',
    doctorName: 'Dr. Ananya Sharma',
    specialization: 'Neurology',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face', // Fixed image
    date: '18 May 2025',
    time: '02:30 PM',
    hospital: 'Max Hospital, Delhi NCR',
    type: 'Video',
    status: 'Upcoming',
    statusColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'apt3',
    doctorName: 'Dr. Vikram Singh',
    specialization: 'Orthopedics',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop&crop=face',
    date: '25 May 2025',
    time: '11:00 AM',
    hospital: 'Medanta Hospital, Gurugram',
    type: 'In-Person',
    status: 'Upcoming',
    statusColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'apt4',
    doctorName: 'Dr. Pooja Verma',
    specialization: 'Dermatology',
    photo: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=100&h=100&fit=crop&crop=face', // Swapped image
    date: '02 Jun 2025',
    time: '04:00 PM',
    hospital: 'BLK Hospital, Delhi NCR',
    type: 'Video',
    status: 'Upcoming',
    statusColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'apt5',
    doctorName: 'Dr. Rajesh Mehta',
    specialization: 'Cardiology',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop&crop=face',
    date: '15 Apr 2025',
    time: '10:00 AM',
    hospital: 'Fortis Hospital, Delhi NCR',
    type: 'Video',
    status: 'Completed',
    statusColor: 'bg-slate-50 text-slate-600 border-slate-200'
  },
  {
    id: 'apt6',
    doctorName: 'Dr. Vikram Singh',
    specialization: 'Orthopedics',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop&crop=face',
    date: '10 Apr 2025',
    time: '01:00 PM',
    hospital: 'Medanta Hospital, Gurugram',
    type: 'In-Person',
    status: 'Cancelled',
    statusColor: 'bg-red-50 text-red-600 border-red-200'
  }
];

export function Appointments() {
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Completed' | 'Cancelled'>('Upcoming');
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 1)); // Defaulting to May 2025 based on mock data
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);

  const [joiningApt, setJoiningApt] = useState<Appointment | null>(null);
  const [reschedulingApt, setReschedulingApt] = useState<Appointment | null>(null);
  const [viewingApt, setViewingApt] = useState<Appointment | null>(null);

  const filteredAppointments = appointments.filter(apt => {
    if (activeTab === 'Upcoming') return apt.status === 'Confirmed' || apt.status === 'Upcoming';
    if (activeTab === 'Completed') return apt.status === 'Completed';
    if (activeTab === 'Cancelled') return apt.status === 'Cancelled';
    return true;
  });

  const handleCancel = (id: string) => {
    if (confirm("Are you sure you want to cancel this appointment?")) {
      setAppointments(prev => prev.map(apt => 
        apt.id === id 
        ? { ...apt, status: 'Cancelled', statusColor: 'bg-red-50 text-red-600 border-red-200' }
        : apt
      ));
    }
  };

  const handleReschedule = (id: string, newDate: string, newTime: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id 
      ? { ...apt, date: newDate, time: newTime, status: 'Confirmed', statusColor: 'bg-green-50 text-green-700 border-green-200' }
      : apt
    ));
    setReschedulingApt(null);
  };

  // Calendar logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const startDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blankDays = Array.from({ length: startDay }, (_, i) => i);

  // Helper to check if a day has an appointment
  const getAppointmentStatusForDay = (day: number) => {
    const d = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateString = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' ');
    
    // Some formats might not exactly match our mock string "12 May 2025", let's match substring
    // We'll normalize the comparison just by taking Day and Month
    const dayMatch = appointments.find(apt => {
      const parts = apt.date.split(' ');
      if (parts.length >= 3) {
         const aptDay = parseInt(parts[0], 10);
         const aptMonthStr = parts[1];
         const aptYear = parseInt(parts[2], 10);
         
         const currentMonthStr = months[currentDate.getMonth()].substring(0, 3);
         return aptDay === day && aptMonthStr.includes(currentMonthStr) && aptYear === currentDate.getFullYear();
      }
      return false;
    });

    return dayMatch ? dayMatch.status : null;
  };

  return (
    <MainLayout>
      <div className="space-y-6 pb-10">
        
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-blue-500" />
            Appointments
          </h2>
          <p className="text-xs text-slate-500 font-medium">Manage and review your upcoming clinical visits.</p>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Left Panel: Appointment List */}
          <div className="flex-1 space-y-4">
            
            {/* Tabs */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-2 shadow-sm flex items-center gap-2 max-w-sm">
              {(['Upcoming', 'Completed', 'Cancelled'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "flex-1 text-center py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer",
                    activeTab === tab
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* List */}
            <div className="space-y-4">
              {filteredAppointments.map((apt) => (
                <div 
                  key={apt.id}
                  className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-350 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  {/* Doctor Info */}
                  <div className="flex gap-4">
                    <img 
                      src={apt.photo} 
                      alt={apt.doctorName} 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-800 text-sm">{apt.doctorName}</h4>
                        <span className={cn("text-[9px] border px-2 py-0.5 rounded-full font-bold uppercase tracking-wider", apt.statusColor)}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-xs text-blue-600 font-bold">{apt.specialization}</p>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium pt-1">
                        <span className="flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-slate-400" />
                          {apt.hospital}
                        </span>
                        <span className="flex items-center gap-1">
                          <Video className="w-3.5 h-3.5 text-slate-400" />
                          {apt.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Date, Time & Actions */}
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 gap-3">
                    <div className="text-right space-y-0.5">
                      <div className="text-xs font-bold text-slate-800 flex items-center gap-1 justify-end">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" />
                        {apt.date}
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1 justify-end">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {apt.time}
                      </div>
                    </div>

                    {activeTab === 'Upcoming' && (
                      <div className="flex items-center gap-2">
                        {apt.type === 'Video' && (
                          <button 
                            onClick={() => setJoiningApt(apt)}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-4 py-2 rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all text-xs cursor-pointer"
                          >
                            Join Consultation
                          </button>
                        )}
                        <button 
                          onClick={() => setReschedulingApt(apt)}
                          className="p-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl transition-all cursor-pointer text-slate-500 hover:text-slate-700" title="Reschedule"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleCancel(apt.id)}
                          className="p-2 bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-100 hover:text-red-600 rounded-xl transition-all cursor-pointer text-slate-500" title="Cancel Appointment"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {activeTab !== 'Upcoming' && (
                      <button 
                        onClick={() => setViewingApt(apt)}
                        className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 font-bold px-3 py-2 rounded-xl text-xs cursor-pointer transition-all"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Details
                      </button>
                    )}
                  </div>

                </div>
              ))}

              {filteredAppointments.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/60">
                  <p className="text-sm text-slate-400 font-medium">No appointments in this category.</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Panel: Calendar Widget */}
          <div className="w-full lg:w-[300px] xl:w-[320px]">
            <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm space-y-4">
              
              {/* Calendar Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Appointment Calendar</h3>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
                    className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors border border-slate-200 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
                    className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors border border-slate-200 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Month Name */}
              <div className="text-center font-bold text-slate-800 text-sm py-1 border-y border-slate-100 bg-slate-50/50 rounded-lg">
                {months[currentDate.getMonth()]} {currentDate.getFullYear()}
              </div>

              {/* Weekday Names */}
              <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 uppercase">
                <div>Su</div>
                <div>Mo</div>
                <div>Tu</div>
                <div>We</div>
                <div>Th</div>
                <div>Fr</div>
                <div>Sa</div>
              </div>

              {/* Day Grid */}
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold">
                {blankDays.map((_, i) => (
                  <div key={`blank-${i}`} className="text-transparent">0</div>
                ))}
                {days.map((day) => {
                  const status = getAppointmentStatusForDay(day);
                  const isUpcoming = status === 'Confirmed' || status === 'Upcoming';
                  const isCompleted = status === 'Completed';

                  return (
                    <div 
                      key={`day-${day}`}
                      className={cn(
                        "h-8 flex items-center justify-center rounded-lg cursor-pointer transition-all relative",
                        isUpcoming ? "bg-blue-600 text-white shadow-sm font-bold scale-105" :
                        isCompleted ? "bg-green-100 text-green-700 shadow-sm font-bold border border-green-200" :
                        "text-slate-700 hover:bg-slate-50"
                      )}
                    >
                      {day}
                      {(isUpcoming || isCompleted) && (
                        <span className={cn("absolute bottom-1 w-1 h-1 rounded-full", isUpcoming ? "bg-white" : "bg-green-500")}></span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Key Indicators */}
              <div className="border-t border-slate-100 pt-3 text-[10px] text-slate-400 font-bold space-y-2 uppercase tracking-wide">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-blue-600 rounded-full inline-block"></span>
                  <span>Consultation Scheduled</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block"></span>
                  <span>Completed Appointment</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {joiningApt && (
        <VideoConsultationModal 
          doctorName={joiningApt.doctorName}
          doctorPhoto={joiningApt.photo}
          onEndCall={() => {
            setJoiningApt(null);
            // Optionally, mark as completed
            setAppointments(prev => prev.map(apt => apt.id === joiningApt.id ? { ...apt, status: 'Completed', statusColor: 'bg-slate-50 text-slate-600 border-slate-200' } : apt));
          }}
        />
      )}

      {reschedulingApt && (
        <RescheduleModal 
          doctorName={reschedulingApt.doctorName}
          currentDate={reschedulingApt.date}
          currentTime={reschedulingApt.time}
          onClose={() => setReschedulingApt(null)}
          onConfirm={(newDate, newTime) => handleReschedule(reschedulingApt.id, newDate, newTime)}
        />
      )}

      {viewingApt && (
        <AppointmentDetailsModal 
          appointment={viewingApt}
          onClose={() => setViewingApt(null)}
        />
      )}

    </MainLayout>
  );
}
