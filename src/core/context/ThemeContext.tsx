import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme } from '@core/types/common.types';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    const validThemes: Theme[] = ['legacy', 'heritage', 'midnight', 'forest', 'velvet'];
    if (saved && validThemes.includes(saved as Theme)) {
      return saved as Theme;
    }
    return 'legacy';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-legacy', 'theme-heritage', 'theme-midnight', 'theme-forest', 'theme-velvet');
    root.classList.add(`theme-${theme}`);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'legacy' ? 'midnight' : 'legacy'));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
