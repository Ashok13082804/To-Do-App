import React from 'react';
import { Target, Flag, Compass, CheckCircle2 } from 'lucide-react';

export const GoalsPage: React.FC = () => {
  const goals = [
    { id: 1, title: 'Master Offline RAG & AI Architecture', category: 'Career', progress: 85, target: 'Q3 2026' },
    { id: 2, title: 'Build Full-Stack Enterprise To-Do System', category: 'Learning', progress: 95, target: 'July 2026' },
    { id: 3, title: 'Maintain 90%+ Weekly Focus Score', category: 'Productivity', progress: 70, target: 'Ongoing' },
  ];

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-outfit">SMART Goals & OKR Manager</h1>
        <p className="text-xs text-slate-400">Align daily tasks with long-term strategic objectives and Life Areas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {goals.map((g) => (
          <div key={g.id} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                {g.category}
              </span>
              <span className="text-xs text-slate-400 font-medium">{g.target}</span>
            </div>

            <h3 className="text-sm font-bold text-white">{g.title}</h3>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Progress</span>
                <span className="text-emerald-400">{g.progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${g.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
