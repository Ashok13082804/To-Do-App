export interface User {
  id: number;
  email: string;
  username: string;
  theme: 'dark' | 'light' | 'auto';
  accent_color: string;
  timezone?: string;
  ai_personality?: string;
  avatar_url?: string;
  xp: number;
  level: number;
  coins: number;
  streak: number;
  productivity_score: number;
  is_2fa_enabled?: boolean;
  biometric_enabled?: boolean;
}

export interface Task {
  id: number;
  user_id: number;
  project_id?: number;
  parent_id?: number;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  is_urgent: boolean;
  is_important: boolean;
  category: string;
  due_date?: string;
  estimated_minutes: number;
  actual_minutes: number;
  tags: string;
  color: string;
  emoji: string;
  is_pinned: boolean;
  is_favorite: boolean;
  is_archived: boolean;
  recurring_rule?: string;
  completed_at?: string;
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  workspace_id?: number;
  color: string;
  emoji: string;
  is_favorite: boolean;
  is_archived: boolean;
}

export interface Habit {
  id: number;
  title: string;
  category: string;
  frequency: string;
  target_days_per_week: number;
  current_streak: number;
  longest_streak: number;
  color: string;
  logged_today?: boolean;
  logs_count?: number;
}

export interface Goal {
  id: number;
  title: string;
  description?: string;
  target_type: 'SMART' | 'OKR' | 'LifeArea';
  life_area: string;
  progress_percentage: number;
  target_date?: string;
}

export interface Note {
  id: number;
  title: string;
  content: string;
  category: string;
  is_encrypted: boolean;
  is_pinned: boolean;
  tags: string;
  created_at: string;
  updated_at: string;
}

export interface RAGDocument {
  id: number;
  filename: string;
  file_type: string;
  file_path: string;
  chunk_count: number;
  created_at: string;
}
