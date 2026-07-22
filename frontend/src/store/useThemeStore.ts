import { create } from 'zustand';

interface ThemeState {
  theme: 'dark' | 'light';
  accentColor: string;
  wallpaper: string;
  setTheme: (theme: 'dark' | 'light') => void;
  setAccentColor: (color: string) => void;
  setWallpaper: (wallpaper: string) => void;
}

const savedTheme = (localStorage.getItem('theme_preference') as 'dark' | 'light') || 'dark';
const savedAccent = localStorage.getItem('accent_color') || '#6366f1';

// Synchronize initial theme class on HTML element
if (typeof document !== 'undefined') {
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  document.documentElement.style.setProperty('--accent-color', savedAccent);
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: savedTheme,
  accentColor: savedAccent,
  wallpaper: 'default',
  setTheme: (theme) => {
    localStorage.setItem('theme_preference', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ theme });
  },
  setAccentColor: (color) => {
    localStorage.setItem('accent_color', color);
    document.documentElement.style.setProperty('--accent-color', color);
    set({ accentColor: color });
  },
  setWallpaper: (wallpaper) => set({ wallpaper }),
}));
