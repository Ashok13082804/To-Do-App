import React from 'react';
import { ShieldAlert, Database, Server, Download, Upload, Activity } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const auditLogs = [
    { id: 1, action: 'USER_LOGIN', details: 'OfflineDeveloper logged in from localhost', time: '10:14 PM' },
    { id: 2, action: 'AI_QUERY', details: 'Ollama model llama3 processed natural language task', time: '09:45 PM' },
    { id: 3, action: 'RAG_INGEST', details: 'Indexed 14 chunks into ChromaDB vector store', time: '09:30 PM' },
  ];

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white font-outfit">Admin Panel & System Logs</h1>
        <p className="text-xs text-slate-400">Database health, audit trail, AI activity logs, and JSON data backup/export.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-semibold">SQLite Database</span>
          <div className="text-xl font-bold text-emerald-400 font-outfit">Healthy (todo_ai.db)</div>
          <p className="text-[10px] text-slate-400">Local file database size: ~1.2 MB</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Vector Store</span>
          <div className="text-xl font-bold text-indigo-400 font-outfit">ChromaDB Local</div>
          <p className="text-[10px] text-slate-400">Vector collections: 1 (active)</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-slate-800 flex items-center justify-around">
          <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center space-x-1.5 shadow-lg shadow-indigo-500/20">
            <Download className="w-4 h-4" />
            <span>Export JSON</span>
          </button>
          <button className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center space-x-1.5">
            <Upload className="w-4 h-4" />
            <span>Import JSON</span>
          </button>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-400" />
          <span>System Audit Trail & AI Event Logs</span>
        </h3>

        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-3">
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono border border-indigo-500/30">
                  {log.action}
                </span>
                <span className="text-slate-200">{log.details}</span>
              </div>
              <span className="text-[10px] text-slate-500">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
