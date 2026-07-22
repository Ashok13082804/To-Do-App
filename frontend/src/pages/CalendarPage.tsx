import React, { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  Bell, 
  CheckCircle2, 
  RotateCcw
} from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const { tasks, addTask, toggleTaskStatus } = useTaskStore();

  // Dynamic Date State initialized to July 2026
  const [viewDate, setViewDate] = useState<Date>(new Date(2026, 6, 1));
  
  // Date selection modal state
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('high');
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);

  // Month & Year details
  const year = viewDate.getFullYear();
  const monthIndex = viewDate.getMonth();
  const monthName = viewDate.toLocaleString('default', { month: 'long' });

  // Calculation for month grid
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay(); // 0 = Sun
  const daysInCurrentMonth = new Date(year, monthIndex + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, monthIndex, 0).getDate();

  // Month navigation
  const handlePrevMonth = () => {
    setViewDate(new Date(year, monthIndex - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, monthIndex + 1, 1));
  };

  const handleToday = () => {
    setViewDate(new Date());
  };

  const handleMonthSelect = (mIndex: number) => {
    setViewDate(new Date(year, mIndex, 1));
  };

  const handleYearChange = (newYear: number) => {
    if (newYear > 1990 && newYear < 2100) {
      setViewDate(new Date(newYear, monthIndex, 1));
    }
  };

  const handleDayClick = (day: number) => {
    const formattedDate = `${year}-${(monthIndex + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    setSelectedDateStr(formattedDate);
    setTitle(`Task for ${monthName} ${day}, ${year}`);
    setShowModal(true);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !selectedDateStr) return;

    addTask({
      id: Date.now(),
      user_id: 1,
      title: title.trim(),
      description: `Scheduled via Calendar for ${selectedDateStr}`,
      status: 'todo',
      priority,
      is_urgent: priority === 'urgent' || priority === 'high',
      is_important: true,
      category,
      due_date: selectedDateStr,
      estimated_minutes: estimatedMinutes,
      actual_minutes: 0,
      tags: 'calendar,scheduled',
      color: '#6366f1',
      emoji: '📅',
      is_pinned: false,
      is_favorite: false,
      is_archived: false,
      created_at: new Date().toISOString()
    });

    setShowModal(false);
    setTitle('');
  };

  // Build grid days
  const prevPaddingDays = Array.from({ length: firstDayOfWeek }, (_, i) => daysInPrevMonth - firstDayOfWeek + i + 1);
  const currentMonthDays = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);
  const totalGridCells = prevPaddingDays.length + currentMonthDays.length;
  const nextPaddingCount = totalGridCells % 7 === 0 ? 0 : 7 - (totalGridCells % 7);
  const nextPaddingDays = Array.from({ length: nextPaddingCount }, (_, i) => i + 1);

  const monthsList = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Calendar Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-outfit flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-indigo-500" />
            <span>Interactive Dynamic Calendar</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Navigate across any month & year. Click any date cell to schedule tasks and set reminders!
          </p>
        </div>

        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
          {/* Today Reset Button */}
          <button
            onClick={handleToday}
            className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold flex items-center space-x-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Today</span>
          </button>

          {/* Month Selector Dropdown */}
          <select
            value={monthIndex}
            onChange={(e) => handleMonthSelect(Number(e.target.value))}
            className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 focus:outline-none"
          >
            {monthsList.map((m, idx) => (
              <option key={m} value={idx}>{m}</option>
            ))}
          </select>

          {/* Year Input Selector */}
          <input
            type="number"
            value={year}
            onChange={(e) => handleYearChange(Number(e.target.value))}
            className="w-20 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-200 text-xs font-semibold px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 text-center"
          />

          {/* Previous / Next Month Arrows */}
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-900/80 p-1 rounded-xl border border-slate-300 dark:border-slate-800 text-xs">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold px-2 text-slate-900 dark:text-white font-outfit min-w-[100px] text-center">
              {monthName} {year}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200 dark:border-slate-800">
          <div>SUN</div><div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div>
        </div>

        {/* Calendar Cells */}
        <div className="grid grid-cols-7 gap-2">
          {/* Previous Month Padding Days */}
          {prevPaddingDays.map((pDay) => (
            <div
              key={`prev-${pDay}`}
              className="min-h-[100px] p-2.5 rounded-2xl glass-card opacity-30 border border-slate-200 dark:border-slate-800 select-none"
            >
              <span className="text-xs font-semibold text-slate-400">{pDay}</span>
            </div>
          ))}

          {/* Current Month Active Days */}
          {currentMonthDays.map((day) => {
            const dateStr = `${year}-${(monthIndex + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const dayTasks = tasks.filter(
              (t) => t.due_date && t.due_date.startsWith(dateStr)
            );

            const today = new Date();
            const isToday =
              today.getFullYear() === year &&
              today.getMonth() === monthIndex &&
              today.getDate() === day;

            return (
              <div
                key={`current-${day}`}
                onClick={() => handleDayClick(day)}
                className={`min-h-[100px] p-2.5 rounded-2xl glass-card border transition-all cursor-pointer group flex flex-col justify-between hover:scale-[1.02] hover:border-indigo-500/60 ${
                  isToday
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      isToday
                        ? 'text-indigo-600 dark:text-indigo-400 font-extrabold'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {day}
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 text-indigo-500 transition-opacity">
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Day Tasks List */}
                <div className="space-y-1 mt-1 overflow-y-auto max-h-[60px]">
                  {dayTasks.map((t) => (
                    <div
                      key={t.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTaskStatus(t.id);
                      }}
                      className={`p-1 rounded text-[10px] truncate font-medium border flex items-center justify-between ${
                        t.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30 line-through'
                          : 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border-indigo-500/30'
                      }`}
                    >
                      <span className="truncate">{t.emoji} {t.title}</span>
                      {t.status === 'completed' && <CheckCircle2 className="w-2.5 h-2.5 shrink-0 ml-1" />}
                    </div>
                  ))}

                  {day % 5 === 0 && dayTasks.length === 0 && (
                    <div className="p-1 rounded bg-slate-200/60 dark:bg-slate-800 text-slate-500 text-[10px] truncate">
                      ⚡ Suggested Task
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Next Month Padding Days */}
          {nextPaddingDays.map((nDay) => (
            <div
              key={`next-${nDay}`}
              className="min-h-[100px] p-2.5 rounded-2xl glass-card opacity-30 border border-slate-200 dark:border-slate-800 select-none"
            >
              <span className="text-xs font-semibold text-slate-400">{nDay}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Task Modal */}
      {showModal && selectedDateStr && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-indigo-500/40 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-indigo-500" />
                <span>Schedule Task for {selectedDateStr}</span>
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Task Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title..."
                  className="w-full glass-input rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-200 rounded-xl px-3 py-2 border border-slate-300 dark:border-slate-800"
                  >
                    <option value="Work">Work</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Coding">Coding</option>
                    <option value="Personal">Personal</option>
                    <option value="Study">Study</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-200 rounded-xl px-3 py-2 border border-slate-300 dark:border-slate-800"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Estimated Duration (mins)</label>
                <input
                  type="number"
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                  className="w-full glass-input rounded-xl px-3 py-2"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1 text-slate-600 dark:text-slate-400">
                <Bell className="w-4 h-4 text-amber-500" />
                <span>Auto-set reminder notification on {selectedDateStr}</span>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/20"
                >
                  Save to Calendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
