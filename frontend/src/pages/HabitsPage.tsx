import React, { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { Flame, Plus, Check, Award, Calendar } from 'lucide-react';

interface HabitItem {
  id: number;
  title: string;
  category: string;
  streak: number;
  completedToday: boolean;
}

export const HabitsPage: React.FC = () => {
  const [habits, setHabits] = useState<HabitItem[]>([
    { id: 1, title: 'Morning 20m Deep Work Routine', category: 'Productivity', streak: 12, completedToday: true },
    { id: 2, title: 'Read 15 pages of Tech/RAG literature', category: 'Learning', streak: 7, completedToday: false },
    { id: 3, title: 'Drink 2.5L Water & Stretch', category: 'Health', streak: 4, completedToday: true },
    { id: 4, title: 'Nightly Code & Task Reflection', category: 'Review', streak: 9, completedToday: false },
  ]);

  const toggleHabit = (id: number) => {
    setHabits(habits.map(h => {
      if (h.id === id) {
        const next = !h.completedToday;
        return {
          ...h,
          completedToday: next,
          streak: next ? h.streak + 1 : Math.max(0, h.streak - 1)
        };
      }
      return h;
    }));
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-outfit">Habit Tracker & Routines</h1>
          <p className="text-xs text-slate-400">Build consistency, track daily streaks, and log morning/night routines.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="glass-panel p-5 rounded-3xl border border-slate-800 flex items-center justify-between hover:border-indigo-500/30 transition-all"
          >
            <div className="flex items-center space-x-4">
              <button
                onClick={() => toggleHabit(habit.id)}
                className={`w-10 h-10 rounded-2xl border flex items-center justify-center transition-all ${
                  habit.completedToday
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                    : 'border-slate-700 bg-slate-900 text-slate-500 hover:border-indigo-400'
                }`}
              >
                <Check className="w-5 h-5" />
              </button>

              <div>
                <h3 className={`text-sm font-semibold ${habit.completedToday ? 'text-slate-100' : 'text-slate-300'}`}>
                  {habit.title}
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">{habit.category}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 bg-amber-950/30 border border-amber-500/30 px-3 py-1.5 rounded-xl">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
              <span className="text-xs font-bold text-amber-300 font-outfit">{habit.streak} Days</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
