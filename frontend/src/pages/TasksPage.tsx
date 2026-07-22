import React, { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { Task } from '../types';
import { 
  Plus, 
  CheckCircle2, 
  Grid, 
  List as ListIcon, 
  Sparkles, 
  Trash2, 
  Pin, 
  Star, 
  Filter,
  Layers
} from 'lucide-react';

export const TasksPage: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskStatus, viewMode, setViewMode } = useTaskStore();
  const [filterCategory, setFilterCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [isUrgent, setIsUrgent] = useState(false);
  const [isImportant, setIsImportant] = useState(true);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      id: Date.now(),
      user_id: 1,
      title,
      status: 'todo',
      priority,
      is_urgent: isUrgent,
      is_important: isImportant,
      category,
      estimated_minutes: 45,
      actual_minutes: 0,
      tags: category.toLowerCase(),
      color: '#6366f1',
      emoji: '📌',
      is_pinned: false,
      is_favorite: false,
      is_archived: false,
      created_at: new Date().toISOString()
    });
    setTitle('');
    setShowModal(false);
  };

  const filteredTasks = filterCategory === 'All' 
    ? tasks 
    : tasks.filter(t => t.category === filterCategory);

  // Eisenhower Matrix Quad Groups
  const q1 = filteredTasks.filter(t => t.is_urgent && t.is_important); // Do First
  const q2 = filteredTasks.filter(t => !t.is_urgent && t.is_important); // Schedule
  const q3 = filteredTasks.filter(t => t.is_urgent && !t.is_important); // Delegate
  const q4 = filteredTasks.filter(t => !t.is_urgent && !t.is_important); // Eliminate

  return (
    <div className="p-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-outfit">Task Management</h1>
          <p className="text-xs text-slate-400">Organize, prioritize with Eisenhower Matrix, and execute efficiently.</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* View Mode Toggle */}
          <div className="bg-slate-900/80 p-1 rounded-xl border border-slate-800 flex items-center space-x-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg text-xs flex items-center space-x-1 transition-colors ${
                viewMode === 'list' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ListIcon className="w-4 h-4" />
              <span>List View</span>
            </button>
            <button
              onClick={() => setViewMode('eisenhower')}
              className={`p-2 rounded-lg text-xs flex items-center space-x-1 transition-colors ${
                viewMode === 'eisenhower' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Eisenhower Matrix</span>
            </button>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center space-x-1.5 shadow-lg shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        {['All', 'Work', 'Personal', 'Study', 'Coding', 'Fitness'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              filterCategory === cat
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between group hover:border-indigo-500/30 transition-all ${
                task.status === 'completed' ? 'opacity-50' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => toggleTaskStatus(task.id)}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                    task.status === 'completed'
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-600 hover:border-indigo-400'
                  }`}
                >
                  {task.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                </button>
                <div>
                  <h3 className={`text-sm font-semibold text-white ${task.status === 'completed' ? 'line-through text-slate-500' : ''}`}>
                    {task.emoji} {task.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{task.category} • Est: {task.estimated_minutes} mins</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {task.priority.toUpperCase()}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Eisenhower Matrix 2x2 Grid View */}
      {viewMode === 'eisenhower' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Q1: Urgent & Important (Do First) */}
          <div className="glass-panel p-5 rounded-3xl border border-rose-500/30 bg-rose-950/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs text-rose-400 uppercase tracking-wider">🔥 Q1: Do First (Urgent & Important)</h3>
              <span className="text-xs text-rose-300 font-semibold">{q1.length} tasks</span>
            </div>
            <div className="space-y-2">
              {q1.map(t => (
                <div key={t.id} className="p-3 bg-slate-900/80 rounded-xl border border-rose-500/20 text-xs text-slate-200">
                  {t.emoji} {t.title}
                </div>
              ))}
            </div>
          </div>

          {/* Q2: Not Urgent & Important (Schedule) */}
          <div className="glass-panel p-5 rounded-3xl border border-indigo-500/30 bg-indigo-950/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs text-indigo-400 uppercase tracking-wider">📅 Q2: Schedule (Important, Not Urgent)</h3>
              <span className="text-xs text-indigo-300 font-semibold">{q2.length} tasks</span>
            </div>
            <div className="space-y-2">
              {q2.map(t => (
                <div key={t.id} className="p-3 bg-slate-900/80 rounded-xl border border-indigo-500/20 text-xs text-slate-200">
                  {t.emoji} {t.title}
                </div>
              ))}
            </div>
          </div>

          {/* Q3: Urgent & Not Important (Delegate) */}
          <div className="glass-panel p-5 rounded-3xl border border-amber-500/30 bg-amber-950/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs text-amber-400 uppercase tracking-wider">⚡ Q3: Delegate (Urgent, Not Important)</h3>
              <span className="text-xs text-amber-300 font-semibold">{q3.length} tasks</span>
            </div>
            <div className="space-y-2">
              {q3.map(t => (
                <div key={t.id} className="p-3 bg-slate-900/80 rounded-xl border border-amber-500/20 text-xs text-slate-200">
                  {t.emoji} {t.title}
                </div>
              ))}
            </div>
          </div>

          {/* Q4: Not Urgent & Not Important (Eliminate) */}
          <div className="glass-panel p-5 rounded-3xl border border-slate-700 bg-slate-900/40 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider">🗑️ Q4: Eliminate / Low Priority</h3>
              <span className="text-xs text-slate-400 font-semibold">{q4.length} tasks</span>
            </div>
            <div className="space-y-2">
              {q4.map(t => (
                <div key={t.id} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs text-slate-300">
                  {t.emoji} {t.title}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-indigo-500/30 space-y-4">
            <h3 className="text-base font-bold text-white">Create New Task</h3>
            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Task Title</label>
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
                  <label className="block text-slate-300 font-medium mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-900 text-slate-200 rounded-xl px-3 py-2 border border-slate-800"
                  >
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Coding">Coding</option>
                    <option value="Study">Study</option>
                    <option value="Fitness">Fitness</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-900 text-slate-200 rounded-xl px-3 py-2 border border-slate-800"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-4 pt-2">
                <label className="flex items-center space-x-2 text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isUrgent}
                    onChange={(e) => setIsUrgent(e.target.checked)}
                    className="rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
                  />
                  <span>Is Urgent?</span>
                </label>

                <label className="flex items-center space-x-2 text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isImportant}
                    onChange={(e) => setIsImportant(e.target.checked)}
                    className="rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
                  />
                  <span>Is Important?</span>
                </label>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
