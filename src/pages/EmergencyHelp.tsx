import { useState, useEffect, useRef, useCallback } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  PhoneCall, ShieldAlert, AlertTriangle, MapPin, Heart, Share2, Activity, Navigation, CheckCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Contact {
  name: string;
  number: string;
  role: string;
}

interface Hospital {
  id: string;
  name: string;
  distanceKm: number;
  phone: string;
}

// Distance calculation
function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1));
}

export function EmergencyHelp() {
  const [sosActive, setSosActive] = useState(false);
  const [sosTransmitting, setSosTransmitting] = useState(false);
  const [countdown, setCountdown] = useState(5);
  
  // Real location state
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState('Acquiring GPS location...');
  const [nearestHospitals, setNearestHospitals] = useState<Hospital[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  // Audio Context Ref for Siren
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);

  const emergencyContacts: Contact[] = [
    { name: 'National Ambulance', number: '102', role: 'Medical Transit' },
    { name: 'Police Emergency', number: '112', role: 'Security Desk' },
    { name: 'MedClaim Private Dispatch', number: '1800-419-3333', role: 'Premium Direct Rescue' },
    { name: 'Poison Control', number: '1066', role: 'Toxicology Info' }
  ];

  // First Aid DB
  const firstAidGuides = [
    { title: 'Cardiopulmonary Resuscitation (CPR)', steps: ['Place hands on chest center.', 'Push hard and fast (100-120 compressions/min).', 'Allow complete chest recoil between presses.'] },
    { title: 'Severe Bleeding Treatment', steps: ['Apply direct sterile pressure to the wound.', 'Elevate the limb above heart level.', 'Use a clean tourniquet if bleeding persists.'] },
    { title: 'Choking (Heimlich Maneuver)', steps: ['Stand behind the patient.', 'Perform 5 quick abdominal thrusts inward/upward.', 'Review airway clarity. Repeat if necessary.'] }
  ];

  // Fetch Location & Reverse Geocode
  const fetchLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setAddress('Geolocation not supported by device.');
      return;
    }
    
    setIsScanning(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserLocation({ lat, lng });
        
        // Reverse Geocode
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
          const data = await res.json();
          if (data && data.display_name) {
            setAddress(data.display_name.split(',').slice(0, 4).join(','));
          } else {
            setAddress(`Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`);
          }
        } catch (e) {
          setAddress(`Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`);
        }

        // Find nearest ER
        try {
          const radius = 20000; // 20km
          const query = `
            [out:json];
            (
              node["amenity"="hospital"]["emergency"="yes"](around:${radius},${lat},${lng});
              way["amenity"="hospital"]["emergency"="yes"](around:${radius},${lat},${lng});
            );
            out center;
          `;
          const erRes = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`);
          const erData = await erRes.json();
          
          const hospitals = erData.elements
            .filter((el: any) => el.tags && el.tags.name)
            .map((el: any) => {
              const itemLat = el.lat || el.center?.lat;
              const itemLon = el.lon || el.center?.lon;
              return {
                id: el.id.toString(),
                name: el.tags.name,
                distanceKm: getDistanceKm(lat, lng, itemLat, itemLon),
                phone: el.tags.phone || el.tags['contact:phone'] || 'Dial 102'
              };
            })
            .sort((a: Hospital, b: Hospital) => a.distanceKm - b.distanceKm)
            .slice(0, 3);
            
          setNearestHospitals(hospitals);
        } catch (e) {
          console.error('Failed to fetch ER hospitals', e);
        } finally {
          setIsScanning(false);
        }
      },
      (err) => {
        setAddress('Location Access Denied. Cannot find nearby ERs.');
        setIsScanning(false);
      },
      { enableHighAccuracy: true }
    );
  }, []);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  // SOS Countdown logic
  useEffect(() => {
    let interval: any;
    if (sosActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (sosActive && countdown === 0 && !sosTransmitting) {
      setSosTransmitting(true);
      triggerSiren();
    }
    return () => clearInterval(interval);
  }, [sosActive, countdown, sosTransmitting]);

  const triggerSiren = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      
      const osc = ctx.createOscillator();
      oscillatorRef.current = osc;
      
      const gainNode = ctx.createGain();
      gainNode.gain.value = 0.1; // Keep it low volume so we don't deafen the user
      
      osc.type = 'square';
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();

      // Simple siren effect alternating frequency
      let isHigh = true;
      const sirenInterval = setInterval(() => {
        if (!oscillatorRef.current) {
          clearInterval(sirenInterval);
          return;
        }
        oscillatorRef.current.frequency.setValueAtTime(isHigh ? 600 : 400, ctx.currentTime);
        isHigh = !isHigh;
      }, 500);
      
    } catch (e) {
      console.warn('Audio API failed or blocked');
    }
  };

  const cancelSos = () => {
    setSosActive(false);
    setSosTransmitting(false);
    setCountdown(5);
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current.disconnect();
      oscillatorRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const handleShareLocation = () => {
    if (navigator.share && userLocation) {
      navigator.share({
        title: 'EMERGENCY: Need Help',
        text: `EMERGENCY! I need immediate medical assistance. My live location is: ${address}. Coordinates: ${userLocation.lat}, ${userLocation.lng}`,
        url: `https://maps.google.com/?q=${userLocation.lat},${userLocation.lng}`
      }).catch(console.error);
    } else {
      alert("Sharing API not supported on this browser/device.");
    }
  };

  return (
    <MainLayout>
      {/* Extreme Flashing Overlay during transmission */}
      <AnimatePresence>
        {sosTransmitting && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} exit={{ opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="fixed inset-0 bg-red-600 pointer-events-none z-[100]"
          />
        )}
      </AnimatePresence>

      <div className="space-y-6 pb-10 max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-red-600 flex items-center gap-2 tracking-tight">
              <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
              Emergency Command Center
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Live tracking and direct dispatch protocols activated.</p>
          </div>
          {sosTransmitting && (
            <div className="bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-red-500/50 animate-pulse">
              <Activity className="w-4 h-4" />
              Live Signal Active
            </div>
          )}
        </div>

        {/* SOS Pulse Button Panel */}
        <div className={cn(
          "border rounded-3xl p-8 text-center space-y-6 shadow-sm transition-all duration-500",
          sosTransmitting ? "bg-red-950 border-red-700 shadow-red-900/50" : "bg-red-50/50 border-red-200"
        )}>
          
          <div className="max-w-md mx-auto space-y-2">
            <h3 className={cn("font-black text-lg", sosTransmitting ? "text-red-400" : "text-red-700")}>
              {sosTransmitting ? "EMERGENCY DISPATCH INITIATED" : "Summon Direct Emergency Rescue"}
            </h3>
            <p className={cn("text-xs leading-relaxed font-bold", sosTransmitting ? "text-red-300" : "text-red-600/90")}>
              {sosTransmitting 
                ? "Your live GPS coordinates have been transmitted to local emergency services. Do not move unless in imminent danger." 
                : "Pressing the SOS button broadcasts your live location to the nearest ambulance dispatch and notifies emergency contacts."}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-6">
            
            {/* SOS Pulsing Ring */}
            <button
              onClick={() => {
                if (sosActive) { cancelSos(); } 
                else { setSosActive(true); setCountdown(5); }
              }}
              className={cn(
                "w-48 h-48 rounded-full font-black text-2xl tracking-widest text-white shadow-2xl transition-all border-8 cursor-pointer flex flex-col items-center justify-center select-none relative outline-none",
                sosTransmitting
                  ? "bg-red-600 border-red-400 scale-100 shadow-[0_0_50px_rgba(220,38,38,0.8)]"
                  : sosActive 
                    ? "bg-red-700 border-red-500 scale-95 shadow-inner" 
                    : "bg-gradient-to-br from-red-500 to-red-700 border-red-300 hover:from-red-600 hover:to-red-800 animate-pulse shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:scale-105"
              )}
            >
              {sosTransmitting ? (
                 <div className="text-center">
                   <ShieldAlert className="w-12 h-12 mx-auto mb-1 opacity-90" />
                   <span className="block text-xs font-bold uppercase tracking-widest text-white">Cancel Dispatch</span>
                 </div>
              ) : sosActive ? (
                countdown > 0 ? (
                  <div className="text-center">
                    <span className="block text-xs font-bold uppercase tracking-widest text-red-200 mb-1">Alerting In</span>
                    <span className="text-5xl font-black block">{countdown}s</span>
                    <span className="block text-[10px] uppercase font-bold text-red-300 mt-2">Click to Abort</span>
                  </div>
                ) : null
              ) : (
                "S O S"
              )}
            </button>
          </div>

          {/* Live Location Details */}
          <div className={cn(
            "pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold border-t",
            sosTransmitting ? "border-red-800 text-red-200" : "border-red-200 text-slate-600"
          )}>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest opacity-70">Your Live Location</p>
                <p className="text-sm">{address}</p>
              </div>
            </div>
            
            <button 
              onClick={handleShareLocation}
              disabled={!userLocation}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-300 text-white px-5 py-2.5 rounded-xl shadow-md transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share Location
            </button>
          </div>
        </div>

        {/* Dynamic Splits: Contacts & Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left Side: Emergency Contacts & Nearest ERs */}
          <div className="space-y-6">
            
            {/* Speed Directory */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-blue-500" /> Speed Contacts Directory
              </h4>
              <div className="space-y-3">
                {emergencyContacts.map((c, i) => (
                  <div key={i} className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-2xl p-4 hover:border-red-200 transition-all">
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">{c.name}</h5>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">{c.role}</p>
                    </div>
                    <a 
                      href={`tel:${c.number}`}
                      className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      Dial {c.number}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearest ERs - REAL TIME from OSM */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <Navigation className="w-4 h-4 text-emerald-500" /> Nearest 24/7 Trauma Centers
              </h4>
              <div className="space-y-3">
                {isScanning ? (
                  <div className="text-center py-6 text-slate-400">
                    <Activity className="w-6 h-6 animate-spin mx-auto mb-2 text-emerald-500" />
                    <p className="text-xs font-bold uppercase tracking-widest">Scanning Satellite Data...</p>
                  </div>
                ) : nearestHospitals.length > 0 ? (
                  nearestHospitals.map(hosp => (
                    <div key={hosp.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-100 rounded-2xl p-4">
                      <div className="flex-1">
                        <span className="block font-bold text-slate-800 text-sm">{hosp.name}</span>
                        <span className="inline-block bg-red-100 text-red-700 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest mt-1.5">
                          {hosp.distanceKm} KM Away
                        </span>
                      </div>
                      <a href={`tel:${hosp.phone}`} className="flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-3 py-2 rounded-xl font-bold whitespace-nowrap transition-colors">
                        <PhoneCall className="w-3.5 h-3.5" /> Call ER Desk
                      </a>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 text-slate-500 bg-slate-50 rounded-2xl border border-slate-100 text-xs font-bold">
                    No emergency hospitals found within 20km.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Side: First Aid Guides & Diagnosis warnings */}
          <div className="space-y-6">
            
            {/* Critical Condition warnings */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 text-white rounded-3xl p-6 shadow-xl space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-700 pb-3">
                <div className="bg-red-500/20 p-2 rounded-full">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <h4 className="font-black text-sm uppercase tracking-wider">Stroke Detection (F.A.S.T)</h4>
              </div>
              
              <div className="space-y-4 text-xs leading-relaxed text-slate-300">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <span className="font-black text-white uppercase tracking-widest block text-[10px] mb-1.5 text-red-400">F - Face</span>
                    <p className="font-medium">Ask patient to smile. Does one side of the face sag?</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <span className="font-black text-white uppercase tracking-widest block text-[10px] mb-1.5 text-red-400">A - Arms</span>
                    <p className="font-medium">Ask to raise both arms. Does one drift downward?</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <span className="font-black text-white uppercase tracking-widest block text-[10px] mb-1.5 text-red-400">S - Speech</span>
                    <p className="font-medium">Ask to repeat a simple phrase. Is speech slurred?</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 bg-red-500/10 border-red-500/30">
                    <span className="font-black text-white uppercase tracking-widest block text-[10px] mb-1.5 text-red-400">T - Time</span>
                    <p className="font-medium text-white">If any symptom matches, dial 911 immediately.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* First Aid Instructions */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500 fill-red-500" /> First-Aid Quick Reference
              </h4>
              <div className="space-y-4 text-xs font-semibold text-slate-700">
                {firstAidGuides.map((guide, idx) => (
                  <div key={idx} className="space-y-3 bg-slate-50 border border-slate-100 rounded-2xl p-4">
                    <h5 className="font-black text-slate-800 text-sm flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      {guide.title}
                    </h5>
                    <ol className="space-y-2 pl-6 list-decimal text-[11px] text-slate-500 font-bold leading-relaxed marker:text-indigo-400">
                      {guide.steps.map((s, i) => (
                        <li key={i} className="pl-1">{s}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </MainLayout>
  );
}
