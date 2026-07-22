import { create } from 'zustand';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  sources?: string[];
}

interface AIState {
  selectedModel: string;
  temperature: number;
  isFloatingOpen: boolean;
  messages: ChatMessage[];
  isGenerating: boolean;
  setSelectedModel: (model: string) => void;
  setTemperature: (temp: number) => void;
  toggleFloating: () => void;
  addMessage: (msg: ChatMessage) => void;
  setIsGenerating: (generating: boolean) => void;
}

export const useAIStore = create<AIState>((set) => ({
  selectedModel: 'llama3',
  temperature: 0.7,
  isFloatingOpen: false,
  isGenerating: false,
  messages: [
    {
      id: '1',
      sender: 'ai',
      text: 'Hello! I am your 100% Offline AI Productivity Assistant powered by local Ollama. How can I help you optimize your workload today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  setSelectedModel: (selectedModel) => set({ selectedModel }),
  setTemperature: (temperature) => set({ temperature }),
  toggleFloating: () => set((state) => ({ isFloatingOpen: !state.isFloatingOpen })),
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
}));
