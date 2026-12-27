import React, { useState } from 'react';
import { 
  User, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  AlertCircle,
  KeyRound,
  ArrowRight
} from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function LoginScreen({ users, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanUser || !cleanPass) {
      setErrorMsg('യൂസർനെയിമും പാസ്‌വേഡും രേഖപ്പെടുത്തുക.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Find matching user
      const matchedUser = (users || []).find(
        u => u.username.toLowerCase() === cleanUser && u.password === cleanPass
      );

      if (!matchedUser) {
        setErrorMsg('യൂസർനെയിം അല്ലെങ്കിൽ പാസ്‌വേഡ് തെറ്റാണ്!');
        setIsLoading(false);
        return;
      }

      if (matchedUser.status === 'inactive') {
        setErrorMsg('ഈ അക്കൗണ്ട് താൽക്കാലികമായി നിർജ്ജീവമാക്കിയിരിക്കുന്നു (Inactive). അഡ്മിനുമായി ബന്ധപ്പെടുക.');
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      onLogin(matchedUser);
    }, 400);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 sm:p-6 text-slate-100 overflow-hidden">
      
      {/* Modern Ambient Gradient Mesh & Dot Grid */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] bg-emerald-500/15 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 w-[28rem] h-[28rem] bg-teal-500/15 rounded-full blur-[100px]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 w-[24rem] h-[24rem] bg-indigo-500/10 rounded-full blur-[110px]" />

      <div className="relative w-full max-w-[420px] bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[28px] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
        
        {/* Top Accent Line */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400" />

        {/* Header */}
        <div className="px-7 pt-8 pb-6 text-center border-b border-white/[0.07] relative">
          <div className="w-20 h-20 mx-auto bg-white rounded-2xl p-2 shadow-xl shadow-black/30 ring-4 ring-white/10 flex items-center justify-center mb-4">
            <img 
              src={logoImg} 
              alt="Puduppady Grama Panchayat Emblem" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-[10px] uppercase font-semibold tracking-wider text-emerald-300">
            <ShieldCheck className="w-3 h-3" />
            <span>ഗവൺമെന്റ് ഓഫ് കേരള • LSGD</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-white mt-3 leading-tight">
            പുതുപ്പാടി ഗ്രാമപഞ്ചായത്ത്
          </h1>
          <p className="text-xs text-slate-400 font-medium mt-1">
            മെമ്പേഴ്സ് ഓണറേറിയം & ഹാജർ പോർട്ടൽ
          </p>
        </div>

        {/* Login Form */}
        <div className="p-7 space-y-5">
          
          <div className="text-center">
            <h2 className="text-sm font-bold text-slate-100">
              സുരക്ഷിത ലോഗിൻ
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              പ്രവേശനത്തിന് യൂസർനെയിമും പാസ്‌വേഡും നൽകുക
            </p>
          </div>

          {/* Error Alert Box */}
          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-400/30 text-rose-200 px-3.5 py-2.5 rounded-2xl text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Username Input */}
            <div>
              <label className="block font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span>യൂസർനെയിം (Username)</span>
              </label>
              <input
                type="text"
                required
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/[0.06] border border-white/10 hover:border-white/20 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/60 font-medium transition"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                <span>പാസ്‌വേഡ് (Password)</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/[0.06] border border-white/10 hover:border-white/20 rounded-2xl pl-4 pr-11 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/60 font-medium transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 active:scale-[0.99] text-slate-950 font-bold py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed text-sm mt-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                  <span>പരിശോധിക്കുന്നു...</span>
                </>
              ) : (
                <>
                  <span>ലോഗിൻ ചെയ്യുക</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

        </div>

      </div>

      {/* Footer copyright */}
      <div className="relative mt-6 text-center text-xs text-slate-500 font-medium">
        പുതുപ്പാടി ഗ്രാമപഞ്ചായത്ത് കാര്യാലയം • കോഴിക്കോട് ജില്ല
      </div>

    </div>
  );
}
