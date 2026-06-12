import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  FileText, Search, Upload, Download, Share2, Sparkles, CheckCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { UploadRecordModal } from '../components/dashboard/UploadRecordModal';

interface MedicalRecord {
  id: string;
  name: string;
  category: 'Blood Report' | 'Prescription' | 'Scan' | 'Lab Report';
  date: string;
  doctor: string;
  hospital: string;
  size: string;
  aiSummary: string;
}

const initialRecords: MedicalRecord[] = [
  {
    id: 'rec1',
    name: 'Complete Blood Count (CBC) Report',
    category: 'Blood Report',
    date: '02 Jun 2025',
    doctor: 'Dr. Rajesh Mehta',
    hospital: 'Fortis Hospital',
    size: '2.4 MB',
    aiSummary: 'All values are within normal limits, except for slightly low hemoglobin levels (11.8 g/dL). Recommend iron-rich diet and review in 3 months.'
  },
  {
    id: 'rec2',
    name: 'Chest X-Ray Diagnostic Report',
    category: 'Scan',
    date: '28 May 2025',
    doctor: 'Dr. Vikram Singh',
    hospital: 'Medanta Hospital',
    size: '5.1 MB',
    aiSummary: 'Clear lung fields without focal consolidation, effusion, or pneumothorax. Heart size is within normal parameters. Normal chest radiograph.'
  },
  {
    id: 'rec3',
    name: 'Cardiology Treatment Prescription',
    category: 'Prescription',
    date: '12 May 2025',
    doctor: 'Dr. Rajesh Mehta',
    hospital: 'Fortis Hospital',
    size: '1.2 MB',
    aiSummary: 'Prescribed Atorvastatin (10mg) for cholesterol control, once daily at night. Continued Lisinopril (5mg) daily for blood pressure management.'
  },
  {
    id: 'rec4',
    name: 'Thyroid Profile (T3, T4, TSH) Lab Results',
    category: 'Lab Report',
    date: '20 Apr 2025',
    doctor: 'Dr. Ananya Sharma',
    hospital: 'Max Hospital',
    size: '1.8 MB',
    aiSummary: 'TSH is elevated at 5.4 mIU/L, indicating mild subclinical hypothyroidism. Thyroid hormones T3 and T4 are within low-normal range. Follow up advised.'
  },
  {
    id: 'rec5',
    name: 'Brain MRI Scan & Diagnostics',
    category: 'Scan',
    date: '15 Apr 2025',
    doctor: 'Dr. Ananya Sharma',
    hospital: 'Max Hospital',
    size: '12.4 MB',
    aiSummary: 'Brain MRI shows no structural abnormalities, acute infarction, or hemorrhage. Ventricles and sulci are normal. Reassurance given for tension headaches.'
  }
];

export function MedicalRecords() {
  const [records, setRecords] = useState<MedicalRecord[]>(initialRecords);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSummary, setActiveSummary] = useState<MedicalRecord | null>(null);
  
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = ['All', 'Blood Report', 'Prescription', 'Scan', 'Lab Report'];

  const filteredRecords = records.filter(rec => {
    const matchesSearch = rec.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          rec.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || rec.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUploadNewRecord = (newRecord: MedicalRecord) => {
    setRecords([newRecord, ...records]);
    showToast(`Successfully uploaded: ${newRecord.name}`);
  };

  const handleDownload = (record: MedicalRecord) => {
    // Generate a mock text file content
    const fileContent = `MEDICAL RECORD: ${record.name}\n\nCategory: ${record.category}\nDate: ${record.date}\nDoctor: ${record.doctor}\nHospital: ${record.hospital}\n\n--- AI SUMMARY ---\n${record.aiSummary}`;
    
    // Create a blob and trigger download
    const blob = new Blob([fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${record.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(`Successfully downloaded: ${record.name}`);
  };

  const handleShare = (name: string) => {
    showToast(`Sharing link copied for: ${name}`);
  };

  return (
    <MainLayout>
      <div className="space-y-6 pb-10 relative">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              Medical Records
            </h2>
            <p className="text-xs text-slate-500 font-medium">Upload, organize, and summarize all your health documents.</p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs cursor-pointer shadow-md transition-all"
            >
              <Upload className="w-4 h-4" />
              Upload Document
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer flex-shrink-0",
                  selectedCategory === cat
                    ? "bg-blue-50 border-blue-200 text-blue-600"
                    : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                )}
              >
                {cat === 'All' ? 'All Records' : cat + 's'}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-[260px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search records, doctors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none font-medium"
            />
          </div>
        </div>

        {/* Records Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecords.map((rec) => (
            <div 
              key={rec.id}
              className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-350 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Info */}
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600 flex-shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[9px] bg-slate-100 border border-slate-200 text-slate-500 font-bold px-2 py-0.5 rounded uppercase font-mono">
                    {rec.category}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-xs leading-relaxed line-clamp-2" title={rec.name}>
                    {rec.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium">Uploaded on {rec.date}</p>
                </div>

                {/* Doctor & Hospital metadata */}
                <div className="space-y-1 text-slate-500 text-[11px] font-medium border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between">
                    <span>Doctor:</span>
                    <strong className="text-slate-700">{rec.doctor}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Hospital:</span>
                    <strong className="text-slate-700">{rec.hospital}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>File Size:</span>
                    <strong className="text-slate-700 font-mono">{rec.size}</strong>
                  </div>
                </div>

              </div>

              {/* Actions Footer */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button 
                  onClick={() => setActiveSummary(rec)}
                  className="flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-3 py-2 rounded-xl text-xs cursor-pointer transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Summary
                </button>

                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => handleDownload(rec)}
                    className="p-2 hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-xl transition-all cursor-pointer" title="Download Document"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => handleShare(rec.name)}
                    className="p-2 hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-xl transition-all cursor-pointer" title="Share Document"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/60">
            <p className="text-sm text-slate-400 font-medium">No records matching search parameters.</p>
          </div>
        )}

        {/* AI Summary Modal Popover */}
        {activeSummary && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-250/50 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  AI Summary Report
                </h3>
                <button 
                  onClick={() => setActiveSummary(null)}
                  className="text-xs text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <h4 className="font-bold text-slate-800 text-xs">{activeSummary.name}</h4>
                  <p className="text-[10px] text-slate-400">Extracted from {activeSummary.doctor} ({activeSummary.hospital})</p>
                </div>
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-slate-700 text-xs leading-relaxed font-medium">
                  {activeSummary.aiSummary}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button 
                  onClick={() => setActiveSummary(null)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-4 py-2 rounded-xl text-xs hover:from-blue-700 hover:to-indigo-700 transition-all cursor-pointer"
                >
                  Acknowledge
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upload Modal */}
        {isUploadModalOpen && (
          <UploadRecordModal 
            onClose={() => setIsUploadModalOpen(false)}
            onUpload={handleUploadNewRecord}
          />
        )}

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 fade-in duration-300 z-50">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm font-semibold">{toastMessage}</span>
          </div>
        )}

      </div>
    </MainLayout>
  );
}
