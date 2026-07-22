import { create } from 'zustand';
import { Task, Project } from '../types';

interface TaskState {
  tasks: Task[];
  projects: Project[];
  selectedCategory: string;
  searchQuery: string;
  viewMode: 'list' | 'eisenhower' | 'kanban' | 'calendar';
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: number, partialTask: Partial<Task>) => void;
  deleteTask: (id: number) => void;
  toggleTaskStatus: (id: number) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: string) => void;
  setViewMode: (mode: 'list' | 'eisenhower' | 'kanban' | 'calendar') => void;
}

const defaultTasks: Task[] = [
  {
    id: 1,
    user_id: 1,
    title: "Build Offline AI Architecture with Ollama & FastAPI",
    description: "Implement local LLM pipeline, ChromaDB RAG vector index, and JWT Auth.",
    status: "in_progress",
    priority: "urgent",
    is_urgent: true,
    is_important: true,
    category: "Coding",
    estimated_minutes: 120,
    actual_minutes: 45,
    tags: "ai,ollama,backend",
    color: "#6366f1",
    emoji: "🚀",
    is_pinned: true,
    is_favorite: true,
    is_archived: false,
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    user_id: 1,
    title: "Design Modern Glassmorphism Dashboard UI",
    description: "Add Framer Motion dynamic animations, productivity charts, and focus timer.",
    status: "todo",
    priority: "high",
    is_urgent: false,
    is_important: true,
    category: "Work",
    estimated_minutes: 60,
    actual_minutes: 0,
    tags: "ui,react,tailwind",
    color: "#3b82f6",
    emoji: "🎨",
    is_pinned: true,
    is_favorite: false,
    is_archived: false,
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    user_id: 1,
    title: "Review SMART Goals & Weekly Reflection",
    description: "Align monthly OKRs and plan deep work focus sessions.",
    status: "todo",
    priority: "medium",
    is_urgent: true,
    is_important: false,
    category: "Personal",
    estimated_minutes: 30,
    actual_minutes: 0,
    tags: "planning,review",
    color: "#10b981",
    emoji: "🎯",
    is_pinned: false,
    is_favorite: false,
    is_archived: false,
    created_at: new Date().toISOString()
  },
  {
    id: 4,
    user_id: 1,
    title: "Organize Knowledge Base Documents",
    description: "Upload study notes and research papers into ChromaDB for semantic search.",
    status: "completed",
    priority: "low",
    is_urgent: false,
    is_important: false,
    category: "Study",
    estimated_minutes: 45,
    actual_minutes: 40,
    tags: "rag,notes",
    color: "#8b5cf6",
    emoji: "📚",
    is_pinned: false,
    is_favorite: false,
    is_archived: false,
    completed_at: new Date().toISOString(),
    created_at: new Date().toISOString()
  }
];

const defaultProjects: Project[] = [
  { id: 1, name: "AI Productivity Core", description: "Offline LLM & RAG Engine", color: "#6366f1", emoji: "🧠", is_favorite: true, is_archived: false },
  { id: 2, name: "Frontend Design System", description: "Glassmorphism & Framer Motion", color: "#3b82f6", emoji: "✨", is_favorite: false, is_archived: false },
  { id: 3, name: "Personal Knowledge Base", description: "RAG & Research Papers", color: "#8b5cf6", emoji: "📖", is_favorite: true, is_archived: false }
];

export const useTaskStore = create<TaskState>((set) => ({
  tasks: defaultTasks,
  projects: defaultProjects,
  selectedCategory: "All",
  searchQuery: "",
  viewMode: "list",
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  updateTask: (id, partialTask) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...partialTask } : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
  toggleTaskStatus: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) => {
        if (t.id === id) {
          const nextStatus = t.status === "completed" ? "todo" : "completed";
          return {
            ...t,
            status: nextStatus,
            completed_at: nextStatus === "completed" ? new Date().toISOString() : undefined,
          };
        }
        return t;
      }),
    })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setViewMode: (viewMode) => set({ viewMode }),
}));
