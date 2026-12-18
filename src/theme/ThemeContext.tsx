import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme, getThemeColors } from './tokens/colors';

export type ThemeMode = 'light' | 'dark' | 'system';
export const THEME_STORAGE_KEY = '@sanad/theme-mode';

interface ThemeContextType {
  themeMode: ThemeMode;
  isDark: boolean;
  theme: typeof lightTheme;
  colors: ReturnType<typeof getThemeColors>;
  hasHydratedTheme: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [hasHydratedTheme, setHasHydratedTheme] = useState(false);

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((storedMode) => {
        if (!active) return;
        if (storedMode === 'light' || storedMode === 'dark' || storedMode === 'system') {
          setThemeModeState(storedMode);
        }
      })
      .catch(() => {
        // Keep the safe default: follow the operating system appearance.
      })
      .finally(() => {
        if (active) setHasHydratedTheme(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const isDark = useMemo(() => {
    if (themeMode === 'system') {
      return systemColorScheme === 'dark';
    }
    return themeMode === 'dark';
  }, [themeMode, systemColorScheme]);

  const theme = isDark ? darkTheme : lightTheme;

  const colors = useMemo(() => getThemeColors(isDark), [isDark]);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    void AsyncStorage.setItem(THEME_STORAGE_KEY, mode).catch(() => {});
  };

  const toggleTheme = () => {
    setThemeMode(isDark ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        isDark,
        theme,
        colors,
        setThemeMode,
        toggleTheme,
        hasHydratedTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    // Return default light fallback if used outside Provider
    return {
      themeMode: 'light',
      isDark: false,
      theme: lightTheme,
      colors: getThemeColors(false),
      hasHydratedTheme: false,
      setThemeMode: () => {},
      toggleTheme: () => {},
    };
  }
  return context;
}
