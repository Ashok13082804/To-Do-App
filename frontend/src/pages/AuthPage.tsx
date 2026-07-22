import React, { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { ShieldCheck, Fingerprint, Lock, Mail, User as UserIcon, Sparkles, Key } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [show2FA, setShow2FA] = useState(false);

  const { setAuth } = useAuthStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful login
    setAuth(
      {
        id: 1,
        email: email || 'user@local.ai',
        username: username || 'OfflineDeveloper',
        theme: 'dark',
        accent_color: '#6366f1',
        xp: 350,
        level: 3,
        coins: 80,
        streak: 5,
        productivity_score: 90
      },
      'local_demo_jwt_token_12345'
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Animated Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-slate-800 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white font-outfit">OmniTask <span className="text-indigo-400">AI</span></h2>
          <p className="text-xs text-slate-400 mt-1">Enterprise Offline Productivity Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@local.domain"
                  className="w-full pl-9 pr-4 py-2 text-xs glass-input rounded-xl"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Username / Email</label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="OfflineUser"
                className="w-full pl-9 pr-4 py-2 text-xs glass-input rounded-xl"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-9 pr-4 py-2 text-xs glass-input rounded-xl"
                required
              />
            </div>
          </div>

          {/* Biometric WebAuthn Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/25 transition-all"
            >
              {isLogin ? 'Sign In to Local Platform' : 'Create Offline Account'}
            </button>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 text-slate-400">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="hover:text-indigo-400 transition-colors"
            >
              {isLogin ? "Need an account? Register" : "Already registered? Login"}
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Fingerprint className="w-3.5 h-3.5" />
              <span>Biometric Passkey</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
