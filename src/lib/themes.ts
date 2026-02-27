export interface Theme {
  id: string;
  name: string;
  nameFr: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  border: string;
  muted: string;
  mutedForeground: string;
  isPremium: boolean;
  isCustom?: boolean;
  price?: number;
  preview: string;
}

// Predefined themes
export const predefinedThemes: Theme[] = [
  // Free themes
  {
    id: 'default',
    name: 'Púrpura Moderno',
    nameFr: 'Violet Moderne',
    primary: '262 83% 58%',
    secondary: '260 30% 96%',
    accent: '280 65% 60%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    card: '0 0% 100%',
    cardForeground: '240 10% 3.9%',
    border: '240 5.9% 90%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    isPremium: false,
    preview: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #ec4899 100%)',
  },
  {
    id: 'ocean',
    name: 'Océano Profundo',
    nameFr: 'Océan Profond',
    primary: '199 89% 48%',
    secondary: '200 50% 96%',
    accent: '190 90% 50%',
    background: '0 0% 100%',
    foreground: '220 20% 10%',
    card: '0 0% 100%',
    cardForeground: '220 20% 10%',
    border: '200 20% 90%',
    muted: '200 20% 96%',
    mutedForeground: '200 10% 40%',
    isPremium: false,
    preview: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 50%, #14b8a6 100%)',
  },
  {
    id: 'sunset',
    name: 'Atardecer',
    nameFr: 'Coucher de Soleil',
    primary: '25 95% 53%',
    secondary: '30 50% 96%',
    accent: '340 82% 52%',
    background: '0 0% 100%',
    foreground: '20 20% 10%',
    card: '0 0% 100%',
    cardForeground: '20 20% 10%',
    border: '30 20% 90%',
    muted: '30 20% 96%',
    mutedForeground: '30 10% 40%',
    isPremium: false,
    preview: 'linear-gradient(135deg, #f97316 0%, #f43f5e 50%, #8b5cf6 100%)',
  },
  // Premium themes (locked)
  {
    id: 'emerald',
    name: 'Esmeralda Real',
    nameFr: 'Émeraude Royale',
    primary: '150 84% 35%',
    secondary: '150 30% 96%',
    accent: '160 84% 39%',
    background: '0 0% 100%',
    foreground: '150 20% 10%',
    card: '0 0% 100%',
    cardForeground: '150 20% 10%',
    border: '150 20% 90%',
    muted: '150 20% 96%',
    mutedForeground: '150 10% 40%',
    isPremium: true,
    price: 5,
    preview: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)',
  },
  {
    id: 'ruby',
    name: 'Rubí Lujoso',
    nameFr: 'Rubis Luxueux',
    primary: '350 89% 50%',
    secondary: '350 30% 96%',
    accent: '340 82% 52%',
    background: '0 0% 100%',
    foreground: '350 20% 10%',
    card: '0 0% 100%',
    cardForeground: '350 20% 10%',
    border: '350 20% 90%',
    muted: '350 20% 96%',
    mutedForeground: '350 10% 40%',
    isPremium: true,
    price: 5,
    preview: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 50%, #fb7185 100%)',
  },
  {
    id: 'gold',
    name: 'Oro Imperial',
    nameFr: 'Or Impérial',
    primary: '45 93% 47%',
    secondary: '45 30% 96%',
    accent: '38 92% 50%',
    background: '0 0% 100%',
    foreground: '45 20% 10%',
    card: '0 0% 100%',
    cardForeground: '45 20% 10%',
    border: '45 20% 90%',
    muted: '45 20% 96%',
    mutedForeground: '45 10% 40%',
    isPremium: true,
    price: 7,
    preview: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)',
  },
  {
    id: 'midnight',
    name: 'Medianoche',
    nameFr: 'Minuit',
    primary: '220 90% 56%',
    secondary: '220 30% 20%',
    accent: '250 90% 60%',
    background: '220 30% 8%',
    foreground: '0 0% 98%',
    card: '220 30% 12%',
    cardForeground: '0 0% 98%',
    border: '220 20% 20%',
    muted: '220 20% 18%',
    mutedForeground: '220 10% 60%',
    isPremium: true,
    price: 8,
    preview: 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 50%, #581c87 100%)',
  },
  {
    id: 'cherry',
    name: 'Cereza Japonesa',
    nameFr: 'Cerise Japonaise',
    primary: '330 80% 55%',
    secondary: '330 30% 96%',
    accent: '280 70% 60%',
    background: '0 0% 100%',
    foreground: '330 20% 10%',
    card: '0 0% 100%',
    cardForeground: '330 20% 10%',
    border: '330 20% 90%',
    muted: '330 20% 96%',
    mutedForeground: '330 10% 40%',
    isPremium: true,
    price: 5,
    preview: 'linear-gradient(135deg, #db2777 0%, #e879f9 50%, #c084fc 100%)',
  },
  {
    id: 'cyber',
    name: 'Cyberpunk',
    nameFr: 'Cyberpunk',
    primary: '300 100% 50%',
    secondary: '180 100% 20%',
    accent: '60 100% 50%',
    background: '280 50% 5%',
    foreground: '0 0% 100%',
    card: '280 40% 10%',
    cardForeground: '0 0% 100%',
    border: '300 50% 30%',
    muted: '280 30% 15%',
    mutedForeground: '280 20% 60%',
    isPremium: true,
    price: 10,
    preview: 'linear-gradient(135deg, #ff00ff 0%, #00ffff 50%, #ffff00 100%)',
  },
  {
    id: 'forest',
    name: 'Bosque Encantado',
    nameFr: 'Forêt Enchantée',
    primary: '140 70% 35%',
    secondary: '140 30% 96%',
    accent: '80 70% 45%',
    background: '0 0% 100%',
    foreground: '140 20% 10%',
    card: '0 0% 100%',
    cardForeground: '140 20% 10%',
    border: '140 20% 90%',
    muted: '140 20% 96%',
    mutedForeground: '140 10% 40%',
    isPremium: true,
    price: 6,
    preview: 'linear-gradient(135deg, #15803d 0%, #22c55e 50%, #84cc16 100%)',
  },
];

import { supabase } from './supabase';

class ThemeManager {
  private currentTheme: Theme = predefinedThemes[0];
  private unlockedThemes: string[] = ['default', 'ocean', 'sunset'];
  private customThemes: Theme[] = [];
  private canCreateThemes: boolean = false;
  private listeners: ((theme: Theme) => void)[] = [];
  private userId: string | null = null;

  constructor() {
    this.loadFromStorage();
  }

  setUserId(userId: string | null) {
    this.userId = userId;
    if (userId) {
      this.loadUserThemes(userId);
    }
  }

  private loadFromStorage() {
    // Load unlocked themes
    const savedUnlocked = localStorage.getItem('community-hub-unlocked-themes');
    if (savedUnlocked) {
      this.unlockedThemes = JSON.parse(savedUnlocked);
    }

    // Load custom themes
    const savedCustom = localStorage.getItem('community-hub-custom-themes');
    if (savedCustom) {
      this.customThemes = JSON.parse(savedCustom);
    }

    // Load creator status
    const savedCreator = localStorage.getItem('community-hub-theme-creator');
    if (savedCreator) {
      this.canCreateThemes = savedCreator === 'true';
    }

    // Load current theme
    const savedTheme = localStorage.getItem('community-hub-current-theme');
    if (savedTheme) {
      const theme = this.getAllThemes().find(t => t.id === savedTheme);
      if (theme) {
        this.currentTheme = theme;
        this.applyTheme(theme);
      }
    }
  }

  private async loadUserThemes(userId: string) {
    try {
      const { data } = await (supabase as any)
        .from('user_themes')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (data) {
        if (data.unlocked_themes) {
          this.unlockedThemes = [...new Set([...this.unlockedThemes, ...data.unlocked_themes])];
        }
        if (data.custom_themes) {
          this.customThemes = data.custom_themes;
        }
        if (data.can_create_themes) {
          this.canCreateThemes = data.can_create_themes;
        }
        if (data.current_theme) {
          const theme = this.getAllThemes().find(t => t.id === data.current_theme);
          if (theme && this.unlockedThemes.includes(theme.id)) {
            this.setTheme(theme);
          }
        }
      }
    } catch (error) {
      console.log('No saved themes found for user');
    }
  }

  private async saveUserThemes() {
    if (!this.userId) return;

    try {
      await (supabase as any)
        .from('user_themes')
        .upsert({
          user_id: this.userId,
          unlocked_themes: this.unlockedThemes,
          custom_themes: this.customThemes,
          can_create_themes: this.canCreateThemes,
          current_theme: this.currentTheme.id,
          updated_at: new Date().toISOString(),
        });
    } catch (error) {
      console.error('Error saving themes:', error);
    }
  }

  getAllThemes(): Theme[] {
    return [...predefinedThemes, ...this.customThemes];
  }

  getCurrentTheme(): Theme {
    return this.currentTheme;
  }

  getUnlockedThemes(): string[] {
    return this.unlockedThemes;
  }

  isThemeUnlocked(themeId: string): boolean {
    const theme = this.getAllThemes().find(t => t.id === themeId);
    if (!theme) return false;
    if (!theme.isPremium) return true;
    return this.unlockedThemes.includes(themeId);
  }

  canCreateCustomThemes(): boolean {
    return this.canCreateThemes;
  }

  verifyUnlockCode(code: string): boolean {
    if (code === '2002') {
      this.canCreateThemes = true;
      localStorage.setItem('community-hub-theme-creator', 'true');
      this.saveUserThemes();
      return true;
    }
    return false;
  }

  unlockTheme(themeId: string): boolean {
    if (!this.unlockedThemes.includes(themeId)) {
      this.unlockedThemes.push(themeId);
      localStorage.setItem('community-hub-unlocked-themes', JSON.stringify(this.unlockedThemes));
      this.saveUserThemes();
      return true;
    }
    return false;
  }

  setTheme(theme: Theme) {
    if (!this.isThemeUnlocked(theme.id)) {
      console.error('Theme is locked:', theme.id);
      return false;
    }

    this.currentTheme = theme;
    localStorage.setItem('community-hub-current-theme', theme.id);
    this.applyTheme(theme);
    this.saveUserThemes();
    this.listeners.forEach(cb => cb(theme));
    return true;
  }

  private applyTheme(theme: Theme) {
    const root = document.documentElement;
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--background', theme.background);
    root.style.setProperty('--foreground', theme.foreground);
    root.style.setProperty('--card', theme.card);
    root.style.setProperty('--card-foreground', theme.cardForeground);
    root.style.setProperty('--border', theme.border);
    root.style.setProperty('--muted', theme.muted);
    root.style.setProperty('--muted-foreground', theme.mutedForeground);
  }

  createCustomTheme(themeData: Omit<Theme, 'id' | 'isPremium' | 'isCustom'>): Theme {
    if (!this.canCreateThemes) {
      throw new Error('Not authorized to create custom themes');
    }

    const newTheme: Theme = {
      ...themeData,
      id: `custom-${Date.now()}`,
      isPremium: false,
      isCustom: true,
    };

    this.customThemes.push(newTheme);
    this.unlockedThemes.push(newTheme.id);
    localStorage.setItem('community-hub-custom-themes', JSON.stringify(this.customThemes));
    localStorage.setItem('community-hub-unlocked-themes', JSON.stringify(this.unlockedThemes));
    this.saveUserThemes();

    return newTheme;
  }

  subscribe(callback: (theme: Theme) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }
}

export const themeManager = new ThemeManager();

// React hook
import { useState, useEffect } from 'react';

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(themeManager.getCurrentTheme());
  const [unlocked, setUnlocked] = useState<string[]>(themeManager.getUnlockedThemes());
  const [canCreate, setCanCreate] = useState<boolean>(themeManager.canCreateCustomThemes());

  useEffect(() => {
    return themeManager.subscribe((newTheme) => {
      setThemeState(newTheme);
    });
  }, []);

  const setTheme = (t: Theme) => {
    const success = themeManager.setTheme(t);
    if (success) {
      setThemeState(t);
    }
    return success;
  };

  const unlockTheme = (themeId: string) => {
    const success = themeManager.unlockTheme(themeId);
    if (success) {
      setUnlocked([...themeManager.getUnlockedThemes()]);
    }
    return success;
  };

  const verifyCode = (code: string) => {
    const success = themeManager.verifyUnlockCode(code);
    if (success) {
      setCanCreate(true);
    }
    return success;
  };

  const createCustom = (data: Omit<Theme, 'id' | 'isPremium' | 'isCustom'>) => {
    const newTheme = themeManager.createCustomTheme(data);
    setUnlocked([...themeManager.getUnlockedThemes()]);
    return newTheme;
  };

  return {
    theme,
    allThemes: themeManager.getAllThemes(),
    unlockedThemes: unlocked,
    isThemeUnlocked: (id: string) => themeManager.isThemeUnlocked(id),
    canCreateCustomThemes: canCreate,
    setTheme,
    unlockTheme,
    verifyUnlockCode: verifyCode,
    createCustomTheme: createCustom,
  };
}
