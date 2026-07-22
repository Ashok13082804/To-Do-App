import React from 'react';
import { useThemeStore } from '../store/useThemeStore';
import { useAIStore } from '../store/useAIStore';
import { useAuthStore } from '../store/useAuthStore';
import { Settings as SettingsIcon, Palette, Bot, ShieldCheck, Sun, Moon } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme, accentColor, setAccentColor } = useThemeStore();
  const { selectedModel, setSelectedModel, temperature, setTemperature } = useAIStore();
  const { user, updateUser } = useAuthStore();

  const colors = [
    { name: 'Indigo', hex: '#6366f1' },
    { name: 'Purple', hex: '#8b5cf6' },
    { name: 'Emerald', hex: '#10b981' },
    { name: 'Amber', hex: '#f59e0b' },
    { name: 'Rose', hex: '#f43f5e' },
    { name: 'Sky', hex: '#0284c7' }
  ];

  return (
    <div className="p-8 space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white font-outfit">Settings & Preferences</h1>
        <p className="text-xs text-slate-400">Configure theme, accent color, local Ollama engine parameters, and security.</p>
      </div>

      {/* Theme & Aesthetics */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-400" />
          <span>Appearance & Design System</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Theme Mode</label>
            <div className="flex space-x-2">
              <button
                onClick={() => setTheme('dark')}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 ${
                  theme === 'dark' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>Dark Mode</span>
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 ${
                  theme === 'light' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>Light Mode</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Accent Color Palette</label>
            <div className="flex space-x-3">
              {colors.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setAccentColor(c.hex)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${
                    accentColor === c.hex ? 'scale-110 border-white ring-2 ring-indigo-500' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ollama Configuration */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Bot className="w-4 h-4 text-indigo-400" />
          <span>Local Ollama AI Engine Settings</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Default Local Model</label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full glass-input rounded-xl px-3 py-2 bg-slate-900"
            >
              <option value="llama3">Llama 3 (Meta 8B)</option>
              <option value="deepseek-r1">DeepSeek R1 (Reasoning)</option>
              <option value="mistral">Mistral 7B (Mistral AI)</option>
              <option value="phi">Phi-3 (Microsoft Mini)</option>
              <option value="gemma">Gemma 2B (Google)</option>
              <option value="qwen">Qwen 2.5 (Alibaba)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Temperature ({temperature})</label>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full mt-2 accent-indigo-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
