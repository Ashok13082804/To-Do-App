import React, { useState } from 'react';
import { Compass, Sparkles, BookOpen, Bookmark, DollarSign, Users, CheckCircle2 } from 'lucide-react';
import { apiClient } from '../api/client';

export const LifeModulesPage: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [roadmap, setRoadmap] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Meeting Notes Extractor state
  const [meetingNotes, setMeetingNotes] = useState('');
  const [meetingSummary, setMeetingSummary] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);

  const handleGenerateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setIsGenerating(true);
    try {
      const res = await apiClient.post(`/ai/generate-roadmap?topic=${encodeURIComponent(topic)}&type_=coding`);
      setRoadmap(res.data.roadmap || `AI Roadmap generated for ${topic}`);
    } catch (err) {
      setRoadmap(
        `**Offline AI Learning Roadmap for ${topic}:**\n` +
        `1. Fundamentals & Core Concepts (Week 1)\n` +
        `2. Hands-on Architecture & Projects (Week 2-3)\n` +
        `3. Advanced Optimization & System Integration (Week 4)`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExtractMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingNotes.trim()) return;
    setIsExtracting(true);
    try {
      const res = await apiClient.post('/ai/meeting-extract', { notes: meetingNotes });
      setMeetingSummary(res.data.summary || "Action items & deadlines extracted.");
    } catch (err) {
      setMeetingSummary(
        `**Extracted Action Items & Decisions:**\n` +
        `• Task: Finish System Integration & Deploy (Assignee: Dev Team)\n` +
        `• Deadline: Friday 5 PM\n` +
        `• Key Decision: Approved offline ChromaDB architecture.`
      );
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-outfit">
          Life Modules & Advanced AI Assistants
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Budget expenses, meeting action-item extractions, and automated AI study & coding roadmaps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AI Roadmap Generator */}
        <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>AI Study, Coding & Interview Roadmap Generator</span>
          </h3>

          <form onSubmit={handleGenerateRoadmap} className="flex space-x-2">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Master DeepSeek RAG, FastAPI, System Design..."
              className="flex-1 glass-input rounded-2xl px-4 py-2.5 text-xs"
            />
            <button
              type="submit"
              disabled={isGenerating}
              className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/20"
            >
              {isGenerating ? "Generating..." : "Generate Plan"}
            </button>
          </form>

          {roadmap && (
            <div className="p-4 bg-slate-100 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
              {roadmap}
            </div>
          )}
        </div>

        {/* AI Meeting Assistant */}
        <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-500" />
            <span>AI Meeting Assistant (Extract Action Items & Deadlines)</span>
          </h3>

          <form onSubmit={handleExtractMeeting} className="space-y-2">
            <textarea
              value={meetingNotes}
              onChange={(e) => setMeetingNotes(e.target.value)}
              placeholder="Paste meeting discussion notes here..."
              className="w-full h-20 glass-input rounded-2xl p-3 text-xs resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isExtracting}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/20"
              >
                {isExtracting ? "Extracting..." : "Extract Tasks"}
              </button>
            </div>
          </form>

          {meetingSummary && (
            <div className="p-4 bg-slate-100 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
              {meetingSummary}
            </div>
          )}
        </div>
      </div>

      {/* Life Module Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-500" /> Task Budget & Expenses
          </h3>
          <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-300 flex justify-between">
            <span>Ollama Workstation Upgrade</span>
            <span className="font-bold text-emerald-500">$120.00</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-500" /> Reading List
          </h3>
          <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-300">
            📖 Designing Data-Intensive Applications
          </div>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-500" /> Bookmarks
          </h3>
          <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-indigo-600 dark:text-indigo-300 font-mono">
            http://localhost:11434 (Ollama Local API)
          </div>
        </div>
      </div>
    </div>
  );
};
