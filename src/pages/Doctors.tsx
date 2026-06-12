import { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  UserRound, Search, Star, Building, ArrowUpDown
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { getDoctors } from '../lib/doctors';
import { BookingModal } from '../components/doctors/BookingModal';
import { ChatModal } from '../components/doctors/ChatModal';
import { PaymentModal } from '../components/doctors/PaymentModal';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
  location: string;
  experience: number;
  rating: number;
  reviews: number;
  fee: number;
  slots: string[];
  photo: string;
  availableToday: boolean;
}

export function Doctors() {
  const [searchParams] = useSearchParams();
  const departmentParam = searchParams.get('department') || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(departmentParam);
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [chatDoctor, setChatDoctor] = useState<Doctor | null>(null);
  const [paymentDoctor, setPaymentDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (departmentParam) {
      setSelectedDept(departmentParam);
    }
  }, [departmentParam]);

  const doctorsData: Doctor[] = getDoctors();


  const departments = [
    'All',
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Dermatology',
    'ENT',
    'Ophthalmology',
    'Pulmonology',
    'Gastroenterology',
    'Nephrology',
    'Urology',
    'Endocrinology',
    'Gynecology',
    'Pediatrics',
    'Psychiatry',
    'Oncology',
    'Dentistry'
  ];
  const locations = ['All', 'Delhi NCR', 'Gurugram'];

  const filteredDoctors = doctorsData
    .filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doc.specialization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'All' || doc.specialization === selectedDept;
      const matchesLoc = selectedLocation === 'All' || doc.location === selectedLocation;
      const matchesAvail = selectedAvailability === 'All' || 
                            (selectedAvailability === 'Today' && doc.availableToday);
      return matchesSearch && matchesDept && matchesLoc && matchesAvail;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.experience - a.experience;
      if (sortBy === 'feeAsc') return a.fee - b.fee;
      if (sortBy === 'feeDesc') return b.fee - a.fee;
      return 0;
    });

  return (
    <MainLayout>
      <div className="space-y-6 pb-10">
        
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <UserRound className="w-5 h-5 text-blue-500" />
            Doctors Directory
          </h2>
          <p className="text-xs text-slate-500 font-medium">Find and connect with clinical experts instantly.</p>
        </div>

        {/* Filters Panel */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search name, expertise..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/60 rounded-xl py-2 pl-9 pr-3 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              />
            </div>

            {/* Department Filter */}
            <div className="relative">
              <select 
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/60 rounded-xl py-2 px-3 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium appearance-none cursor-pointer"
              >
                <option disabled value="">Select Department</option>
                {departments.map((dept, i) => (
                  <option key={i} value={dept}>{dept === 'All' ? 'All Departments' : dept}</option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <select 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/60 rounded-xl py-2 px-3 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium cursor-pointer"
              >
                {locations.map((loc, i) => (
                  <option key={i} value={loc}>{loc === 'All' ? 'All Locations' : loc}</option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div>
              <select 
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/60 rounded-xl py-2 px-3 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium cursor-pointer"
              >
                <option value="All">Any Availability</option>
                <option value="Today">Available Today</option>
              </select>
            </div>

          </div>

          {/* Sorter and Count */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-slate-100 pt-3 gap-3">
            <span className="text-xs text-slate-500 font-medium">Showing <strong className="text-slate-800">{filteredDoctors.length}</strong> available specialists</span>
            
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none outline-none text-xs text-slate-600 font-semibold cursor-pointer"
              >
                <option value="rating">Sort by Rating</option>
                <option value="experience">Sort by Experience</option>
                <option value="feeAsc">Fee: Low to High</option>
                <option value="feeDesc">Fee: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Doctor List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div 
              key={doc.id}
              className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Doctor Bio */}
                <div className="flex gap-4">
                  <img 
                    src={doc.photo} 
                    alt={doc.name} 
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-100 flex-shrink-0"
                  />
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-800 text-sm truncate">{doc.name}</h3>
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" title="Verified Professional"></span>
                    </div>
                    <p className="text-xs text-blue-600 font-bold">{doc.specialization}</p>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                      <Building className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{doc.hospital} ({doc.location})</span>
                    </div>
                  </div>
                </div>

                {/* Rating & Stats */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-2.5 text-center">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">Rating</span>
                    <span className="text-xs font-bold text-slate-800 flex items-center justify-center gap-0.5 mt-0.5">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      {doc.rating}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">Experience</span>
                    <span className="text-xs font-extrabold text-slate-800 mt-0.5 block">{doc.experience} Yrs</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">Consult Fee</span>
                    <span className="text-xs font-extrabold text-slate-800 mt-0.5 block">₹{doc.fee}</span>
                  </div>
                </div>

                {/* Slots */}
                <div className="space-y-1.5">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Available Slots</span>
                  <div className="flex flex-wrap gap-1.5">
                    {doc.slots.map((slot, i) => (
                      <span 
                        key={i} 
                        className="bg-blue-50 border border-blue-100 text-blue-600 font-semibold px-2 py-0.5 rounded text-[10px] block"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
                <button 
                  onClick={() => setBookingDoctor(doc)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all text-xs cursor-pointer text-center"
                >
                  Book Appointment
                </button>
                <button 
                  onClick={() => setChatDoctor(doc)}
                  className="bg-slate-50 border border-slate-200 text-slate-700 font-bold py-2.5 rounded-xl hover:bg-slate-100 transition-all text-xs cursor-pointer text-center"
                >
                  Chat with Doctor
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/60">
            <p className="text-sm text-slate-400 font-medium">No doctors found matching your filters.</p>
          </div>
        )}

      </div>

      {bookingDoctor && (
        <BookingModal 
          doctor={bookingDoctor} 
          onClose={() => setBookingDoctor(null)} 
          onConfirm={(date, time) => {
            setBookingDoctor(null);
            setPaymentDoctor(bookingDoctor);
          }}
        />
      )}

      {chatDoctor && (
        <ChatModal 
          doctor={chatDoctor} 
          onClose={() => setChatDoctor(null)} 
          onProceedToPay={() => {
            setChatDoctor(null);
            setPaymentDoctor(chatDoctor);
          }}
        />
      )}

      {paymentDoctor && (
        <PaymentModal 
          amount={paymentDoctor.fee} 
          doctorName={paymentDoctor.name} 
          onClose={() => setPaymentDoctor(null)} 
          onSuccess={() => setPaymentDoctor(null)}
        />
      )}
    </MainLayout>
  );
}
