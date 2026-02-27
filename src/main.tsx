import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from '@/contexts/AuthContext';
import { CommunityProvider } from '@/contexts/CommunityContext';
import { themeManager } from '@/lib/themes';
import App from './App';
import './index.css';

// Initialize theme on app start
function ThemeInitializer() {
  useEffect(() => {
    // Apply saved theme
    const savedTheme = localStorage.getItem('community-hub-current-theme');
    if (savedTheme) {
      const allThemes = themeManager.getAllThemes();
      const theme = allThemes.find(t => t.id === savedTheme);
      if (theme && themeManager.isThemeUnlocked(theme.id)) {
        themeManager.setTheme(theme);
      }
    }
  }, []);
  
  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CommunityProvider>
        <ThemeInitializer />
        <App />
      </CommunityProvider>
    </AuthProvider>
  </StrictMode>
);
