import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type MenuLayout = 'sidebar' | 'top';
export type ThemeMode = 'light' | 'dark' | 'auto';
export type FontFamily = 'Inter' | 'Arial' | 'Roboto' | 'Open Sans' | 'PT Sans' | 'Montserrat';

interface UIPreferences {
  theme: ThemeMode;
  autoSwitch: boolean;
  font: FontFamily;
  fontSize: number; // -4 to +4
  menuLayout: MenuLayout;
  setTheme: (t: ThemeMode) => void;
  setAutoSwitch: (v: boolean) => void;
  setFont: (f: FontFamily) => void;
  setFontSize: (s: number) => void;
  setMenuLayout: (l: MenuLayout) => void;
}

const UIPreferencesContext = createContext<UIPreferences | null>(null);

const LS_KEY = 'crm_ui_prefs';

function loadPrefs() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function savePrefs(p: Record<string, any>) {
  localStorage.setItem(LS_KEY, JSON.stringify(p));
}

function applyThemeClass(mode: ThemeMode, autoSwitch: boolean) {
  const root = document.documentElement;
  root.classList.remove('dark');

  if (mode === 'dark') {
    root.classList.add('dark');
  } else if (mode === 'auto' || autoSwitch) {
    const hour = new Date().getHours();
    const isNight = hour >= 21 || hour < 7;
    if (isNight) root.classList.add('dark');
  }
}

const FONT_MAP: Record<FontFamily, string> = {
  'Inter': "'Inter', system-ui, -apple-system, sans-serif",
  'Arial': "Arial, Helvetica, sans-serif",
  'Roboto': "'Roboto', sans-serif",
  'Open Sans': "'Open Sans', sans-serif",
  'PT Sans': "'PT Sans', sans-serif",
  'Montserrat': "'Montserrat', sans-serif",
};

export function UIPreferencesProvider({ children }: { children: ReactNode }) {
  const saved = loadPrefs();
  const [theme, setThemeState] = useState<ThemeMode>(saved.theme || 'light');
  const [autoSwitch, setAutoSwitchState] = useState<boolean>(saved.autoSwitch ?? false);
  const [font, setFontState] = useState<FontFamily>(saved.font || 'Inter');
  const [fontSize, setFontSizeState] = useState<number>(saved.fontSize ?? 0);
  const [menuLayout, setMenuLayoutState] = useState<MenuLayout>(saved.menuLayout || 'sidebar');

  const persist = (patch: Record<string, any>) => {
    const current = loadPrefs();
    savePrefs({ ...current, ...patch });
  };

  const setTheme = (t: ThemeMode) => { setThemeState(t); persist({ theme: t }); };
  const setAutoSwitch = (v: boolean) => { setAutoSwitchState(v); persist({ autoSwitch: v }); };
  const setFont = (f: FontFamily) => { setFontState(f); persist({ font: f }); };
  const setFontSize = (s: number) => { setFontSizeState(s); persist({ fontSize: s }); };
  const setMenuLayout = (l: MenuLayout) => { setMenuLayoutState(l); persist({ menuLayout: l }); };

  // Apply theme
  useEffect(() => {
    applyThemeClass(theme, autoSwitch);
    if (autoSwitch) {
      const interval = setInterval(() => applyThemeClass(theme, autoSwitch), 60000);
      return () => clearInterval(interval);
    }
  }, [theme, autoSwitch]);

  // Apply font
  useEffect(() => {
    document.body.style.fontFamily = FONT_MAP[font] || FONT_MAP['Inter'];
  }, [font]);

  // Apply font size
  useEffect(() => {
    document.documentElement.style.fontSize = `${16 + fontSize}px`;
  }, [fontSize]);

  return (
    <UIPreferencesContext.Provider value={{
      theme, autoSwitch, font, fontSize, menuLayout,
      setTheme, setAutoSwitch, setFont, setFontSize, setMenuLayout,
    }}>
      {children}
    </UIPreferencesContext.Provider>
  );
}

export function useUIPreferences() {
  const ctx = useContext(UIPreferencesContext);
  if (!ctx) throw new Error('useUIPreferences must be used within UIPreferencesProvider');
  return ctx;
}
