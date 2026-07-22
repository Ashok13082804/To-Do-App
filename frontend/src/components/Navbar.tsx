import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { useAIStore } from '../store/useAIStore';
import { Sun, Moon, Sparkles, ShieldCheck, Bell, Search, Award, LogOut } from 'lucide-react';

interface NavbarProps {
  onSearchClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const { user, logout } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const { toggleFloating } = useAIStore();

  return (
    <header className="h-16 glass-panel border-b sticky top-0 z-30 px-6 flex items-center justify-between transition-colors">
      {/* Left: Search Bar */}
      <div className="flex items-center space-x-4 w-1/3">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks, notes, documents (Press Ctrl+K)..."
            className="w-full pl-9 pr-4 py-1.5 rounded-full text-xs glass-input transition-all duration-200"
          />
        </div>
      </div>

      {/* Center: System Status */}
      <div className="hidden md:flex items-center space-x-2 bg-indigo-950/40 dark:bg-indigo-950/40 bg-indigo-50 border border-indigo-500/30 px-3 py-1 rounded-full text-xs text-indigo-600 dark:text-indigo-300">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
        <span className="font-medium">100% Offline AI Enabled</span>
        <span className="text-slate-400">|</span>
        <span className="font-semibold">Ollama Local</span>
      </div>

      {/* Right: Gamification & Actions */}
      <div className="flex items-center space-x-3">
        {/* User Level & XP */}
        <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700/50 px-3 py-1 rounded-lg">
          <Award className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-300">Lvl {user?.level || 1}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">({user?.xp || 0} XP)</span>
        </div>

        {/* Floating AI Assistant Toggle */}
        <button
          onClick={toggleFloating}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs px-3 py-1.5 rounded-lg shadow-lg shadow-indigo-500/20 transition-all font-medium active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Ask AI</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800/60 hover:bg-slate-300 dark:hover:bg-slate-700/60 text-slate-700 dark:text-slate-300 transition-colors"
          title="Toggle Dark/Light Mode"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800/60 hover:bg-slate-300 dark:hover:bg-slate-700/60 text-slate-700 dark:text-slate-300 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
        </button>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 transition-colors"
          title="Sign Out / Back to Login Screen"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
