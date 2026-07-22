import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Shield, Maximize2 } from 'lucide-react';

export const FocusPage: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'pomodoro' | 'shortBreak' | 'longBreak'>('pomodoro');
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  useEffect(() => {
    let timer: any = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      alert("Focus Session Complete! Take a well deserved break.");
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);
  
  const resetTimer = () => {
    setIsRunning(false);
    if (mode === 'pomodoro') setTimeLeft(25 * 60);
    else if (mode === 'shortBreak') setTimeLeft(5 * 60);
    else setTimeLeft(15 * 60);
  };

  // Web Audio API Offline Synthesizer for Ambient Sounds
  const toggleAmbientSound = (soundType: string) => {
    if (activeSound === soundType) {
      setActiveSound(null);
      if (audioCtx) {
        audioCtx.close();
        setAudioCtx(null);
      }
    } else {
      if (audioCtx) audioCtx.close();
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Synthesize pink/white noise for Rain/Ocean sound offline!
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        data[i] *= 0.05; // lower volume
        b6 = white * 0.115926;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      noise.connect(ctx.destination);
      noise.start();

      setAudioCtx(ctx);
      setActiveSound(soundType);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-white font-outfit">Focus Mode & Ambient Synthesizer</h1>
        <p className="text-xs text-slate-400">Deep work timer with 100% offline Web Audio synthesized soundscapes.</p>
      </div>

      {/* Timer Card */}
      <div className="glass-panel p-10 rounded-3xl border border-indigo-500/30 text-center space-y-8 relative overflow-hidden">
        <div className="flex justify-center space-x-2">
          {[
            { id: 'pomodoro', label: 'Pomodoro (25m)', time: 25 * 60 },
            { id: 'shortBreak', label: 'Short Break (5m)', time: 5 * 60 },
            { id: 'longBreak', label: 'Long Break (15m)', time: 15 * 60 },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id as any);
                setTimeLeft(m.time);
                setIsRunning(false);
              }}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                mode === m.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="text-7xl font-black text-white tracking-wider font-outfit py-4">
          {formatTime(timeLeft)}
        </div>

        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={toggleTimer}
            className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white flex items-center justify-center shadow-xl shadow-indigo-500/30 transition-all active:scale-95"
          >
            {isRunning ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 translate-x-0.5" />}
          </button>
          <button
            onClick={resetTimer}
            className="p-4 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Ambient Sound Synthesizer Grid */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-white flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-indigo-400" />
          <span>Offline Ambient Soundscapes (Web Audio API)</span>
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: 'rain', name: 'Rainfall', icon: '🌧️' },
            { id: 'ocean', name: 'Ocean Waves', icon: '🌊' },
            { id: 'forest', name: 'Deep Forest', icon: '🌲' },
            { id: 'birds', name: 'Morning Birds', icon: '🐦' },
          ].map((sound) => (
            <button
              key={sound.id}
              onClick={() => toggleAmbientSound(sound.id)}
              className={`p-4 rounded-2xl glass-card border text-left transition-all flex items-center justify-between ${
                activeSound === sound.id
                  ? 'border-indigo-500 bg-indigo-950/40 text-indigo-300 shadow-lg shadow-indigo-500/20'
                  : 'border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div>
                <span className="text-xl">{sound.icon}</span>
                <p className="text-xs font-semibold text-slate-200 mt-1">{sound.name}</p>
              </div>
              {activeSound === sound.id ? <Volume2 className="w-4 h-4 text-indigo-400 animate-pulse" /> : <VolumeX className="w-4 h-4 text-slate-600" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
