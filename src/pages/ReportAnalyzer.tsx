import { useState, useRef } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { 
  FileSearch, Upload, FileText, Sparkles, RefreshCw, FileCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

interface ExtractedReport {
  patientName: string;
  hospital: string;
  doctor: string;
  diagnosis: string;
  medications: string[];
  testResults: { test: string; value: string; status: 'Normal' | 'High' | 'Low' }[];
  summary: string;
}

export function ReportAnalyzer() {
  const [fileSelected, setFileSelected] = useState(false);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisFinished, setAnalysisFinished] = useState(false);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mockExtractedData: ExtractedReport = {
    patientName: 'Priya Sharma',
    hospital: 'Fortis Hospital',
    doctor: 'Dr. Rajesh Mehta',
    diagnosis: 'Mild iron-deficiency anemia & Borderline hypercholesterolemia',
    medications: [
      'Ferrous Sulfate 325mg (1x daily for 30 days)',
      'Atorvastatin 10mg (1x daily at night)'
    ],
    testResults: [
      { test: 'Hemoglobin', value: '11.8 g/dL', status: 'Low' },
      { test: 'Total Cholesterol', value: '208 mg/dL', status: 'High' },
      { test: 'Serum Iron', value: '45 mcg/dL', status: 'Low' },
      { test: 'Triglycerides', value: '142 mg/dL', status: 'Normal' }
    ],
    summary: 'The report indicates slight anemia, which explains recent reports of fatigue. Total cholesterol is borderline high. Liver and kidney profiles are within completely normal ranges.'
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      
      const sizeInMB = file.size / (1024 * 1024);
      if (sizeInMB < 1) {
        setFileSize(`${(file.size / 1024).toFixed(1)} KB`);
      } else {
        setFileSize(`${sizeInMB.toFixed(1)} MB`);
      }
      
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        setFilePreview(url);
      } else {
        setFilePreview(null);
      }

      setFileSelected(true);
      setAnalyzing(true);
      setAnalysisFinished(false);

      // Simulate scanning
      setTimeout(() => {
        setAnalyzing(false);
        setAnalysisFinished(true);
      }, 2500);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 pb-10">
        
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <FileSearch className="w-5 h-5 text-blue-500" />
            AI Medical Report Analyzer
          </h2>
          <p className="text-xs text-slate-500 font-medium">Extract vital biometrics and summarize clinical reports using AI.</p>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Panel: Dropzone & Upload */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between h-[450px]">
            <div>
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Upload Zone</h3>
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileChange}
                accept=".pdf,image/*"
              />
              <div 
                onClick={handleUploadClick}
                className={cn(
                  "border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all h-[260px] flex flex-col items-center justify-center space-y-3 mt-4",
                  fileSelected 
                    ? "border-blue-300 bg-blue-50/20" 
                    : "border-slate-300 hover:border-blue-400 bg-slate-55/30 hover:bg-slate-50"
                )}
              >
                <div className="p-4 bg-blue-50 text-blue-600 rounded-full">
                  {fileSelected ? <FileCheck className="w-8 h-8" /> : <Upload className="w-8 h-8 animate-bounce" />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs">
                    {fileSelected ? fileName : 'Drag & Drop Report Here'}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium">
                    {fileSelected ? fileSize : 'Supports PDF, JPEG, PNG, or Scans up to 15MB'}
                  </p>
                </div>
                {!fileSelected && (
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-xl text-[11px] shadow-sm transition-all">
                    Choose File
                  </button>
                )}
              </div>
            </div>

            {fileSelected && (
              <button 
                onClick={() => {
                  setFileSelected(false);
                  setAnalysisFinished(false);
                }}
                className="w-full bg-slate-55 border border-slate-200 text-slate-600 font-bold py-2.5 rounded-xl text-xs hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Upload Different File
              </button>
            )}
          </div>

          {/* Center Panel: Document Preview & AI Scan Overlay */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-4 h-[450px] relative overflow-hidden flex flex-col">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Document Preview</h3>
            
            <div className="flex-1 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-center p-4 relative overflow-hidden">
              {fileSelected ? (
                filePreview ? (
                  <img src={filePreview} alt="Document preview" className="max-h-full max-w-full object-contain rounded-lg opacity-80" />
                ) : (
                  <div className="text-center space-y-2 opacity-65 relative">
                    <FileText className="w-16 h-16 text-slate-400 mx-auto" />
                    <span className="text-xs font-bold text-slate-700 block">{fileName}</span>
                    <span className="text-[10px] text-slate-400 block">Document Preview - Standard Mode</span>
                  </div>
                )
              ) : (
                <p className="text-xs text-slate-400 font-medium">Upload a document on the left to see preview.</p>
              )}

              {/* Scanning Laser Animation */}
              {analyzing && (
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent flex flex-col justify-start">
                  <div className="w-full bg-blue-500 h-1 shadow-[0_0_12px_rgba(59,130,246,0.8)] animate-pulse" style={{
                    animationDuration: '1s',
                    transform: 'translateY(100%)',
                    animationIterationCount: 'infinite'
                  }}></div>
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/15 backdrop-blur-[1px]">
                    <div className="bg-white/95 border border-slate-200 rounded-xl px-4 py-2.5 shadow-md flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-blue-500 animate-spin" />
                      <span className="text-xs font-bold text-slate-800">MediBot OCR Scanning...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Extraction Output */}
          <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col h-[450px]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">AI Analysis Results</h3>
              {analysisFinished && <Sparkles className="w-4 h-4 text-blue-500" />}
            </div>

            <div className="flex-1 overflow-y-auto pr-1 scrollbar-hide space-y-4">
              {analysisFinished ? (
                <div className="space-y-4 text-xs">
                  
                  {/* Bio Metadata */}
                  <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-150 rounded-xl p-3">
                    <div>
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">Patient Name</span>
                      <strong className="text-slate-800 font-semibold">{mockExtractedData.patientName}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">Doctor</span>
                      <strong className="text-slate-800 font-semibold">{mockExtractedData.doctor}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">Hospital</span>
                      <strong className="text-slate-800 font-semibold">{mockExtractedData.hospital}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">Date Examined</span>
                      <strong className="text-slate-800 font-semibold">08 Jun 2025</strong>
                    </div>
                  </div>

                  {/* Diagnosis */}
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Diagnosis</span>
                    <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-2.5 text-blue-700 font-semibold">
                      {mockExtractedData.diagnosis}
                    </div>
                  </div>

                  {/* Lab Test Results */}
                  <div className="space-y-2">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Test Results</span>
                    <div className="space-y-1.5">
                      {mockExtractedData.testResults.map((tr, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-slate-50 rounded-lg p-2 text-[11px] font-medium border border-slate-100">
                          <span className="text-slate-600">{tr.test}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 font-mono">{tr.value}</span>
                            <span className={cn(
                              "px-1.5 py-0.5 rounded text-[9px] font-bold",
                              tr.status === 'Normal' ? 'bg-green-50 text-green-700 border border-green-200' :
                              tr.status === 'High' ? 'bg-red-50 text-red-700 border border-red-200' :
                              'bg-orange-50 text-orange-700 border border-orange-200'
                            )}>
                              {tr.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">AI Summary Overview</span>
                    <p className="text-slate-600 leading-relaxed font-medium bg-slate-50 rounded-lg p-2.5">
                      {mockExtractedData.summary}
                    </p>
                  </div>

                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-center p-4">
                  <p className="text-xs text-slate-400 font-medium">
                    {analyzing 
                      ? 'Analyzing and parsing structure... results will appear here shortly.' 
                      : 'Please select and upload a clinical document to trigger AI extraction.'
                    }
                  </p>
                </div>
              )}
            </div>

            {/* Actions footer */}
            {analysisFinished && (
              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 mt-auto">
                <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2 rounded-xl text-xs shadow-sm transition-all cursor-pointer text-center">
                  Download PDF
                </button>
                <button className="bg-slate-50 border border-slate-250 text-slate-600 font-bold py-2 rounded-xl text-xs hover:bg-slate-100 transition-all cursor-pointer text-center">
                  Share Report
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </MainLayout>
  );
}
