import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Kanban, 
  Calendar as CalendarIcon, 
  Timer, 
  Flame, 
  Target, 
  FileText, 
  Database, 
  BarChart3, 
  Compass, 
  ShieldAlert, 
  Settings, 
  BrainCircuit,
  Bot,
  LogOut
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { logout } = useAuthStore();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/tasks', label: 'Tasks & Eisenhower', icon: CheckSquare },
    { path: '/kanban', label: 'Kanban Board', icon: Kanban },
    { path: '/calendar', label: 'Calendar & Sprints', icon: CalendarIcon },
    { path: '/focus', label: 'Focus & Ambient', icon: Timer },
    { path: '/habits', label: 'Habit Tracker', icon: Flame },
    { path: '/goals', label: 'Goals & OKRs', icon: Target },
    { path: '/notes', label: 'Markdown Notes', icon: FileText },
    { path: '/knowledge', label: 'RAG Knowledge', icon: Database },
    { path: '/analytics', label: 'Analytics & XP', icon: BarChart3 },
    { path: '/modules', label: 'Life Modules & AI Roadmap', icon: Compass },
    { path: '/admin', label: 'Admin & System Logs', icon: ShieldAlert },
    { path: '/settings', label: 'Settings & Ollama', icon: Settings },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-200 dark:border-slate-800/60 flex flex-col h-screen sticky top-0 z-40 select-none transition-colors">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800/60 space-x-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <BrainCircuit className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-base tracking-wide text-slate-900 dark:text-white font-outfit">
            OmniTask <span className="text-indigo-600 dark:text-indigo-400">AI</span>
          </h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">100% Offline Ecosystem</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800/50'
              }`
            }
          >
            <item.icon className="w-4 h-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* AI Assistant Quick Status Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800/60 space-y-2">
        <div className="bg-slate-100 dark:bg-slate-900/90 rounded-xl p-3 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">Ollama Core</p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium truncate">Model: llama3 (Local)</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
