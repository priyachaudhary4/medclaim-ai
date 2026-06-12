import { Link, useNavigate } from 'react-router-dom';
import { Eye, Mail, Lock, Shield, HeartPulse } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans selection:bg-med-secondary selection:text-white">
      
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-col flex-1 bg-[#0B1F6D] relative overflow-hidden text-white p-12">
        <div className="absolute inset-0 bg-aurora opacity-20 animate-aurora"></div>
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-med-purple rounded-full mix-blend-screen blur-[100px] opacity-50"></div>
        
        <div className="relative z-10 flex items-center gap-2 mb-16">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-med-secondary to-med-violet flex items-center justify-center">
            <span className="text-white font-bold text-lg leading-none">+</span>
          </div>
          <span className="text-xl font-bold tracking-tight">MedClaim AI</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
          <p className="text-slate-300 text-lg mb-12">Access your AI healthcare assistant and health insights.</p>
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
          <div className="relative w-80 h-80 flex items-center justify-center">
            <div className="absolute inset-0 bg-med-secondary rounded-full filter blur-[60px] opacity-30 animate-pulse-slow"></div>
            <img src="/medibot-3d.png" alt="MediBot" className="w-full h-full object-contain animate-float drop-shadow-2xl z-10" />
            
            {/* Floating icons */}
            <div className="absolute top-10 left-0 bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 animate-float" style={{animationDelay: '1s'}}>
              <HeartPulse className="w-6 h-6 text-med-accent" />
            </div>
            <div className="absolute bottom-10 right-0 bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 animate-float" style={{animationDelay: '2s'}}>
              <Shield className="w-6 h-6 text-med-success" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-3 gap-6 pt-12 border-t border-white/10">
          <div>
            <h4 className="text-2xl font-bold">10K+</h4>
            <p className="text-xs text-slate-300">Happy Patients</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold">98%</h4>
            <p className="text-xs text-slate-300">Accuracy Rate</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold">24/7</h4>
            <p className="text-xs text-slate-300">AI Support</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 bg-white relative">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-70 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-50 rounded-full blur-[100px] opacity-70 pointer-events-none"></div>
        
        <div className="w-full max-w-md relative z-10">
          <div className="lg:hidden flex items-center gap-2 mb-12 justify-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-med-secondary to-med-violet flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">+</span>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">MedClaim AI</span>
          </div>

          <div className="text-center lg:text-left mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Login to your account</h2>
            <p className="text-slate-500">Welcome back! Please enter your details.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                  type="email" 
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-med-secondary focus:border-med-secondary outline-none transition-all bg-slate-50 focus:bg-white" 
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                  type="password" 
                  className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-med-secondary focus:border-med-secondary outline-none transition-all bg-slate-50 focus:bg-white" 
                  placeholder="Enter your password"
                  required
                />
                <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
                  <Eye className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" type="checkbox" className="h-4 w-4 text-med-secondary focus:ring-med-secondary border-slate-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm font-medium text-med-secondary hover:text-med-violet">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-gradient-to-r from-med-secondary to-med-violet hover:shadow-lg hover:shadow-med-secondary/30 transition-all hover:-translate-y-0.5">
              Sign In
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <button className="flex justify-center items-center py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <svg className="h-5 w-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                <span className="sr-only">Sign in with Google</span>
              </button>
              <button className="flex justify-center items-center py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <svg className="h-5 w-5" fill="#00a4ef" viewBox="0 0 24 24"><path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z"/></svg>
                <span className="sr-only">Sign in with Microsoft</span>
              </button>
              <button className="flex justify-center items-center py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c-2.761 0-5 2.239-5 5s2.239 5 5 5 5-2.239 5-5-2.239-5-5-5zm0-2c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm-4.326-4.558c.456-1.571 1.706-2.929 3.238-3.351-.102-1.745-1.545-3.234-3.242-3.411-.531 1.625-2.029 2.924-3.527 3.284.148 1.83 1.745 3.189 3.531 3.478zm6.549-3.921c-1.396.126-2.639 1.139-3.131 2.457-1.127.135-2.148.693-2.825 1.488-1.157 1.343-1.63 3.018-1.282 4.675 1.48.337 3.085-.298 4.093-1.481 1.189-1.393 1.675-3.239 1.145-4.872 1.486-.339 3.03.354 4.004 1.549 1.156 1.332 1.616 3.037 1.258 4.694 1.503.286 3.125-.429 4.088-1.688 1.168-1.428 1.579-3.264.993-4.887-1.378-.456-2.936.196-3.953 1.385-1.196 1.382-1.666 3.253-1.11 4.896l1.242-1.517zM17.75 3.518c-1.387-1.129-3.235-1.583-4.996-1.194.512-1.71 2.015-3.048 3.731-3.324-1.353 1.148-3.056 1.7-4.708 1.531-.225 1.737 1.125 3.329 2.87 3.774 1.458-.949 3.197-1.365 4.882-1.077 1.62-.275 3.276.196 4.664 1.256-1.474-.82-3.155-1.164-4.825-.87-1.439.992-2.589 2.404-3.28 3.992.361-1.761 1.593-3.219 3.141-4.043.149 1.766-1.073 3.424-2.825 3.921 1.411-1.026 2.505-2.483 3.125-4.108-.431 1.777-1.728 3.208-3.348 3.931-.106-1.758 1.257-3.328 2.983-3.722z" fill="#000000"/></svg>
                <span className="sr-only">Sign in with Apple</span>
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-med-secondary hover:text-med-violet transition-colors">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
