import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Award, Flame, Zap, Shield, TrendingUp, CheckCircle, BarChart2 } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const { user } = useAuthStore();

  const badges = [
    { id: 1, title: '7-Day Streak Master', icon: '🔥', desc: 'Completed tasks for 7 consecutive days' },
    { id: 2, title: 'Deep Work Champion', icon: '⚡', desc: 'Logged over 10 hours of Pomodoro focus' },
    { id: 3, title: 'Offline AI Architect', icon: '🧠', desc: 'Integrated local Ollama & RAG models' },
    { id: 4, title: 'Eisenhower Pro', icon: '🎯', desc: 'Prioritized 25+ tasks in Q1 Matrix' },
  ];

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-outfit">Analytics & Gamification Dashboard</h1>
        <p className="text-xs text-slate-400">Track focus metrics, burnout risk, level progress, and unlocked badges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Level Card */}
        <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 to-indigo-950/30 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white font-outfit">Level {user?.level || 4} Productivity Master</h3>
              <p className="text-xs text-slate-400">{user?.xp || 450} / 500 XP to Level 5</p>
            </div>
          </div>

          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div className="h-full bg-gradient-to-r from-amber-500 to-indigo-500 rounded-full" style={{ width: '90%' }} />
          </div>
        </div>

        {/* Burnout Risk Gauge */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Burnout Risk Monitor</span>
            <span className="text-xs font-extrabold text-emerald-400 font-outfit">18% (Low Risk)</span>
          </div>
          <div className="text-2xl font-bold text-white font-outfit">Optimal Energy</div>
          <p className="text-xs text-slate-400">Workload is balanced across your deep work focus blocks.</p>
        </div>

        {/* Focus Hours */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Focus Time</span>
            <span className="text-xs font-extrabold text-indigo-400 font-outfit">14.5 Hours</span>
          </div>
          <div className="text-2xl font-bold text-white font-outfit">32 Sessions</div>
          <p className="text-xs text-slate-400">Logged using Pomodoro & Deep Work timer.</p>
        </div>
      </div>

      {/* Badges & Achievements */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Unlocked Badges & Achievements</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div key={b.id} className="p-4 rounded-2xl glass-card border border-slate-800 space-y-2">
              <span className="text-2xl">{b.icon}</span>
              <h4 className="text-xs font-bold text-white">{b.title}</h4>
              <p className="text-[10px] text-slate-400">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
