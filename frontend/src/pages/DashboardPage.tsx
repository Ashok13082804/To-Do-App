import React, { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { useAuthStore } from '../store/useAuthStore';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Flame, 
  Sparkles, 
  TrendingUp, 
  Plus, 
  Target, 
  ArrowRight,
  Brain,
  Zap
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const { tasks, addTask, toggleTaskStatus } = useTaskStore();
  const [quickTitle, setQuickTitle] = useState('');

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'in_progress').length;
  const urgentCount = tasks.filter(t => t.is_urgent && t.status !== 'completed').length;

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    addTask({
      id: Date.now(),
      user_id: user?.id || 1,
      title: quickTitle,
      status: 'todo',
      priority: 'medium',
      is_urgent: false,
      is_important: true,
      category: 'General',
      estimated_minutes: 30,
      actual_minutes: 0,
      tags: 'quick',
      color: '#6366f1',
      emoji: '⚡',
      is_pinned: false,
      is_favorite: false,
      is_archived: false,
      created_at: new Date().toISOString()
    });
    setQuickTitle('');
  };

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Productivity Intelligence</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-outfit">
            Welcome back, {user?.username || 'Productivity Master'}! 👋
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            "Focus on being productive instead of busy. Protect your deep work hours today." — Offline AI Coach
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-medium uppercase">Productivity Score</p>
            <p className="text-xl font-extrabold text-emerald-400 font-outfit">{user?.productivity_score || 92}%</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-emerald-500/30 border-t-emerald-400 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Active Tasks</p>
            <p className="text-2xl font-bold text-white mt-1 font-outfit">{tasks.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Brain className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Completed</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1 font-outfit">{completedCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">In Progress</p>
            <p className="text-2xl font-bold text-amber-400 mt-1 font-outfit">{inProgressCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Urgent Eisenhower</p>
            <p className="text-2xl font-bold text-rose-400 mt-1 font-outfit">{urgentCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Today's Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Task Add Form */}
          <form onSubmit={handleQuickAdd} className="flex items-center space-x-3">
            <input
              type="text"
              value={quickTitle}
              onChange={(e) => setQuickTitle(e.target.value)}
              placeholder="⚡ Quick capture new task (e.g. Finish report before 5 PM)..."
              className="flex-1 glass-input rounded-2xl px-4 py-3 text-xs"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center space-x-1 shadow-lg shadow-indigo-500/25 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </form>

          {/* Task List Card */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-400" />
                <span>Today's Priority Focus</span>
              </h3>
              <span className="text-xs text-slate-400">{tasks.filter(t => t.status !== 'completed').length} pending</span>
            </div>

            <div className="space-y-2.5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-2xl glass-card border border-slate-800/80 flex items-center justify-between group hover:border-indigo-500/40 transition-all ${
                    task.status === 'completed' ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                        task.status === 'completed'
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-600 hover:border-indigo-400'
                      }`}
                    >
                      {task.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <div>
                      <h4 className={`text-xs font-semibold text-slate-100 ${task.status === 'completed' ? 'line-through text-slate-500' : ''}`}>
                        {task.emoji} {task.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{task.category} • Est: {task.estimated_minutes}m</p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase ${
                      task.priority === 'urgent'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : task.priority === 'high'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: AI Insights & Streak */}
        <div className="space-y-6">
          {/* Streak Card */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-amber-950/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Flame className="w-6 h-6 text-amber-500 animate-bounce" />
                <h3 className="font-bold text-sm text-white">Daily Streak</h3>
              </div>
              <span className="text-xl font-extrabold text-amber-400 font-outfit">{user?.streak || 7} Days</span>
            </div>
            <p className="text-xs text-slate-400">
              You've completed tasks for 7 consecutive days! Keep going to unlock Level 5.
            </p>
          </div>

          {/* AI Productivity Advice */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Smart Workload Advice</span>
            </h3>
            <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-2">
              <p>• <strong>Optimal Focus Window:</strong> Schedule your hardest task before 11:30 AM.</p>
              <p>• <strong>Burnout Risk:</strong> Low (18%). Workload is well balanced.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
