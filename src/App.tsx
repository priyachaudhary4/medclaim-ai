import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { Dashboard } from './pages/Dashboard';
import { AIHealthAssistant } from './pages/AIHealthAssistant';
import { SymptomChecker } from './pages/SymptomChecker';
import { Departments } from './pages/Departments';
import { Doctors } from './pages/Doctors';
import { Appointments } from './pages/Appointments';
import { MedicalRecords } from './pages/MedicalRecords';
import { InsuranceClaims } from './pages/InsuranceClaims';
import { ReportAnalyzer } from './pages/ReportAnalyzer';
import { HealthInsights } from './pages/HealthInsights';
import { FamilyVault } from './pages/FamilyVault';
import { Medications } from './pages/Medications';
import { HospitalFinder } from './pages/HospitalFinder';
import { EmergencyHelp } from './pages/EmergencyHelp';
import { HealthIntelligence } from './pages/HealthIntelligence';
import { Settings } from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ai-health-assistant" element={<AIHealthAssistant />} />
        <Route path="/symptom-checker" element={<SymptomChecker />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/medical-records" element={<MedicalRecords />} />
        <Route path="/insurance-claims" element={<InsuranceClaims />} />
        <Route path="/report-analyzer" element={<ReportAnalyzer />} />
        <Route path="/health-insights" element={<HealthInsights />} />
        <Route path="/family-vault" element={<FamilyVault />} />
        <Route path="/medications" element={<Medications />} />
        <Route path="/hospital-finder" element={<HospitalFinder />} />
        <Route path="/emergency-help" element={<EmergencyHelp />} />
        <Route path="/health-intelligence" element={<HealthIntelligence />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
