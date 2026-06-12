import { Link } from 'react-router-dom';
import { 
  HeartPulse, Shield, Brain, Plus, FileText, 
  Stethoscope, Dna, Activity, ArrowRight
} from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B1F6D] text-white overflow-hidden relative selection:bg-med-secondary selection:text-white">
      {/* Background Aurora & Particles */}
      <div className="absolute inset-0 z-0 bg-aurora opacity-30 animate-aurora"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-med-purple rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-med-accent rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      
      {/* Floating Background Icons */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden lg:block">
        <HeartPulse className="absolute top-[20%] left-[10%] w-12 h-12 text-med-accent/30 animate-float" style={{ animationDelay: '0s' }} />
        <Shield className="absolute top-[15%] right-[15%] w-16 h-16 text-med-success/30 animate-float" style={{ animationDelay: '1s' }} />
        <Brain className="absolute top-[60%] right-[8%] w-14 h-14 text-med-purple/30 animate-float" style={{ animationDelay: '2s' }} />
        <Plus className="absolute bottom-[20%] left-[15%] w-10 h-10 text-med-danger/30 animate-float" style={{ animationDelay: '3s' }} />
        <Stethoscope className="absolute top-[45%] left-[5%] w-16 h-16 text-med-secondary/30 animate-float" style={{ animationDelay: '4s' }} />
        <Dna className="absolute bottom-[30%] right-[20%] w-12 h-12 text-med-warning/30 animate-float" style={{ animationDelay: '5s' }} />
        <Activity className="absolute top-[30%] left-[30%] w-20 h-20 text-white/10 animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-med-secondary to-med-violet flex items-center justify-center shadow-lg shadow-med-secondary/30">
              <Plus className="w-5 h-5 text-white" strokeWidth={3} />
            </div>
            <span className="text-xl font-bold tracking-tight">MedClaim AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">
              Login
            </Link>
            <Link to="/register" className="bg-gradient-to-r from-med-secondary to-med-violet text-white px-5 py-2 rounded-full text-sm font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transition-all hover:-translate-y-0.5">
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="container mx-auto px-6 pt-16 pb-24 lg:pt-24 flex flex-col lg:flex-row items-center">
          
          {/* Left Content */}
          <div className="flex-1 lg:pr-12 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-6 text-sm font-medium">
              <div className="w-2 h-2 rounded-full bg-med-success animate-pulse"></div>
              AI-Powered Healthcare Platform
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Smarter Healthcare <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-med-accent via-med-secondary to-med-violet">Starts Here</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              AI-powered healthcare assistance, symptom analysis, department routing, medical intelligence, and insurance automation all in one intelligent platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/register" className="w-full sm:w-auto bg-gradient-to-r from-med-secondary to-med-violet text-white px-8 py-3.5 rounded-full text-base font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] transition-all hover:-translate-y-1 text-center flex items-center justify-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 rounded-full text-base font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                Watch Demo
              </button>
            </div>

            {/* Trust Section */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-slate-400 mb-4">Trusted by 10,000+ Patients & Healthcare Professionals</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0B1F6D] bg-gradient-to-br from-slate-200 to-slate-400 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <div className="ml-2">
                    <div className="flex items-center text-med-warning text-sm">
                      {'★★★★★'}
                    </div>
                    <div className="text-xs text-slate-300">4.9/5 (2.5k reviews)</div>
                  </div>
                </div>
                
                <div className="hidden sm:flex items-center gap-6 text-sm font-bold text-slate-300">
                  <div className="flex flex-col">
                    <span className="text-white text-xl">100+</span>
                    <span className="text-xs font-medium text-slate-400">Hospitals</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-xl">500+</span>
                    <span className="text-xs font-medium text-slate-400">Doctors</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-xl">98%</span>
                    <span className="text-xs font-medium text-slate-400">Accuracy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual - Custom MediBot */}
          <div className="flex-1 mt-16 lg:mt-0 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
              {/* Glowing Base */}
              <div className="absolute bottom-10 w-[80%] h-[20%] bg-med-secondary rounded-[100%] filter blur-[60px] opacity-60"></div>
              
              {/* Heartbeat Line behind robot */}
              <svg viewBox="0 0 400 100" className="absolute top-1/2 -translate-y-1/2 w-[150%] left-[-25%] stroke-med-accent fill-none opacity-40 z-0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 0 50 L 150 50 L 170 20 L 200 80 L 230 10 L 260 70 L 280 50 L 400 50" />
              </svg>

              <img 
                src="/medibot-3d.png" 
                alt="MediBot - AI Healthcare Assistant" 
                className="relative z-10 w-[90%] object-contain animate-float drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </div>

      </div>

      {/* White Section: Features & How it works */}
      <div className="relative z-20 bg-white text-slate-800 rounded-t-[40px] shadow-[0_-20px_50px_rgba(0,0,0,0.2)]">
        
        {/* Features Section */}
        <div id="features" className="container mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Intelligent Healthcare Features</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Everything you need to manage your health seamlessly in one premium platform.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'AI Symptom Analysis', desc: 'Describe symptoms naturally and get instant AI-driven insights.', icon: Stethoscope, color: 'text-med-secondary', bg: 'bg-blue-50' },
              { title: 'Smart Department Routing', desc: 'Find the correct specialist instantly based on your specific condition.', icon: Brain, color: 'text-med-purple', bg: 'bg-purple-50' },
              { title: 'Medical Report Intelligence', desc: 'AI understands and simplifies your complex medical reports and lab results.', icon: FileText, color: 'text-med-accent', bg: 'bg-cyan-50' },
              { title: 'Insurance Automation', desc: 'Pre-claim prediction, instant verification, and seamless processing.', icon: Shield, color: 'text-med-success', bg: 'bg-emerald-50' },
              { title: 'Family Health Vault', desc: 'Store, manage, and share your entire family\'s health records securely.', icon: HeartPulse, color: 'text-med-warning', bg: 'bg-amber-50' },
              { title: 'Emergency Assistance', desc: '24/7 one-tap emergency healthcare support and guidance.', icon: Plus, color: 'text-med-danger', bg: 'bg-red-50' }
            ].map((feature, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 ${feature.bg} rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform duration-500`}></div>
                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works Section */}
        <div id="how-it-works" className="bg-slate-50 py-24 border-t border-slate-100">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">How MedClaim AI Works</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">Simple steps to a smarter, more efficient healthcare experience.</p>
            </div>

            <div className="relative">
              {/* Connecting Line (Hidden on Mobile) */}
              <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-med-secondary via-med-purple to-med-accent rounded-full opacity-20"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
                {[
                  { step: '1', title: 'Describe Symptoms', desc: "Tell us how you're feeling" },
                  { step: '2', title: 'AI Analysis', desc: "Our AI analyzes your inputs" },
                  { step: '3', title: 'Get Recommendation', desc: "We recommend the right specialist" },
                  { step: '4', title: 'Doctor Appointment', desc: "Book instantly" },
                  { step: '5', title: 'Medical Records', desc: "Access your secure history" },
                  { step: '6', title: 'Insurance Claims', desc: "We simplify your claims" }
                ].map((item, i) => (
                  <div key={i} className="text-center relative">
                    <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-xl mb-6 relative z-10 border border-slate-50 group hover:scale-110 transition-transform duration-300">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-med-secondary to-med-violet opacity-0 group-hover:opacity-10 transition-opacity"></div>
                      <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-med-secondary to-med-violet">{item.step}</span>
                    </div>
                    <h4 className="font-bold text-sm mb-2">{item.title}</h4>
                    <p className="text-xs text-slate-500 px-4">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="py-24 text-center px-6">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to transform your healthcare?</h2>
          <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-r from-med-secondary to-med-violet text-white px-10 py-4 rounded-full text-lg font-bold shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_40px_rgba(124,58,237,0.5)] transition-all hover:-translate-y-1">
            Join MedClaim AI Today <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
