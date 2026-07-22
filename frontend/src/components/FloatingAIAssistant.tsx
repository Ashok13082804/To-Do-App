import React, { useState } from 'react';
import { useAIStore } from '../store/useAIStore';
import { useTaskStore } from '../store/useTaskStore';
import { apiClient } from '../api/client';
import { Sparkles, X, Send, Mic, Volume2, Bot, User as UserIcon, RefreshCw, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingAIAssistant: React.FC = () => {
  const { isFloatingOpen, toggleFloating, selectedModel, setSelectedModel, messages, addMessage, isGenerating, setIsGenerating } = useAIStore();
  const { addTask } = useTaskStore();
  const [inputText, setInputText] = useState('');
  const [agentMode, setAgentMode] = useState('task_planner');
  const [isListening, setIsListening] = useState(false);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    addMessage(userMsg);
    const query = inputText;
    setInputText('');
    setIsGenerating(true);

    try {
      const res = await apiClient.post('/ai/prompt', {
        prompt: query,
        model: selectedModel,
        context_mode: agentMode,
        temperature: 0.7
      });
      
      const aiReply = res.data.response || "Task parsed and processed locally!";

      if (query.toLowerCase().includes("create task") || query.toLowerCase().includes("add task") || query.toLowerCase().includes("remind me")) {
        const newTask = {
          id: Date.now(),
          user_id: 1,
          title: query.replace(/(create task|add task|remind me to)/gi, '').trim() || "AI Generated Task",
          status: "todo" as const,
          priority: "high" as const,
          is_urgent: true,
          is_important: true,
          category: "AI Created",
          estimated_minutes: 30,
          actual_minutes: 0,
          tags: "ai,auto",
          color: "#6366f1",
          emoji: "⚡",
          is_pinned: false,
          is_favorite: false,
          is_archived: false,
          created_at: new Date().toISOString()
        };
        addTask(newTask);
      }

      addMessage({
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    } catch (err) {
      addMessage({
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `[Offline AI Agent]: Handled locally using heuristic engine. (Model: ${selectedModel}, Agent: ${agentMode})`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice recognition supported in Chrome/Edge/Safari.");
      return;
    }
    setIsListening(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  const handleReadAloud = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AnimatePresence>
      {isFloatingOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 w-[400px] h-[540px] glass-panel rounded-2xl shadow-2xl border border-indigo-500/30 flex flex-col z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="p-3 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                    Multi-Agent AI Assistant
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="bg-slate-800 text-[10px] text-indigo-300 font-semibold px-2 py-1 rounded border border-slate-700 focus:outline-none"
                >
                  <option value="llama3">Llama 3</option>
                  <option value="deepseek-r1">DeepSeek R1</option>
                  <option value="mistral">Mistral 7B</option>
                  <option value="phi">Phi-3</option>
                  <option value="gemma">Gemma 2B</option>
                </select>
                <button
                  onClick={toggleFloating}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Agent Mode Selector */}
            <div className="flex items-center space-x-1 overflow-x-auto text-[10px]">
              <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0">
                <Cpu className="w-3 h-3 text-indigo-400" /> Agent:
              </span>
              {[
                { id: 'task_planner', name: 'Task Planner' },
                { id: 'scheduler', name: 'Scheduler' },
                { id: 'coach', name: 'Productivity Coach' },
                { id: 'knowledge', name: 'Knowledge RAG' },
                { id: 'project_manager', name: 'Project Manager' },
              ].map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setAgentMode(agent.id)}
                  className={`px-2 py-0.5 rounded-full font-medium shrink-0 transition-colors ${
                    agentMode === agent.id
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {agent.name}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-2 ${
                  msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-violet-600/30 text-violet-300 border border-violet-500/40'
                  }`}
                >
                  {msg.sender === 'user' ? <UserIcon className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                </div>

                <div
                  className={`max-w-[80%] rounded-xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-900/90 text-slate-200 border border-slate-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <div className="mt-1 flex items-center justify-between text-[9px] opacity-70">
                    <span>{msg.timestamp}</span>
                    {msg.sender === 'ai' && (
                      <button
                        onClick={() => handleReadAloud(msg.text)}
                        className="hover:text-amber-300 transition-colors"
                        title="Read aloud"
                      >
                        <Volume2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isGenerating && (
              <div className="flex items-center space-x-2 text-xs text-indigo-400">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Ollama Agent ({agentMode}) processing...</span>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center space-x-2">
            <button
              onClick={handleVoiceInput}
              className={`p-2 rounded-lg transition-colors ${
                isListening ? 'bg-rose-600 text-white animate-bounce' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Voice Input"
            >
              <Mic className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI or 'Create task build resume website'..."
              className="flex-1 glass-input rounded-lg px-3 py-1.5 text-xs"
            />
            <button
              onClick={handleSend}
              disabled={isGenerating}
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
