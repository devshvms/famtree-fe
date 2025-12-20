export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  accent: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  colors: ThemeColors;
  description: string;
}

export const themes: ThemeConfig[] = [
  {
    id: 'legacy',
    name: 'Legacy (Default)',
    colors: {
      primary: '#2563EB',
      secondary: '#E0E7FF',
      background: '#F8FAFC',
      surface: '#FFFFFF',
      textPrimary: '#0F172A',
      textSecondary: '#64748B',
      border: '#E2E8F0',
      accent: '#3B82F6',
    },
    description: "Evokes institutional trust and clarity. The blue-white palette signals professionalism and reliability—ideal for a platform handling sensitive family data. Inspired by Linear and Dropbox's clean aesthetic."
  },
  {
    id: 'heritage',
    name: 'Heritage (Sepia)',
    colors: {
      primary: '#92400E',
      secondary: '#FEF3C7',
      background: '#FFFBEB',
      surface: '#FEF9EE',
      textPrimary: '#451A03',
      textSecondary: '#78716C',
      border: '#E7DDD0',
      accent: '#D97706',
    },
    description: "Triggers nostalgia and reverence for ancestry. Warm sepia tones mimic aged documents and vintage photographs, creating an emotional connection to heritage and history."
  },
  {
    id: 'midnight',
    name: 'Midnight (Dark)',
    colors: {
      primary: '#818CF8',
      secondary: '#1E293B',
      background: '#0F172A',
      surface: '#1E293B',
      textPrimary: '#F1F5F9',
      textSecondary: '#94A3B8',
      border: '#334155',
      accent: '#A78BFA',
    },
    description: "Premium dark mode that reduces eye strain while maintaining elegance. The desaturated pastels against deep navy create depth without harshness—perfect for extended viewing sessions."
  },
  {
    id: 'forest',
    name: 'Forest (Nature)',
    colors: {
      primary: '#166534',
      secondary: '#DCFCE7',
      background: '#F0FDF4',
      surface: '#FFFFFF',
      textPrimary: '#14532D',
      textSecondary: '#4D7C5B',
      border: '#BBF7D0',
      accent: '#A16207',
    },
    description: "Directly metaphorical for a 'Family Tree' app. Evergreen represents growth and continuity; wood accents ground the design in nature. Creates a calming, organic experience."
  },
  {
    id: 'velvet',
    name: 'Velvet (High Contrast)',
    colors: {
      primary: '#F472B6',
      secondary: '#2D2438',
      background: '#1A1225',
      surface: '#2D2438',
      textPrimary: '#FAF5FF',
      textSecondary: '#C4B5D0',
      border: '#4C3D5C',
      accent: '#22D3EE',
    },
    description: "Maximum accessibility meets modern flair. High-contrast neon accents against deep aubergine ensure WCAG AAA compliance while delivering a bold, contemporary aesthetic for users who prefer vivid interfaces."
  },
];

export const getThemeById = (id: string): ThemeConfig | undefined => {
  return themes.find(theme => theme.id === id);
};

export const defaultTheme = themes[0];
