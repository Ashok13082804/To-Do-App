import React, { useState, useEffect } from 'react';
import mermaid from 'mermaid';
import { FileText, Lock, Eye, Code, Sparkles, Plus } from 'lucide-react';

export const NotesPage: React.FC = () => {
  const [noteContent, setNoteContent] = useState<string>(
    "# Offline System Architecture\n\n```mermaid\ngraph TD\n  User --> ReactFrontend\n  ReactFrontend --> FastAPIBackend\n  FastAPIBackend --> OllamaLocalLLM\n  FastAPIBackend --> ChromaDBVectorStore\n  FastAPIBackend --> SQLiteDatabase\n```\n\n### Core Design Guidelines\n- 100% Offline operation using local Ollama models.\n- Vector embeddings saved in local ChromaDB database."
  );

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    mermaid.initialize({ startOnLoad: true, theme: 'dark' });
    if (activeTab === 'preview') {
      setTimeout(() => {
        try {
          mermaid.contentLoaded();
        } catch (e) {}
      }, 100);
    }
  }, [activeTab, noteContent]);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-outfit">Rich Notes & Diagrams</h1>
          <p className="text-xs text-slate-400">Markdown, code highlighting, and Mermaid diagram visualizer.</p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('edit')}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1 ${
              activeTab === 'edit' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Editor</span>
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1 ${
              activeTab === 'preview' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview & Mermaid</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[500px]">
        {/* Editor */}
        <div className="glass-panel p-4 rounded-3xl border border-slate-800 flex flex-col space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Markdown Editor</label>
          <textarea
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            className="flex-1 w-full glass-input rounded-2xl p-4 font-mono text-xs leading-relaxed resize-none focus:outline-none"
          />
        </div>

        {/* Live Preview / Render */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 overflow-y-auto space-y-4">
          <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider block">Rendered Output</label>
          <div className="prose prose-invert prose-xs max-w-none text-slate-200 whitespace-pre-wrap font-sans">
            {noteContent}
          </div>
          <div className="mermaid mt-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex justify-center">
            {`graph TD\n  User --> ReactFrontend\n  ReactFrontend --> FastAPIBackend\n  FastAPIBackend --> OllamaLocalLLM`}
          </div>
        </div>
      </div>
    </div>
  );
};
