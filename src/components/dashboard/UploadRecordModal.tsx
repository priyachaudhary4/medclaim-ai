import { useState } from 'react';
import { X, Upload, FileText, Building, User } from 'lucide-react';

interface UploadRecordModalProps {
  onClose: () => void;
  onUpload: (record: any) => void;
}

export function UploadRecordModal({ onClose, onUpload }: UploadRecordModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Blood Report' | 'Prescription' | 'Scan' | 'Lab Report'>('Blood Report');
  const [doctor, setDoctor] = useState('');
  const [hospital, setHospital] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = () => {
    if (!name.trim()) return;
    
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      onUpload({
        id: `rec-${Date.now()}`,
        name,
        category,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
        doctor: doctor || 'Self Uploaded',
        hospital: hospital || 'N/A',
        size: (Math.random() * 5 + 1).toFixed(1) + ' MB',
        aiSummary: `AI Summary is pending generation for newly uploaded document: ${name}. Please check back later.`
      });
      setIsUploading(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 flex items-center justify-between border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
            <Upload className="w-5 h-5 text-blue-500" />
            Upload Medical Record
          </h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-500" />
              Document Name
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g., Recent Blood Test Results"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Category
            </label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none appearance-none cursor-pointer"
            >
              <option value="Blood Report">Blood Report</option>
              <option value="Prescription">Prescription</option>
              <option value="Scan">Scan</option>
              <option value="Lab Report">Lab Report</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-500" />
                Doctor
              </label>
              <input 
                type="text" 
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                placeholder="Dr. Name"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-blue-500" />
                Hospital/Lab
              </label>
              <input 
                type="text" 
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                placeholder="Hospital Name"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Fake dropzone */}
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-slate-50 mt-4 cursor-pointer hover:bg-slate-100 hover:border-blue-300 transition-all">
            <Upload className="w-8 h-8 text-blue-400 mb-2" />
            <p className="text-sm font-bold text-slate-700">Click or drag file to upload</p>
            <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG up to 10MB</p>
          </div>

        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
            disabled={isUploading}
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={!name.trim() || isUploading}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:shadow-md transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Uploading...
              </>
            ) : (
              'Upload Record'
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
