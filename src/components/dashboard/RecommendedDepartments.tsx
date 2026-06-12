import { useRef } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const departments = [
  {
    name: 'Cardiology',
    description: 'Heart & Vascular Care',
    doctors: '32 Doctors',
    emoji: '❤️',
    iconBg: 'bg-red-50/50'
  },
  {
    name: 'Neurology',
    description: 'Brain & Nerve Care',
    doctors: '28 Doctors',
    emoji: '🧠',
    iconBg: 'bg-purple-50/50'
  },
  {
    name: 'Orthopedics',
    description: 'Bone & Joint Care',
    doctors: '26 Doctors',
    emoji: '🦴',
    iconBg: 'bg-blue-50/50'
  },
  {
    name: 'Gastroenterology',
    description: 'Digestive System Care',
    doctors: '18 Doctors',
    imgSrc: '/stomach_icon.png',
    iconBg: 'bg-emerald-50/50'
  },
  {
    name: 'Dermatology',
    description: 'Skin & Hair Care',
    doctors: '20 Doctors',
    imgSrc: '/skin_icon.png',
    iconBg: 'bg-amber-50/50'
  },
  {
    name: 'Pulmonology',
    description: 'Lung & Respiratory Care',
    doctors: '22 Doctors',
    imgSrc: '/lungs_icon.png',
    iconBg: 'bg-sky-50/50'
  }
];

export function RecommendedDepartments() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 250, behavior: 'smooth' });
    }
  };

  return (
    <div className="mt-4 lg:mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-bold text-slate-800">Recommended Departments</h3>
        <button onClick={() => navigate('/departments')} className="text-med-primary text-xs font-medium flex items-center gap-1 hover:underline cursor-pointer">
          View All Departments <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex items-center gap-4 overflow-x-auto pb-2 scroll-smooth relative [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {departments.map((dept, index) => {
          return (
            <div 
              key={index}
              onClick={() => navigate('/departments')}
              className="bg-white rounded-2xl p-4 min-w-[150px] flex-shrink-0 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-3 ${dept.iconBg}`}>
                {dept.imgSrc ? (
                  <img src={dept.imgSrc} alt={dept.name} className="w-10 h-10 object-contain drop-shadow-sm mix-blend-multiply" />
                ) : (
                  <span className="text-3xl drop-shadow-sm">{dept.emoji}</span>
                )}
              </div>
              <h4 className="font-bold text-slate-800 text-[11px] mb-0.5">{dept.name}</h4>
              <p className="text-[10px] text-slate-500 mb-2 h-6">{dept.description}</p>
              <p className="text-[10px] font-semibold text-med-primary">{dept.doctors}</p>
            </div>
          );
        })}
        
        {/* Next Arrow Button */}
        <button 
          onClick={scrollRight}
          className="min-w-[40px] h-[140px] bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-med-primary hover:bg-slate-50 transition-colors flex-shrink-0 sticky right-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
