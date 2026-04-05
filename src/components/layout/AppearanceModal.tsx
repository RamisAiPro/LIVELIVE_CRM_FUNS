import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useUIPreferences, type ThemeMode, type FontFamily, type MenuLayout } from '@/contexts/UIPreferencesContext';

const FONTS: { value: FontFamily; label: string }[] = [
  { value: 'Inter', label: 'Inter (по умолчанию)' },
  { value: 'Arial', label: 'Arial' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Open Sans', label: 'Open Sans' },
  { value: 'PT Sans', label: 'PT Sans' },
  { value: 'Montserrat', label: 'Montserrat' },
];

type Tab = 'themes' | 'auto' | 'font' | 'menu';

export default function AppearanceModal({ onClose }: { onClose: () => void }) {
  const prefs = useUIPreferences();
  const [tab, setTab] = useState<Tab>('themes');
  const [localTheme, setLocalTheme] = useState<ThemeMode>(prefs.theme);
  const [localAuto, setLocalAuto] = useState(prefs.autoSwitch);
  const [localFont, setLocalFont] = useState<FontFamily>(prefs.font);
  const [localSize, setLocalSize] = useState(prefs.fontSize);
  const [localLayout, setLocalLayout] = useState<MenuLayout>(prefs.menuLayout);

  const tabs: { key: Tab; label: string }[] = [
    { key: 'themes', label: 'Темы' },
    { key: 'auto', label: 'Авто-смена' },
    { key: 'font', label: 'Шрифт' },
    { key: 'menu', label: 'Меню' },
  ];

  const apply = () => {
    prefs.setTheme(localTheme);
    prefs.setAutoSwitch(localAuto);
    prefs.setFont(localFont);
    prefs.setFontSize(localSize);
    prefs.setMenuLayout(localLayout);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40" onClick={onClose}>
      <div
        className="bg-card border rounded-lg shadow-xl w-full max-w-lg mx-4"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-2">
          <h2 className="text-lg font-semibold text-foreground">Оформление</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 px-6 border-b">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`pb-2 text-sm transition-colors ${
                tab === t.key
                  ? 'border-b-2 border-primary text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="px-6 py-5 min-h-[180px]">
          {tab === 'themes' && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-3">Выберите тему оформления</p>
              {(['light', 'dark'] as const).map(t => (
                <label key={t} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="theme"
                    checked={localTheme === t}
                    onChange={() => setLocalTheme(t)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-sm">{t === 'light' ? 'Светлая' : 'Тёмная'}</span>
                </label>
              ))}
            </div>
          )}

          {tab === 'auto' && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-3">Автоматическая смена темы</p>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localAuto}
                  onChange={e => setLocalAuto(e.target.checked)}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm">Включить авто-смену</span>
              </label>
              <p className="text-xs text-muted-foreground ml-7">
                Светлая тема с 07:00 до 21:00, тёмная — в остальное время
              </p>
            </div>
          )}

          {tab === 'font' && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Шрифт</p>
                {FONTS.map(f => (
                  <label key={f.value} className="flex items-center gap-3 cursor-pointer mb-2">
                    <input
                      type="radio"
                      name="font"
                      checked={localFont === f.value}
                      onChange={() => setLocalFont(f.value)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm" style={{ fontFamily: f.value }}>{f.label}</span>
                  </label>
                ))}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Размер шрифта: {localSize > 0 ? `+${localSize}` : localSize}</p>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={1}
                  value={localSize}
                  onChange={e => setLocalSize(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>-4</span><span>0</span><span>+4</span>
                </div>
              </div>
            </div>
          )}

          {tab === 'menu' && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-3">Выберите расположение</p>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="layout"
                  checked={localLayout === 'sidebar'}
                  onChange={() => setLocalLayout('sidebar')}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm">Слева <span className="text-primary text-xs underline">развернутое</span></span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="layout"
                  checked={localLayout === 'top'}
                  onChange={() => setLocalLayout('top')}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm">Сверху</span>
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 pb-5">
          <button
            onClick={apply}
            className="px-5 py-2 rounded text-sm font-medium bg-primary text-primary-foreground hover:opacity-90"
          >
            Применить
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded text-sm border hover:bg-muted"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}
