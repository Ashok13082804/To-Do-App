import React from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { Task } from '../types';
import { Plus, MoreHorizontal } from 'lucide-react';

export const KanbanPage: React.FC = () => {
  const { tasks, updateTask } = useTaskStore();

  const columns: { id: Task['status']; title: string; color: string }[] = [
    { id: 'todo', title: 'To Do', color: 'border-indigo-500/40 text-indigo-400' },
    { id: 'in_progress', title: 'In Progress', color: 'border-amber-500/40 text-amber-400' },
    { id: 'review', title: 'In Review', color: 'border-purple-500/40 text-purple-400' },
    { id: 'completed', title: 'Completed', color: 'border-emerald-500/40 text-emerald-400' },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: Task['status']) => {
    e.preventDefault();
    const taskIdStr = e.dataTransfer.getData('taskId');
    if (taskIdStr) {
      updateTask(parseInt(taskIdStr), { status: targetStatus });
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-outfit">Kanban Board & Sprint Planning</h1>
        <p className="text-xs text-slate-400">Drag and drop tasks across sprint workflow columns.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[500px]">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div
              key={col.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
              className="glass-panel p-4 rounded-3xl border border-slate-800 flex flex-col space-y-3"
            >
              <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-800">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${col.color}`}>
                  {col.title} ({colTasks.length})
                </h3>
                <button className="text-slate-500 hover:text-white">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('taskId', task.id.toString())}
                    className="p-4 rounded-2xl glass-card border border-slate-800 cursor-grab active:cursor-grabbing hover:border-indigo-500/40 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {task.category}
                      </span>
                      <span className="text-xs">{task.emoji}</span>
                    </div>

                    <h4 className="text-xs font-semibold text-white">{task.title}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-2">{task.description}</p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-[10px] text-slate-400">
                      <span>Est: {task.estimated_minutes}m</span>
                      <span className="font-semibold uppercase text-indigo-400">{task.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
